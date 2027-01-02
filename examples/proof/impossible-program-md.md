# Proof in Logic Markdown

## Answers

### certain wrong(?checker)

- certain wrong(superbrain)

### open wrong(?checker)

- open wrong(careful tool): never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))

## Check results

### certain wrong(?checker)

- [x] certain wrong(superbrain)

## Steps

### question 1(superbrain)

Clause 15, line 79:

?checker = superbrain

- certain wrong(superbrain)

### certain wrong(superbrain)

Clause 64:

`A` = wrong(superbrain), `Cs` = \[\[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\], \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\]

- cases:possible(wrong(superbrain))
- cases:relevant(wrong(superbrain), \[\[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\], \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\])
- cases:solve(\[\[never wrong(superbrain)\], \[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\], \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\], none)

### cases:possible(wrong(superbrain))

Clause 29, line 65:

?checker = superbrain, ?program = some program(superbrain)

- cases:possible(saysStops(superbrain, some program(superbrain)))

### cases:possible(saysStops(superbrain, some program(superbrain)))

Clause 9, line 42:

?program = some program(superbrain), ?checker = superbrain

- contrary(some program(superbrain), superbrain)

### contrary(some program(superbrain), superbrain)

Clause 8, line 34:

?checker = superbrain, ?program = some program(superbrain)

- checker(superbrain)
- program(superbrain)

### cases:relevant(wrong(superbrain), \[\[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\], \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\])

Clause 48:

`L` = wrong(superbrain), `Cs` = \[\[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\], \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\], `M` = never wrong(superbrain), `_#0` = ?A

- `once(or(unify(struct('$md:wrong', 'superbrain'), never(never(struct('$md:wrong', 'superbrain')))), and(not_unify(struct('$md:wrong', 'superbrain'), never(A)), unify(never(struct('$md:wrong', 'superbrain')), never(struct('$md:wrong', 'superbrain'))))))`
- cases:gather(\[wrong(superbrain)\], \[never wrong(superbrain)\], \[\[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\], \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\])

### cases:gather(\[wrong(superbrain)\], \[never wrong(superbrain)\], \[\[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\], \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\])

Clause 49:

`Ls` = \[wrong(superbrain)\], `Seen` = \[never wrong(superbrain)\], `Cs` = \[\[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\], \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\], `All` = `all(struct('$md:wrong', 'superbrain'))`, `Old` = `old(never(struct('$md:wrong', 'superbrain')))`, `C` = ?B, `_#0` = ?C, `Arity90` = ?D, `I` = ?E, `L` = ?F, `D` = ?G, `_#1` = ?H, `Arity91` = ?I, `J` = ?J, `K` = ?K, `_#2` = ?L, `Arity92` = ?M, `H` = ?N, `S` = ?O, `Cs0` = \[\[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\]\], `All93` = `all([struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))], [struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))])`, `Item96` = ?P, `_#3` = ?Q, `Arity98` = ?R, `I94` = ?S, `H95` = ?T, `Before97` = ?U, `New` = \[\[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\]\], `Set` = `set([struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))], [struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))])`, `_#4` = ?V, `Arity99` = ?W, `_#5` = ?X, `Arity100` = ?Y, `Next` = \[never wrong(superbrain), wrong(superbrain)\], `Met` = `met(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'))`, `M` = ?Z, `_#6` = ?A1, `Arity101` = ?B1, `_#7` = ?C1, `Arity102` = ?D1, `_#8` = ?E1, `_#9` = ?F1, `Arity104` = ?G1, `I103` = ?H1, `Item103` = ?I1, `Ms0` = \[stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], `All105` = `all(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))`, `Item108` = ?J1, `_#10` = ?K1, `Arity110` = ?L1, `I106` = ?M1, `H107` = ?N1, `Before109` = ?O1, `Ms` = \[stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\]

- `univ(all(struct('$md:wrong', 'superbrain')), ['all', struct('$md:wrong', 'superbrain')])`
- `univ(old(never(struct('$md:wrong', 'superbrain'))), ['old', never(struct('$md:wrong', 'superbrain'))])`
- `findall_sorted(B, and(functor(all(struct('$md:wrong', 'superbrain')), C, D), struct('amounts:upto', D, E), arg(E, all(struct('$md:wrong', 'superbrain')), F), struct('cases:helps', F, B), univ(G, ['c', ...B]), findall(1, and(functor(G, H, I), struct('amounts:upto', I, J), arg(J, G, K), functor(old(never(struct('$md:wrong', 'superbrain'))), L, M), struct('amounts:upto', M, N), arg(N, old(never(struct('$md:wrong', 'superbrain'))), O), identical(K, O)), [])), [[struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))], [struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))]])`
- `univ(all([struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))], [struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))]), ['all', [struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))], [struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))]])`
- `findall(P, and(functor(all([struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))], [struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))]), Q, R), struct('amounts:upto', R, S), arg(S, all([struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))], [struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))]), P), once(or(eq(S, 1), and(is(T, sub(S, 1)), arg(T, all([struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))], [struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))]), U), not_identical(P, U))))), [[struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))], [struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))]])`
- `univ(set([struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))], [struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))]), ['set', [struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))], [struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))]])`
- `findall(F, or(and(functor(old(never(struct('$md:wrong', 'superbrain'))), V, W), struct('amounts:upto', W, E), arg(E, old(never(struct('$md:wrong', 'superbrain'))), F)), and(functor(all(struct('$md:wrong', 'superbrain')), X, Y), struct('amounts:upto', Y, E), arg(E, all(struct('$md:wrong', 'superbrain')), F))), [never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain')])`
- `univ(met(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain')), ['met', never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain')])`
- `findall_sorted(Z, and(functor(set([struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))], [struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))]), A1, B1), struct('amounts:upto', B1, E), arg(E, set([struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))], [struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))]), B), univ(G, ['c', ...B]), functor(G, C1, D1), struct('amounts:upto', D1, J), arg(J, G, K), once(or(unify(K, never(Z)), and(not_unify(K, never(E1)), unify(Z, never(K))))), findall(1, and(functor(met(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain')), F1, G1), struct('amounts:upto', G1, H1), arg(H1, met(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain')), I1), identical(I1, Z)), [])), [struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))])`
- `univ(all(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), ['all', struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))])`
- `findall(J1, and(functor(all(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), K1, L1), struct('amounts:upto', L1, M1), arg(M1, all(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), J1), once(or(eq(M1, 1), and(is(N1, sub(M1, 1)), arg(N1, all(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), O1), not_identical(J1, O1))))), [struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))])`
- cases:further(\[stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain)\], \[\[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\]\], \[\[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\], \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\])

### cases:further(\[stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain)\], \[\[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\]\], \[\[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\], \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\])

Clause 51:

`L` = stops(some program(superbrain)), `Ls` = \[never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], `Seen` = \[never wrong(superbrain), wrong(superbrain)\], `New` = \[\[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\]\], `Cs` = \[\[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\], \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\], `Rest` = \[\[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\], `Set` = `set([struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))], [struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))])`, `More` = `more([struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))], [never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))])`, `C` = ?P1, `_#0` = ?Q1, `Arity111` = ?R1, `I` = ?S1, `_#1` = ?T1, `Arity112` = ?U1

- cases:gather(\[stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain)\], \[\[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\])
- `univ(set([struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))], [struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))]), ['set', [struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))], [struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))]])`
- `univ(more([struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))], [never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]), ['more', [struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))], [never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]])`
- `findall(P1, or(and(functor(set([struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))], [struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))], [struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))]), P1)), and(functor(more([struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))], [never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))], [never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]), P1))), [[struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))], [struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))], [struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))], [never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]])`

### cases:gather(\[stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain)\], \[\[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\])

Clause 49:

`Ls` = \[stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], `Seen` = \[never wrong(superbrain), wrong(superbrain)\], `Cs` = \[\[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\], `All` = `all(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))`, `Old` = `old(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'))`, `C` = ?V1, `_#0` = ?W1, `Arity90` = ?X1, `I` = ?Y1, `L` = ?Z1, `D` = ?A2, `_#1` = ?B2, `Arity91` = ?C2, `J` = ?D2, `K` = ?E2, `_#2` = ?F2, `Arity92` = ?G2, `H` = ?H2, `S` = ?I2, `Cs0` = \[\[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\]\], `All93` = `all([struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))])`, `Item96` = ?J2, `_#3` = ?K2, `Arity98` = ?L2, `I94` = ?M2, `H95` = ?N2, `Before97` = ?O2, `New` = \[\[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\]\], `Set` = `set([struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))])`, `_#4` = ?P2, `Arity99` = ?Q2, `_#5` = ?R2, `Arity100` = ?S2, `Next` = \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], `Met` = `met(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))`, `M` = ?T2, `_#6` = ?U2, `Arity101` = ?V2, `_#7` = ?W2, `Arity102` = ?X2, `_#8` = ?Y2, `_#9` = ?Z2, `Arity104` = ?A3, `I103` = ?B3, `Item103` = ?C3, `Ms0` = \[never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], `All105` = `all(never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))))`, `Item108` = ?D3, `_#10` = ?E3, `Arity110` = ?F3, `I106` = ?G3, `H107` = ?H3, `Before109` = ?I3, `Ms` = \[never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\]

- `univ(all(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), ['all', struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))])`
- `univ(old(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain')), ['old', never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain')])`
- `findall_sorted(V1, and(functor(all(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), W1, X1), struct('amounts:upto', X1, Y1), arg(Y1, all(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), Z1), struct('cases:helps', Z1, V1), univ(A2, ['c', ...V1]), findall(1, and(functor(A2, B2, C2), struct('amounts:upto', C2, D2), arg(D2, A2, E2), functor(old(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain')), F2, G2), struct('amounts:upto', G2, H2), arg(H2, old(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain')), I2), identical(E2, I2)), [])), [[struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))]])`
- `univ(all([struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))]), ['all', [struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))]])`
- `findall(J2, and(functor(all([struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))]), K2, L2), struct('amounts:upto', L2, M2), arg(M2, all([struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))]), J2), once(or(eq(M2, 1), and(is(N2, sub(M2, 1)), arg(N2, all([struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))]), O2), not_identical(J2, O2))))), [[struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))]])`
- `univ(set([struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))]), ['set', [struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))]])`
- `findall(Z1, or(and(functor(old(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain')), P2, Q2), struct('amounts:upto', Q2, Y1), arg(Y1, old(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain')), Z1)), and(functor(all(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), R2, S2), struct('amounts:upto', S2, Y1), arg(Y1, all(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), Z1))), [never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))])`
- `univ(met(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), ['met', never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))])`
- `findall_sorted(T2, and(functor(set([struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))]), U2, V2), struct('amounts:upto', V2, Y1), arg(Y1, set([struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))]), V1), univ(A2, ['c', ...V1]), functor(A2, W2, X2), struct('amounts:upto', X2, D2), arg(D2, A2, E2), once(or(unify(E2, never(T2)), and(not_unify(E2, never(Y2)), unify(T2, never(E2))))), findall(1, and(functor(met(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), Z2, A3), struct('amounts:upto', A3, B3), arg(B3, met(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), C3), identical(C3, T2)), [])), [never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))])`
- `univ(all(never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))), ['all', never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))])`
- `findall(D3, and(functor(all(never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))), E3, F3), struct('amounts:upto', F3, G3), arg(G3, all(never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))), D3), once(or(eq(G3, 1), and(is(H3, sub(G3, 1)), arg(H3, all(never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))), I3), not_identical(D3, I3))))), [never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))])`
- cases:further(\[never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], \[\[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\]\], \[\[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\])

### cases:further(\[never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], \[\[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\]\], \[\[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\])

Clause 51:

`L` = never saysRunsOn(superbrain, some program(superbrain)), `Ls` = \[never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], `Seen` = \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], `New` = \[\[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\]\], `Cs` = \[\[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\], `Rest` = \[\[never silent(superbrain, some program(superbrain))\]\], `Set` = `set([struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))])`, `More` = `more([never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))])`, `C` = ?J3, `_#0` = ?K3, `Arity111` = ?L3, `I` = ?M3, `_#1` = ?N3, `Arity112` = ?O3

- cases:gather(\[never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], \[\[never silent(superbrain, some program(superbrain))\]\])
- `univ(set([struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))]), ['set', [struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))]])`
- `univ(more([never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]), ['more', [never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]])`
- `findall(J3, or(and(functor(set([struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))]), J3)), and(functor(more([never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]), N3, O3), struct('amounts:upto', O3, M3), arg(M3, more([never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]), J3))), [[struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))], [struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))], [never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]])`

### cases:gather(\[never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], \[\[never silent(superbrain, some program(superbrain))\]\])

Clause 49:

`Ls` = \[never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], `Seen` = \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], `Cs` = \[\[never silent(superbrain, some program(superbrain))\]\], `All` = `all(never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))))`, `Old` = `old(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))`, `C` = ?P3, `_#0` = ?Q3, `Arity90` = ?R3, `I` = ?S3, `L` = ?T3, `D` = ?U3, `_#1` = ?V3, `Arity91` = ?W3, `J` = ?X3, `K` = ?Y3, `_#2` = ?Z3, `Arity92` = ?A4, `H` = ?B4, `S` = ?C4, `Cs0` = \[\[never silent(superbrain, some program(superbrain))\]\], `All93` = `all([never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))])`, `Item96` = ?D4, `_#3` = ?E4, `Arity98` = ?F4, `I94` = ?G4, `H95` = ?H4, `Before97` = ?I4, `New` = \[\[never silent(superbrain, some program(superbrain))\]\], `Set` = `set([never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))])`, `_#4` = ?J4, `Arity99` = ?K4, `_#5` = ?L4, `Arity100` = ?M4, `Next` = \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], `Met` = `met(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))))`, `M` = ?N4, `_#6` = ?O4, `Arity101` = ?P4, `_#7` = ?Q4, `Arity102` = ?R4, `_#8` = ?S4, `_#9` = ?T4, `Arity104` = ?U4, `I103` = ?V4, `Item103` = ?W4, `Ms0` = \[silent(superbrain, some program(superbrain))\], `All105` = `all(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))`, `Item108` = ?X4, `_#10` = ?Y4, `Arity110` = ?Z4, `I106` = ?A5, `H107` = ?B5, `Before109` = ?C5, `Ms` = \[silent(superbrain, some program(superbrain))\]

- `univ(all(never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))), ['all', never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))])`
- `univ(old(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), ['old', never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))])`
- `findall_sorted(P3, and(functor(all(never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))), Q3, R3), struct('amounts:upto', R3, S3), arg(S3, all(never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))), T3), struct('cases:helps', T3, P3), univ(U3, ['c', ...P3]), findall(1, and(functor(U3, V3, W3), struct('amounts:upto', W3, X3), arg(X3, U3, Y3), functor(old(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), Z3, A4), struct('amounts:upto', A4, B4), arg(B4, old(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), C4), identical(Y3, C4)), [])), [[never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]])`
- `univ(all([never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]), ['all', [never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]])`
- `findall(D4, and(functor(all([never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]), E4, F4), struct('amounts:upto', F4, G4), arg(G4, all([never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]), D4), once(or(eq(G4, 1), and(is(H4, sub(G4, 1)), arg(H4, all([never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]), I4), not_identical(D4, I4))))), [[never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]])`
- `univ(set([never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]), ['set', [never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]])`
- `findall(T3, or(and(functor(old(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), J4, K4), struct('amounts:upto', K4, S3), arg(S3, old(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), T3)), and(functor(all(never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))), L4, M4), struct('amounts:upto', M4, S3), arg(S3, all(never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))), T3))), [never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))])`
- `univ(met(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))), ['met', never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))])`
- `findall_sorted(N4, and(functor(set([never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]), O4, P4), struct('amounts:upto', P4, S3), arg(S3, set([never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]), P3), univ(U3, ['c', ...P3]), functor(U3, Q4, R4), struct('amounts:upto', R4, X3), arg(X3, U3, Y3), once(or(unify(Y3, never(N4)), and(not_unify(Y3, never(S4)), unify(N4, never(Y3))))), findall(1, and(functor(met(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))), T4, U4), struct('amounts:upto', U4, V4), arg(V4, met(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))), W4), identical(W4, N4)), [])), [struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))])`
- `univ(all(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), ['all', struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))])`
- `findall(X4, and(functor(all(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), Y4, Z4), struct('amounts:upto', Z4, A5), arg(A5, all(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), X4), once(or(eq(A5, 1), and(is(B5, sub(A5, 1)), arg(B5, all(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), C5), not_identical(X4, C5))))), [struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))])`
- cases:further(\[silent(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], \[\[never silent(superbrain, some program(superbrain))\]\], \[\[never silent(superbrain, some program(superbrain))\]\])

### cases:further(\[silent(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], \[\[never silent(superbrain, some program(superbrain))\]\], \[\[never silent(superbrain, some program(superbrain))\]\])

Clause 51:

`L` = silent(superbrain, some program(superbrain)), `Ls` = "\[\]", `Seen` = \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], `New` = \[\[never silent(superbrain, some program(superbrain))\]\], `Cs` = \[\[never silent(superbrain, some program(superbrain))\]\], `Rest` = "\[\]", `Set` = `set([never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))])`, `More` = more, `C` = ?D5, `_#0` = ?E5, `Arity111` = ?F5, `I` = ?G5, `_#1` = ?H5, `Arity112` = ?I5

- cases:gather(\[silent(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], "\[\]")
- `univ(set([never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]), ['set', [never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]])`
- `univ('more', ['more'])`
- `findall(D5, or(and(functor(set([never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]), E5, F5), struct('amounts:upto', F5, G5), arg(G5, set([never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]), D5)), and(functor('more', H5, I5), struct('amounts:upto', I5, G5), arg(G5, 'more', D5))), [[never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))]])`

### cases:gather(\[silent(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], "\[\]")

Clause 49:

`Ls` = \[silent(superbrain, some program(superbrain))\], `Seen` = \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], `Cs` = "\[\]", `All` = `all(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))`, `Old` = `old(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))))`, `C` = ?J5, `_#0` = ?K5, `Arity90` = ?L5, `I` = ?M5, `L` = ?N5, `D` = ?O5, `_#1` = ?P5, `Arity91` = ?Q5, `J` = ?R5, `K` = ?S5, `_#2` = ?T5, `Arity92` = ?U5, `H` = ?V5, `S` = ?W5, `Cs0` = "\[\]", `All93` = all, `Item96` = ?X5, `_#3` = ?Y5, `Arity98` = ?Z5, `I94` = ?A6, `H95` = ?B6, `Before97` = ?C6, `New` = "\[\]", `Set` = set, `_#4` = ?D6, `Arity99` = ?E6, `_#5` = ?F6, `Arity100` = ?G6, `Next` = \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], `Met` = `met(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))`, `M` = ?H6, `_#6` = ?I6, `Arity101` = ?J6, `_#7` = ?K6, `Arity102` = ?L6, `_#8` = ?M6, `_#9` = ?N6, `Arity104` = ?O6, `I103` = ?P6, `Item103` = ?Q6, `Ms0` = "\[\]", `All105` = all, `Item108` = ?R6, `_#10` = ?S6, `Arity110` = ?T6, `I106` = ?U6, `H107` = ?V6, `Before109` = ?W6, `Ms` = "\[\]"

- `univ(all(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), ['all', struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))])`
- `univ(old(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))), ['old', never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))])`
- `findall_sorted(J5, and(functor(all(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), K5, L5), struct('amounts:upto', L5, M5), arg(M5, all(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), N5), struct('cases:helps', N5, J5), univ(O5, ['c', ...J5]), findall(1, and(functor(O5, P5, Q5), struct('amounts:upto', Q5, R5), arg(R5, O5, S5), functor(old(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))), T5, U5), struct('amounts:upto', U5, V5), arg(V5, old(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))), W5), identical(S5, W5)), [])), [])`
- `univ('all', ['all'])`
- `findall(X5, and(functor('all', Y5, Z5), struct('amounts:upto', Z5, A6), arg(A6, 'all', X5), once(or(eq(A6, 1), and(is(B6, sub(A6, 1)), arg(B6, 'all', C6), not_identical(X5, C6))))), [])`
- `univ('set', ['set'])`
- `findall(N5, or(and(functor(old(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))), D6, E6), struct('amounts:upto', E6, M5), arg(M5, old(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))), N5)), and(functor(all(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), F6, G6), struct('amounts:upto', G6, M5), arg(M5, all(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), N5))), [never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))])`
- `univ(met(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), ['met', never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))])`
- `findall_sorted(H6, and(functor('set', I6, J6), struct('amounts:upto', J6, M5), arg(M5, 'set', J5), univ(O5, ['c', ...J5]), functor(O5, K6, L6), struct('amounts:upto', L6, R5), arg(R5, O5, S5), once(or(unify(S5, never(H6)), and(not_unify(S5, never(M6)), unify(H6, never(S5))))), findall(1, and(functor(met(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), N6, O6), struct('amounts:upto', O6, P6), arg(P6, met(never(struct('$md:wrong', 'superbrain')), struct('$md:wrong', 'superbrain'), struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), Q6), identical(Q6, H6)), [])), [])`
- `univ('all', ['all'])`
- `findall(R6, and(functor('all', S6, T6), struct('amounts:upto', T6, U6), arg(U6, 'all', R6), once(or(eq(U6, 1), and(is(V6, sub(U6, 1)), arg(V6, 'all', W6), not_identical(R6, W6))))), [])`
- cases:further("\[\]", \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], "\[\]", "\[\]")

### cases:possible(saysRunsOn(superbrain, some program(superbrain)))

Clause 9, line 42:

?program = some program(superbrain), ?checker = superbrain

- contrary(some program(superbrain), superbrain)

### cases:possible(silent(superbrain, some program(superbrain)))

Clause 9, line 42:

?program = some program(superbrain), ?checker = superbrain

- contrary(some program(superbrain), superbrain)

### cases:possible(saysStops(careful tool, some program(careful tool)))

Clause 9, line 42:

?program = some program(careful tool), ?checker = careful tool

- contrary(some program(careful tool), careful tool)

### contrary(some program(careful tool), careful tool)

Clause 8, line 34:

?checker = careful tool, ?program = some program(careful tool)

- checker(careful tool)
- program(careful tool)

### cases:possible(saysRunsOn(careful tool, some program(careful tool)))

Clause 9, line 42:

?program = some program(careful tool), ?checker = careful tool

- contrary(some program(careful tool), careful tool)

### cases:possible(silent(careful tool, some program(careful tool)))

Clause 9, line 42:

?program = some program(careful tool), ?checker = careful tool

- contrary(some program(careful tool), careful tool)

### cases:possible(stops(some program(superbrain)))

Clause 27, line 53:

?program = some program(superbrain), ?checker = superbrain

- contrary(some program(superbrain), superbrain)
- cases:possible(saysStops(superbrain, some program(superbrain)))

### cases:possible(stops(some program(careful tool)))

Clause 27, line 53:

?program = some program(careful tool), ?checker = careful tool

- contrary(some program(careful tool), careful tool)
- cases:possible(saysStops(careful tool, some program(careful tool)))

### cases:possible(wrong(careful tool))

Clause 29, line 65:

?checker = careful tool, ?program = some program(careful tool)

- cases:possible(saysStops(careful tool, some program(careful tool)))

### cases:clause(saysStops(superbrain, some program(superbrain)), \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\])

Clause 9, line 42:

?program = some program(superbrain), ?checker = superbrain

- contrary(some program(superbrain), superbrain)

### cases:clause(saysRunsOn(superbrain, some program(superbrain)), \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\])

Clause 9, line 42:

?program = some program(superbrain), ?checker = superbrain

- contrary(some program(superbrain), superbrain)

### cases:clause(silent(superbrain, some program(superbrain)), \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\])

Clause 9, line 42:

?program = some program(superbrain), ?checker = superbrain

- contrary(some program(superbrain), superbrain)

### cases:clause(saysStops(careful tool, some program(careful tool)), \[saysStops(careful tool, some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])

Clause 9, line 42:

?program = some program(careful tool), ?checker = careful tool

- contrary(some program(careful tool), careful tool)

### cases:clause(saysRunsOn(careful tool, some program(careful tool)), \[saysStops(careful tool, some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])

Clause 9, line 42:

?program = some program(careful tool), ?checker = careful tool

- contrary(some program(careful tool), careful tool)

### cases:clause(silent(careful tool, some program(careful tool)), \[saysStops(careful tool, some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])

Clause 9, line 42:

?program = some program(careful tool), ?checker = careful tool

- contrary(some program(careful tool), careful tool)

### cases:clause(never stops(some program(superbrain)), \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\])

Clause 27, line 53:

?program = some program(superbrain), ?checker = superbrain

- contrary(some program(superbrain), superbrain)
- cases:possible(saysStops(superbrain, some program(superbrain)))

### cases:clause(never saysStops(superbrain, some program(superbrain)), \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\])

Clause 27, line 53:

?program = some program(superbrain), ?checker = superbrain

- contrary(some program(superbrain), superbrain)
- cases:possible(saysStops(superbrain, some program(superbrain)))

### cases:clause(never stops(some program(careful tool)), \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\])

Clause 27, line 53:

?program = some program(careful tool), ?checker = careful tool

- contrary(some program(careful tool), careful tool)
- cases:possible(saysStops(careful tool, some program(careful tool)))

### cases:clause(never saysStops(careful tool, some program(careful tool)), \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\])

Clause 27, line 53:

?program = some program(careful tool), ?checker = careful tool

- contrary(some program(careful tool), careful tool)
- cases:possible(saysStops(careful tool, some program(careful tool)))

### cases:clause(stops(some program(superbrain)), \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\])

Clause 28, line 58:

?program = some program(superbrain), ?checker = superbrain

- contrary(some program(superbrain), superbrain)
- cases:possible(saysRunsOn(superbrain, some program(superbrain)))

### cases:clause(never saysRunsOn(superbrain, some program(superbrain)), \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\])

Clause 28, line 58:

?program = some program(superbrain), ?checker = superbrain

- contrary(some program(superbrain), superbrain)
- cases:possible(saysRunsOn(superbrain, some program(superbrain)))

### cases:clause(stops(some program(careful tool)), \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\])

Clause 28, line 58:

?program = some program(careful tool), ?checker = careful tool

- contrary(some program(careful tool), careful tool)
- cases:possible(saysRunsOn(careful tool, some program(careful tool)))

### cases:clause(never saysRunsOn(careful tool, some program(careful tool)), \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\])

Clause 28, line 58:

?program = some program(careful tool), ?checker = careful tool

- contrary(some program(careful tool), careful tool)
- cases:possible(saysRunsOn(careful tool, some program(careful tool)))

### cases:clause(wrong(superbrain), \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\])

Clause 29, line 65:

?checker = superbrain, ?program = some program(superbrain)

- cases:possible(saysStops(superbrain, some program(superbrain)))

### cases:clause(never saysStops(superbrain, some program(superbrain)), \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\])

Clause 29, line 65:

?checker = superbrain, ?program = some program(superbrain)

- cases:possible(saysStops(superbrain, some program(superbrain)))

### cases:clause(stops(some program(superbrain)), \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\])

Clause 29, line 65:

?checker = superbrain, ?program = some program(superbrain)

- cases:possible(saysStops(superbrain, some program(superbrain)))

### cases:clause(wrong(careful tool), \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\])

Clause 29, line 65:

?checker = careful tool, ?program = some program(careful tool)

- cases:possible(saysStops(careful tool, some program(careful tool)))

### cases:clause(never saysStops(careful tool, some program(careful tool)), \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\])

Clause 29, line 65:

?checker = careful tool, ?program = some program(careful tool)

- cases:possible(saysStops(careful tool, some program(careful tool)))

### cases:clause(stops(some program(careful tool)), \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\])

Clause 29, line 65:

?checker = careful tool, ?program = some program(careful tool)

- cases:possible(saysStops(careful tool, some program(careful tool)))

### cases:clause(wrong(superbrain), \[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\])

Clause 30, line 70:

?checker = superbrain, ?program = some program(superbrain)

- cases:possible(saysRunsOn(superbrain, some program(superbrain)))
- cases:possible(stops(some program(superbrain)))

### cases:clause(never saysRunsOn(superbrain, some program(superbrain)), \[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\])

Clause 30, line 70:

?checker = superbrain, ?program = some program(superbrain)

- cases:possible(saysRunsOn(superbrain, some program(superbrain)))
- cases:possible(stops(some program(superbrain)))

### cases:clause(never stops(some program(superbrain)), \[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\])

Clause 30, line 70:

?checker = superbrain, ?program = some program(superbrain)

- cases:possible(saysRunsOn(superbrain, some program(superbrain)))
- cases:possible(stops(some program(superbrain)))

### cases:clause(wrong(careful tool), \[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\])

Clause 30, line 70:

?checker = careful tool, ?program = some program(careful tool)

- cases:possible(saysRunsOn(careful tool, some program(careful tool)))
- cases:possible(stops(some program(careful tool)))

### cases:clause(never saysRunsOn(careful tool, some program(careful tool)), \[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\])

Clause 30, line 70:

?checker = careful tool, ?program = some program(careful tool)

- cases:possible(saysRunsOn(careful tool, some program(careful tool)))
- cases:possible(stops(some program(careful tool)))

### cases:clause(never stops(some program(careful tool)), \[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\])

Clause 30, line 70:

?checker = careful tool, ?program = some program(careful tool)

- cases:possible(saysRunsOn(careful tool, some program(careful tool)))
- cases:possible(stops(some program(careful tool)))

### never silent(superbrain, some program(superbrain))

Clause 36:

`A1` = superbrain, `A2` = some program(superbrain)

- never silent(superbrain, some program(superbrain))

### never silent(superbrain, some program(superbrain))

Clause 10, line 46:

?checker = superbrain, ?program = some program(superbrain)

- alwaysAnswers(superbrain)
- contrary(some program(superbrain), superbrain)

### cases:denial(stops(some program(superbrain)))

Clause 27, line 53:

?program = some program(superbrain), ?checker = superbrain

- contrary(some program(superbrain), superbrain)
- cases:possible(saysStops(superbrain, some program(superbrain)))

### cases:denial(stops(some program(careful tool)))

Clause 27, line 53:

?program = some program(careful tool), ?checker = careful tool

- contrary(some program(careful tool), careful tool)
- cases:possible(saysStops(careful tool, some program(careful tool)))

### cases:denial(silent(superbrain, some program(superbrain)))

Clause 36:

`A1` = superbrain, `A2` = some program(superbrain)

- never silent(superbrain, some program(superbrain))

### question 2(careful tool, \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])

Clause 17, line 80:

?checker = careful tool, `V1` = \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\]

- open wrong(careful tool)

### open wrong(careful tool)

Clause 66:

`A` = wrong(careful tool), `Case` = \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\], `Cs` = \[\[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\], \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\], `Ls` = \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]

- cases:possible(wrong(careful tool))
- cases:relevant(wrong(careful tool), \[\[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\], \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\])
- cases:solve(\[\[never wrong(careful tool)\], \[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\], \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\], cases:open(\[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]))
- cases:shown(\[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\], \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])

### cases:relevant(wrong(careful tool), \[\[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\], \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\])

Clause 48:

`L` = wrong(careful tool), `Cs` = \[\[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\], \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\], `M` = never wrong(careful tool), `_#0` = ?X6

- `once(or(unify(struct('$md:wrong', 'careful tool'), never(never(struct('$md:wrong', 'careful tool')))), and(not_unify(struct('$md:wrong', 'careful tool'), never(X6)), unify(never(struct('$md:wrong', 'careful tool')), never(struct('$md:wrong', 'careful tool'))))))`
- cases:gather(\[wrong(careful tool)\], \[never wrong(careful tool)\], \[\[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\], \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\])

### cases:gather(\[wrong(careful tool)\], \[never wrong(careful tool)\], \[\[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\], \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\])

Clause 49:

`Ls` = \[wrong(careful tool)\], `Seen` = \[never wrong(careful tool)\], `Cs` = \[\[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\], \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\], `All` = `all(struct('$md:wrong', 'careful tool'))`, `Old` = `old(never(struct('$md:wrong', 'careful tool')))`, `C` = ?Y6, `_#0` = ?Z6, `Arity90` = ?A7, `I` = ?B7, `L` = ?C7, `D` = ?D7, `_#1` = ?E7, `Arity91` = ?F7, `J` = ?G7, `K` = ?H7, `_#2` = ?I7, `Arity92` = ?J7, `H` = ?K7, `S` = ?L7, `Cs0` = \[\[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\]\], `All93` = `all([struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))], [struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))])`, `Item96` = ?M7, `_#3` = ?N7, `Arity98` = ?O7, `I94` = ?P7, `H95` = ?Q7, `Before97` = ?R7, `New` = \[\[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\]\], `Set` = `set([struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))], [struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))])`, `_#4` = ?S7, `Arity99` = ?T7, `_#5` = ?U7, `Arity100` = ?V7, `Next` = \[never wrong(careful tool), wrong(careful tool)\], `Met` = `met(never(struct('$md:wrong', 'careful tool')), struct('$md:wrong', 'careful tool'))`, `M` = ?W7, `_#6` = ?X7, `Arity101` = ?Y7, `_#7` = ?Z7, `Arity102` = ?A8, `_#8` = ?B8, `_#9` = ?C8, `Arity104` = ?D8, `I103` = ?E8, `Item103` = ?F8, `Ms0` = \[stops(some program(careful tool)), never stops(some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), saysStops(careful tool, some program(careful tool))\], `All105` = `all(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))`, `Item108` = ?G8, `_#10` = ?H8, `Arity110` = ?I8, `I106` = ?J8, `H107` = ?K8, `Before109` = ?L8, `Ms` = \[stops(some program(careful tool)), never stops(some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), saysStops(careful tool, some program(careful tool))\]

- `univ(all(struct('$md:wrong', 'careful tool')), ['all', struct('$md:wrong', 'careful tool')])`
- `univ(old(never(struct('$md:wrong', 'careful tool'))), ['old', never(struct('$md:wrong', 'careful tool'))])`
- `findall_sorted(Y6, and(functor(all(struct('$md:wrong', 'careful tool')), Z6, A7), struct('amounts:upto', A7, B7), arg(B7, all(struct('$md:wrong', 'careful tool')), C7), struct('cases:helps', C7, Y6), univ(D7, ['c', ...Y6]), findall(1, and(functor(D7, E7, F7), struct('amounts:upto', F7, G7), arg(G7, D7, H7), functor(old(never(struct('$md:wrong', 'careful tool'))), I7, J7), struct('amounts:upto', J7, K7), arg(K7, old(never(struct('$md:wrong', 'careful tool'))), L7), identical(H7, L7)), [])), [[struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))], [struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))]])`
- `univ(all([struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))], [struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))]), ['all', [struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))], [struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))]])`
- `findall(M7, and(functor(all([struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))], [struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))]), N7, O7), struct('amounts:upto', O7, P7), arg(P7, all([struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))], [struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))]), M7), once(or(eq(P7, 1), and(is(Q7, sub(P7, 1)), arg(Q7, all([struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))], [struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))]), R7), not_identical(M7, R7))))), [[struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))], [struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))]])`
- `univ(set([struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))], [struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))]), ['set', [struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))], [struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))]])`
- `findall(C7, or(and(functor(old(never(struct('$md:wrong', 'careful tool'))), S7, T7), struct('amounts:upto', T7, B7), arg(B7, old(never(struct('$md:wrong', 'careful tool'))), C7)), and(functor(all(struct('$md:wrong', 'careful tool')), U7, V7), struct('amounts:upto', V7, B7), arg(B7, all(struct('$md:wrong', 'careful tool')), C7))), [never(struct('$md:wrong', 'careful tool')), struct('$md:wrong', 'careful tool')])`
- `univ(met(never(struct('$md:wrong', 'careful tool')), struct('$md:wrong', 'careful tool')), ['met', never(struct('$md:wrong', 'careful tool')), struct('$md:wrong', 'careful tool')])`
- `findall_sorted(W7, and(functor(set([struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))], [struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))]), X7, Y7), struct('amounts:upto', Y7, B7), arg(B7, set([struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))], [struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))]), Y6), univ(D7, ['c', ...Y6]), functor(D7, Z7, A8), struct('amounts:upto', A8, G7), arg(G7, D7, H7), once(or(unify(H7, never(W7)), and(not_unify(H7, never(B8)), unify(W7, never(H7))))), findall(1, and(functor(met(never(struct('$md:wrong', 'careful tool')), struct('$md:wrong', 'careful tool')), C8, D8), struct('amounts:upto', D8, E8), arg(E8, met(never(struct('$md:wrong', 'careful tool')), struct('$md:wrong', 'careful tool')), F8), identical(F8, W7)), [])), [struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))])`
- `univ(all(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), ['all', struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))])`
- `findall(G8, and(functor(all(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), H8, I8), struct('amounts:upto', I8, J8), arg(J8, all(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), G8), once(or(eq(J8, 1), and(is(K8, sub(J8, 1)), arg(K8, all(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), L8), not_identical(G8, L8))))), [struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))])`
- cases:further(\[stops(some program(careful tool)), never stops(some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), saysStops(careful tool, some program(careful tool))\], \[never wrong(careful tool), wrong(careful tool)\], \[\[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\]\], \[\[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\], \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\])

### cases:further(\[stops(some program(careful tool)), never stops(some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), saysStops(careful tool, some program(careful tool))\], \[never wrong(careful tool), wrong(careful tool)\], \[\[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\]\], \[\[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\], \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\])

Clause 51:

`L` = stops(some program(careful tool)), `Ls` = \[never stops(some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), saysStops(careful tool, some program(careful tool))\], `Seen` = \[never wrong(careful tool), wrong(careful tool)\], `New` = \[\[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\]\], `Cs` = \[\[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\], \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\], `Rest` = \[\[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\], `Set` = `set([struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))], [struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))])`, `More` = `more([struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))], [never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))])`, `C` = ?M8, `_#0` = ?N8, `Arity111` = ?O8, `I` = ?P8, `_#1` = ?Q8, `Arity112` = ?R8

- cases:gather(\[stops(some program(careful tool)), never stops(some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), saysStops(careful tool, some program(careful tool))\], \[never wrong(careful tool), wrong(careful tool)\], \[\[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\])
- `univ(set([struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))], [struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))]), ['set', [struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))], [struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))]])`
- `univ(more([struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))], [never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))]), ['more', [struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))], [never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))]])`
- `findall(M8, or(and(functor(set([struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))], [struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))]), N8, O8), struct('amounts:upto', O8, P8), arg(P8, set([struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))], [struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))]), M8)), and(functor(more([struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))], [never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))]), Q8, R8), struct('amounts:upto', R8, P8), arg(P8, more([struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))], [never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))]), M8))), [[struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))], [struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))], [struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))], [never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))]])`

### cases:gather(\[stops(some program(careful tool)), never stops(some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), saysStops(careful tool, some program(careful tool))\], \[never wrong(careful tool), wrong(careful tool)\], \[\[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\])

Clause 49:

`Ls` = \[stops(some program(careful tool)), never stops(some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), saysStops(careful tool, some program(careful tool))\], `Seen` = \[never wrong(careful tool), wrong(careful tool)\], `Cs` = \[\[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\], `All` = `all(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))`, `Old` = `old(never(struct('$md:wrong', 'careful tool')), struct('$md:wrong', 'careful tool'))`, `C` = ?S8, `_#0` = ?T8, `Arity90` = ?U8, `I` = ?V8, `L` = ?W8, `D` = ?X8, `_#1` = ?Y8, `Arity91` = ?Z8, `J` = ?A9, `K` = ?B9, `_#2` = ?C9, `Arity92` = ?D9, `H` = ?E9, `S` = ?F9, `Cs0` = \[\[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\], `All93` = `all([struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))], [never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))])`, `Item96` = ?G9, `_#3` = ?H9, `Arity98` = ?I9, `I94` = ?J9, `H95` = ?K9, `Before97` = ?L9, `New` = \[\[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\], `Set` = `set([struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))], [never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))])`, `_#4` = ?M9, `Arity99` = ?N9, `_#5` = ?O9, `Arity100` = ?P9, `Next` = \[never wrong(careful tool), wrong(careful tool), stops(some program(careful tool)), never stops(some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), saysStops(careful tool, some program(careful tool))\], `Met` = `met(never(struct('$md:wrong', 'careful tool')), struct('$md:wrong', 'careful tool'), struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))`, `M` = ?Q9, `_#6` = ?R9, `Arity101` = ?S9, `_#7` = ?T9, `Arity102` = ?U9, `_#8` = ?V9, `_#9` = ?W9, `Arity104` = ?X9, `I103` = ?Y9, `Item103` = ?Z9, `Ms0` = "\[\]", `All105` = all, `Item108` = ?A10, `_#10` = ?B10, `Arity110` = ?C10, `I106` = ?D10, `H107` = ?E10, `Before109` = ?F10, `Ms` = "\[\]"

- `univ(all(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), ['all', struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))])`
- `univ(old(never(struct('$md:wrong', 'careful tool')), struct('$md:wrong', 'careful tool')), ['old', never(struct('$md:wrong', 'careful tool')), struct('$md:wrong', 'careful tool')])`
- `findall_sorted(S8, and(functor(all(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), T8, U8), struct('amounts:upto', U8, V8), arg(V8, all(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), W8), struct('cases:helps', W8, S8), univ(X8, ['c', ...S8]), findall(1, and(functor(X8, Y8, Z8), struct('amounts:upto', Z8, A9), arg(A9, X8, B9), functor(old(never(struct('$md:wrong', 'careful tool')), struct('$md:wrong', 'careful tool')), C9, D9), struct('amounts:upto', D9, E9), arg(E9, old(never(struct('$md:wrong', 'careful tool')), struct('$md:wrong', 'careful tool')), F9), identical(B9, F9)), [])), [[struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))], [never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))]])`
- `univ(all([struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))], [never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))]), ['all', [struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))], [never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))]])`
- `findall(G9, and(functor(all([struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))], [never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))]), H9, I9), struct('amounts:upto', I9, J9), arg(J9, all([struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))], [never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))]), G9), once(or(eq(J9, 1), and(is(K9, sub(J9, 1)), arg(K9, all([struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))], [never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))]), L9), not_identical(G9, L9))))), [[struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))], [never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))]])`
- `univ(set([struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))], [never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))]), ['set', [struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))], [never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))]])`
- `findall(W8, or(and(functor(old(never(struct('$md:wrong', 'careful tool')), struct('$md:wrong', 'careful tool')), M9, N9), struct('amounts:upto', N9, V8), arg(V8, old(never(struct('$md:wrong', 'careful tool')), struct('$md:wrong', 'careful tool')), W8)), and(functor(all(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), O9, P9), struct('amounts:upto', P9, V8), arg(V8, all(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), W8))), [never(struct('$md:wrong', 'careful tool')), struct('$md:wrong', 'careful tool'), struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))])`
- `univ(met(never(struct('$md:wrong', 'careful tool')), struct('$md:wrong', 'careful tool'), struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), ['met', never(struct('$md:wrong', 'careful tool')), struct('$md:wrong', 'careful tool'), struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))])`
- `findall_sorted(Q9, and(functor(set([struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))], [never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))]), R9, S9), struct('amounts:upto', S9, V8), arg(V8, set([struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))], [never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))]), S8), univ(X8, ['c', ...S8]), functor(X8, T9, U9), struct('amounts:upto', U9, A9), arg(A9, X8, B9), once(or(unify(B9, never(Q9)), and(not_unify(B9, never(V9)), unify(Q9, never(B9))))), findall(1, and(functor(met(never(struct('$md:wrong', 'careful tool')), struct('$md:wrong', 'careful tool'), struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), W9, X9), struct('amounts:upto', X9, Y9), arg(Y9, met(never(struct('$md:wrong', 'careful tool')), struct('$md:wrong', 'careful tool'), struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), Z9), identical(Z9, Q9)), [])), [])`
- `univ('all', ['all'])`
- `findall(A10, and(functor('all', B10, C10), struct('amounts:upto', C10, D10), arg(D10, 'all', A10), once(or(eq(D10, 1), and(is(E10, sub(D10, 1)), arg(E10, 'all', F10), not_identical(A10, F10))))), [])`
- cases:further("\[\]", \[never wrong(careful tool), wrong(careful tool), stops(some program(careful tool)), never stops(some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), saysStops(careful tool, some program(careful tool))\], \[\[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\], \[\[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\])

### cases:shown(\[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\], \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])

Clause 68:

`Ls` = \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\], `Case` = \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\], `Old` = `old(never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))))`, `K` = ?G10, `_#0` = ?H10, `Arity136` = ?I10, `I` = ?J10, `L` = ?K10, `M` = ?L10, `_#1` = ?M10, `C` = ?N10, `D` = ?O10, `_#2` = ?P10, `Arity137` = ?Q10, `J` = ?R10, `_#3` = ?S10, `Arity139` = ?T10, `I138` = ?U10, `Item138` = ?V10, `_#4` = ?W10, `Arity140` = ?X10, `H` = ?Y10, `N` = ?Z10, `P` = ?A11, `_#5` = ?B11, `_#6` = ?C11, `Arity142` = ?D11, `I141` = ?E11, `Item141` = ?F11, `Ks0` = \[silent(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\], `All143` = `all(struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool'])))`, `Item146` = ?G11, `_#7` = ?H11, `Arity148` = ?I11, `I144` = ?J11, `H145` = ?K11, `Before147` = ?L11, `Ks` = \[silent(careful tool, some program(careful tool))\]

- `univ(old(never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))), ['old', never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))])`
- `findall_sorted(G10, and(functor(old(never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))), H10, I10), struct('amounts:upto', I10, J10), arg(J10, old(never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))), K10), once(or(unify(K10, never(L10)), and(not_unify(K10, never(M10)), unify(L10, never(K10))))), struct('cases:clause', L10, N10), univ(O10, ['c', ...N10]), functor(O10, P10, Q10), struct('amounts:upto', Q10, R10), arg(R10, O10, G10), findall(1, and(functor(old(never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))), S10, T10), struct('amounts:upto', T10, U10), arg(U10, old(never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))), V10), identical(V10, G10)), []), findall(1, and(functor(O10, W10, X10), struct('amounts:upto', X10, Y10), arg(Y10, O10, Z10), not_identical(Z10, G10), once(or(unify(Z10, never(A11)), and(not_unify(Z10, never(B11)), unify(A11, never(Z10))))), findall(1, and(functor(old(never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))), C11, D11), struct('amounts:upto', D11, E11), arg(E11, old(never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))), F11), identical(F11, A11)), []), not(struct('cases:settled', A11))), [])), [struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool']))])`
- `univ(all(struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool']))), ['all', struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool']))])`
- `findall(G11, and(functor(all(struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool']))), H11, I11), struct('amounts:upto', I11, J11), arg(J11, all(struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool']))), G11), once(or(eq(J11, 1), and(is(K11, sub(J11, 1)), arg(K11, all(struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool'])), struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool']))), L11), not_identical(G11, L11))))), [struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool']))])`
- cases:completed(\[silent(careful tool, some program(careful tool))\], \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\], \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])

### cases:completed(\[silent(careful tool, some program(careful tool))\], \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\], \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])

Clause 70:

`K` = silent(careful tool, some program(careful tool)), `Ks` = "\[\]", `Ls` = \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\], `Case` = \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\], `New` = `struct('new', struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool'])))`, `Old` = `old(never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))))`, `L` = ?M11, `_#0` = ?N11, `Arity150` = ?O11, `I` = ?P11, `_#1` = ?Q11, `Arity151` = ?R11, `Ms` = \[silent(careful tool, some program(careful tool)), never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]

- `univ(struct('new', struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool']))), ['new', struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool']))])`
- `univ(old(never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))), ['old', never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))])`
- `findall(M11, or(and(functor(struct('new', struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool']))), N11, O11), struct('amounts:upto', O11, P11), arg(P11, struct('new', struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool']))), M11)), and(functor(old(never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))), Q11, R11), struct('amounts:upto', R11, P11), arg(P11, old(never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))), M11))), [struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool'])), never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))])`
- cases:shown(\[silent(careful tool, some program(careful tool)), never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\], \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])

### cases:shown(\[silent(careful tool, some program(careful tool)), never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\], \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])

Clause 68:

`Ls` = \[silent(careful tool, some program(careful tool)), never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\], `Case` = \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\], `Old` = `old(struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool'])), never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))))`, `K` = ?S11, `_#0` = ?T11, `Arity136` = ?U11, `I` = ?V11, `L` = ?W11, `M` = ?X11, `_#1` = ?Y11, `C` = ?Z11, `D` = ?A12, `_#2` = ?B12, `Arity137` = ?C12, `J` = ?D12, `_#3` = ?E12, `Arity139` = ?F12, `I138` = ?G12, `Item138` = ?H12, `_#4` = ?I12, `Arity140` = ?J12, `H` = ?K12, `N` = ?L12, `P` = ?M12, `_#5` = ?N12, `_#6` = ?O12, `Arity142` = ?P12, `I141` = ?Q12, `Item141` = ?R12, `Ks0` = "\[\]", `All143` = all, `Item146` = ?S12, `_#7` = ?T12, `Arity148` = ?U12, `I144` = ?V12, `H145` = ?W12, `Before147` = ?X12, `Ks` = "\[\]"

- `univ(old(struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool'])), never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))), ['old', struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool'])), never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))])`
- `findall_sorted(S11, and(functor(old(struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool'])), never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))), T11, U11), struct('amounts:upto', U11, V11), arg(V11, old(struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool'])), never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))), W11), once(or(unify(W11, never(X11)), and(not_unify(W11, never(Y11)), unify(X11, never(W11))))), struct('cases:clause', X11, Z11), univ(A12, ['c', ...Z11]), functor(A12, B12, C12), struct('amounts:upto', C12, D12), arg(D12, A12, S11), findall(1, and(functor(old(struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool'])), never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))), E12, F12), struct('amounts:upto', F12, G12), arg(G12, old(struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool'])), never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))), H12), identical(H12, S11)), []), findall(1, and(functor(A12, I12, J12), struct('amounts:upto', J12, K12), arg(K12, A12, L12), not_identical(L12, S11), once(or(unify(L12, never(M12)), and(not_unify(L12, never(N12)), unify(M12, never(L12))))), findall(1, and(functor(old(struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool'])), never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))), O12, P12), struct('amounts:upto', P12, Q12), arg(Q12, old(struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool'])), never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))), R12), identical(R12, M12)), []), not(struct('cases:settled', M12))), [])), [])`
- `univ('all', ['all'])`
- `findall(S12, and(functor('all', T12, U12), struct('amounts:upto', U12, V12), arg(V12, 'all', S12), once(or(eq(V12, 1), and(is(W12, sub(V12, 1)), arg(W12, 'all', X12), not_identical(S12, X12))))), [])`
- cases:completed("\[\]", \[silent(careful tool, some program(careful tool)), never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\], \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])

### check 1 holds(superbrain)

Clause 19, line 86:

?checker = superbrain

- certain wrong(superbrain)
- program(superbrain)
- alwaysAnswers(superbrain)

## Derived facts

### question 1(?Y12)

- question 1(superbrain)

### cases:possible(?Y12)

- cases:possible(saysStops(superbrain, some program(superbrain)))
- cases:possible(saysRunsOn(superbrain, some program(superbrain)))
- cases:possible(silent(superbrain, some program(superbrain)))
- cases:possible(saysStops(careful tool, some program(careful tool)))
- cases:possible(saysRunsOn(careful tool, some program(careful tool)))
- cases:possible(silent(careful tool, some program(careful tool)))
- cases:possible(stops(some program(superbrain)))
- cases:possible(stops(some program(careful tool)))
- cases:possible(wrong(superbrain))
- cases:possible(wrong(careful tool))

### cases:clause(?Y12, ?Z12)

- cases:clause(saysStops(superbrain, some program(superbrain)), \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\])
- cases:clause(saysRunsOn(superbrain, some program(superbrain)), \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\])
- cases:clause(silent(superbrain, some program(superbrain)), \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\])
- cases:clause(saysStops(careful tool, some program(careful tool)), \[saysStops(careful tool, some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])
- cases:clause(saysRunsOn(careful tool, some program(careful tool)), \[saysStops(careful tool, some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])
- cases:clause(silent(careful tool, some program(careful tool)), \[saysStops(careful tool, some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])
- cases:clause(never stops(some program(superbrain)), \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\])
- cases:clause(never saysStops(superbrain, some program(superbrain)), \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\])
- cases:clause(never stops(some program(careful tool)), \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\])
- cases:clause(never saysStops(careful tool, some program(careful tool)), \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\])
- cases:clause(stops(some program(superbrain)), \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\])
- cases:clause(never saysRunsOn(superbrain, some program(superbrain)), \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\])
- cases:clause(stops(some program(careful tool)), \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\])
- cases:clause(never saysRunsOn(careful tool, some program(careful tool)), \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\])
- cases:clause(wrong(superbrain), \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\])
- cases:clause(never saysStops(superbrain, some program(superbrain)), \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\])
- cases:clause(stops(some program(superbrain)), \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\])
- cases:clause(wrong(careful tool), \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\])
- cases:clause(never saysStops(careful tool, some program(careful tool)), \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\])
- cases:clause(stops(some program(careful tool)), \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\])
- cases:clause(wrong(superbrain), \[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\])
- cases:clause(never saysRunsOn(superbrain, some program(superbrain)), \[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\])
- cases:clause(never stops(some program(superbrain)), \[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\])
- cases:clause(wrong(careful tool), \[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\])
- cases:clause(never saysRunsOn(careful tool, some program(careful tool)), \[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\])
- cases:clause(never stops(some program(careful tool)), \[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\])
- cases:clause(never silent(superbrain, some program(superbrain)), \[never silent(superbrain, some program(superbrain))\])

### contrary(?Y12, ?Z12)

- contrary(some program(superbrain), superbrain)
- contrary(some program(careful tool), careful tool)

### never ?Y12

- never silent(superbrain, some program(superbrain))

### stops(?Y12)

No answers.

### wrong(?Y12)

No answers.

### cases:denial(?Y12)

- cases:denial(stops(some program(superbrain)))
- cases:denial(stops(some program(careful tool)))
- cases:denial(silent(superbrain, some program(superbrain)))

### question 2(?Y12, ?Z12)

- question 2(careful tool, \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])

### check 1 holds(?Y12)

- check 1 holds(superbrain)

### check 1 fails(?Y12)

No answers.

## Calls

### question 1(?A)

- question 1(superbrain)

### certain wrong(?B)

- certain wrong(superbrain)

### cases:possible(wrong(?C))

- cases:possible(wrong(superbrain))
- cases:possible(wrong(careful tool))

### cases:relevant(wrong(superbrain), ?D)

- cases:relevant(wrong(superbrain), \[\[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\], \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\])

### cases:gather(\[wrong(superbrain)\], \[never wrong(superbrain)\], ?E)

- cases:gather(\[wrong(superbrain)\], \[never wrong(superbrain)\], \[\[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\], \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\])

### amounts:upto(1, ?F)

- amounts:upto(1, 1)

### cases:helps(wrong(superbrain), ?G)

- cases:helps(wrong(superbrain), \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\])
- cases:helps(wrong(superbrain), \[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\])

### cases:settled(wrong(superbrain))

No.

### cases:clause(wrong(superbrain), \[wrong(superbrain)\])

No.

### cases:clause(wrong(superbrain), ?H)

- cases:clause(wrong(superbrain), \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\])
- cases:clause(wrong(superbrain), \[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\])

### amounts:upto(3, ?I)

- amounts:upto(3, 1)
- amounts:upto(3, 2)
- amounts:upto(3, 3)

### amounts:upto(2, ?J)

- amounts:upto(2, 1)
- amounts:upto(2, 2)

### cases:settled(never saysStops(superbrain, some program(superbrain)))

No.

### cases:clause(never saysStops(superbrain, some program(superbrain)), \[never saysStops(superbrain, some program(superbrain))\])

No.

### cases:clause(saysStops(superbrain, some program(superbrain)), ?_10)

- cases:clause(saysStops(superbrain, some program(superbrain)), \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\])

### cases:settled(stops(some program(superbrain)))

No.

### cases:clause(stops(some program(superbrain)), \[stops(some program(superbrain))\])

No.

### cases:clause(never stops(some program(superbrain)), ?_10)

- cases:clause(never stops(some program(superbrain)), \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\])
- cases:clause(never stops(some program(superbrain)), \[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\])

### cases:settled(never saysRunsOn(superbrain, some program(superbrain)))

No.

### cases:clause(never saysRunsOn(superbrain, some program(superbrain)), \[never saysRunsOn(superbrain, some program(superbrain))\])

No.

### cases:clause(saysRunsOn(superbrain, some program(superbrain)), ?_10)

- cases:clause(saysRunsOn(superbrain, some program(superbrain)), \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\])

### cases:settled(never stops(some program(superbrain)))

No.

### cases:clause(never stops(some program(superbrain)), \[never stops(some program(superbrain))\])

No.

### cases:clause(stops(some program(superbrain)), ?_10)

- cases:clause(stops(some program(superbrain)), \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\])
- cases:clause(stops(some program(superbrain)), \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\])

### amounts:upto(4, ?L)

- amounts:upto(4, 1)
- amounts:upto(4, 2)
- amounts:upto(4, 3)
- amounts:upto(4, 4)

### cases:further(\[stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain)\], \[\[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\]\], ?M)

- cases:further(\[stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain)\], \[\[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\]\], \[\[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\], \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\])

### cases:gather(\[stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain)\], ?N)

- cases:gather(\[stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain)\], \[\[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\])

### cases:helps(stops(some program(superbrain)), ?O)

- cases:helps(stops(some program(superbrain)), \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\])

### cases:clause(stops(some program(superbrain)), ?P)

- cases:clause(stops(some program(superbrain)), \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\])
- cases:clause(stops(some program(superbrain)), \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\])

### cases:clause(never wrong(superbrain), ?_16)

No answers.

### cases:helps(never stops(some program(superbrain)), ?O)

- cases:helps(never stops(some program(superbrain)), \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\])

### cases:clause(never stops(some program(superbrain)), ?R)

- cases:clause(never stops(some program(superbrain)), \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\])
- cases:clause(never stops(some program(superbrain)), \[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\])

### cases:helps(saysRunsOn(superbrain, some program(superbrain)), ?O)

- cases:helps(saysRunsOn(superbrain, some program(superbrain)), \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\])

### cases:settled(saysRunsOn(superbrain, some program(superbrain)))

No.

### cases:clause(saysRunsOn(superbrain, some program(superbrain)), \[saysRunsOn(superbrain, some program(superbrain))\])

No.

### cases:clause(saysRunsOn(superbrain, some program(superbrain)), ?S)

- cases:clause(saysRunsOn(superbrain, some program(superbrain)), \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\])

### cases:settled(saysStops(superbrain, some program(superbrain)))

No.

### cases:clause(saysStops(superbrain, some program(superbrain)), \[saysStops(superbrain, some program(superbrain))\])

No.

### cases:clause(never saysStops(superbrain, some program(superbrain)), ?_19)

- cases:clause(never saysStops(superbrain, some program(superbrain)), \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\])
- cases:clause(never saysStops(superbrain, some program(superbrain)), \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\])

### cases:settled(silent(superbrain, some program(superbrain)))

No.

### cases:clause(silent(superbrain, some program(superbrain)), \[silent(superbrain, some program(superbrain))\])

No.

### cases:clause(never silent(superbrain, some program(superbrain)), ?_19)

- cases:clause(never silent(superbrain, some program(superbrain)), \[never silent(superbrain, some program(superbrain))\])

### cases:helps(saysStops(superbrain, some program(superbrain)), ?O)

- cases:helps(saysStops(superbrain, some program(superbrain)), \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\])

### cases:clause(saysStops(superbrain, some program(superbrain)), ?U)

- cases:clause(saysStops(superbrain, some program(superbrain)), \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\])

### cases:clause(never saysRunsOn(superbrain, some program(superbrain)), ?_21)

- cases:clause(never saysRunsOn(superbrain, some program(superbrain)), \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\])
- cases:clause(never saysRunsOn(superbrain, some program(superbrain)), \[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\])

### amounts:upto(6, ?W)

- amounts:upto(6, 1)
- amounts:upto(6, 2)
- amounts:upto(6, 3)
- amounts:upto(6, 4)
- amounts:upto(6, 5)
- amounts:upto(6, 6)

### amounts:upto(5, ?X)

- amounts:upto(5, 1)
- amounts:upto(5, 2)
- amounts:upto(5, 3)
- amounts:upto(5, 4)
- amounts:upto(5, 5)

### cases:further(\[never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], \[\[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\]\], ?Y)

- cases:further(\[never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], \[\[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\]\], \[\[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\])

### cases:gather(\[never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], ?Z)

- cases:gather(\[never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain))\], \[\[never silent(superbrain, some program(superbrain))\]\])

### cases:helps(never saysRunsOn(superbrain, some program(superbrain)), ?A1)

- cases:helps(never saysRunsOn(superbrain, some program(superbrain)), \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\])

### cases:clause(never saysRunsOn(superbrain, some program(superbrain)), ?B1)

- cases:clause(never saysRunsOn(superbrain, some program(superbrain)), \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\])
- cases:clause(never saysRunsOn(superbrain, some program(superbrain)), \[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\])

### cases:helps(never saysStops(superbrain, some program(superbrain)), ?A1)

- cases:helps(never saysStops(superbrain, some program(superbrain)), \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\])

### cases:clause(never saysStops(superbrain, some program(superbrain)), ?C1)

- cases:clause(never saysStops(superbrain, some program(superbrain)), \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\])
- cases:clause(never saysStops(superbrain, some program(superbrain)), \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\])

### cases:helps(never silent(superbrain, some program(superbrain)), ?A1)

- cases:helps(never silent(superbrain, some program(superbrain)), \[never silent(superbrain, some program(superbrain))\])

### cases:settled(never silent(superbrain, some program(superbrain)))

Yes.

### cases:clause(never silent(superbrain, some program(superbrain)), \[never silent(superbrain, some program(superbrain))\])

Yes.

### amounts:upto(9, ?D1)

- amounts:upto(9, 1)
- amounts:upto(9, 2)
- amounts:upto(9, 3)
- amounts:upto(9, 4)
- amounts:upto(9, 5)
- amounts:upto(9, 6)
- amounts:upto(9, 7)
- amounts:upto(9, 8)
- amounts:upto(9, 9)

### amounts:upto(8, ?E1)

- amounts:upto(8, 1)
- amounts:upto(8, 2)
- amounts:upto(8, 3)
- amounts:upto(8, 4)
- amounts:upto(8, 5)
- amounts:upto(8, 6)
- amounts:upto(8, 7)
- amounts:upto(8, 8)

### amounts:upto(7, ?F1)

- amounts:upto(7, 1)
- amounts:upto(7, 2)
- amounts:upto(7, 3)
- amounts:upto(7, 4)
- amounts:upto(7, 5)
- amounts:upto(7, 6)
- amounts:upto(7, 7)

### cases:further(\[silent(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], \[\[never silent(superbrain, some program(superbrain))\]\], ?G1)

- cases:further(\[silent(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], \[\[never silent(superbrain, some program(superbrain))\]\], \[\[never silent(superbrain, some program(superbrain))\]\])

### cases:gather(\[silent(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], ?H1)

- cases:gather(\[silent(superbrain, some program(superbrain))\], \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain))\], "\[\]")

### cases:helps(silent(superbrain, some program(superbrain)), ?I1)

- cases:helps(silent(superbrain, some program(superbrain)), \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\])

### cases:clause(silent(superbrain, some program(superbrain)), ?J1)

- cases:clause(silent(superbrain, some program(superbrain)), \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\])

### amounts:upto(0, ?K1)

No answers.

### cases:further("\[\]", \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], "\[\]", ?L1)

- cases:further("\[\]", \[never wrong(superbrain), wrong(superbrain), stops(some program(superbrain)), never stops(some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), saysStops(superbrain, some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain)), never saysStops(superbrain, some program(superbrain)), never silent(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], "\[\]", "\[\]")

### cases:solve(\[\[never wrong(superbrain)\], \[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\], \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:wrong', 'superbrain'))), c(struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), c(never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))))`, none)

Yes.

### cases:step(\[never wrong(superbrain), never silent(superbrain, some program(superbrain))\], `set(c(never(struct('$md:wrong', 'superbrain'))), c(struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), c(never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))))`, none)

Yes.

### cases:clash(\[never wrong(superbrain), never silent(superbrain, some program(superbrain))\])

No.

### cases:branch(\[never wrong(superbrain), never silent(superbrain, some program(superbrain))\], `set(c(never(struct('$md:wrong', 'superbrain'))), c(struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), c(never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))))`, none)

Yes.

### cases:search(`set(c(never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))))`, ?M1)

- cases:search(`set(c(never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))))`, none)

### cases:step("\[\]", `set(c(never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))))`, ?N1)

- cases:step("\[\]", `set(c(never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))))`, none)

### cases:branch(\[never saysRunsOn(superbrain, some program(superbrain))\], `set(c(never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))))`, ?O1)

- cases:branch(\[never saysRunsOn(superbrain, some program(superbrain))\], `set(c(never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))))`, none)

### cases:search(`set(c(never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))))`, ?P1)

- cases:search(`set(c(never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))))`, none)

### cases:step(\[saysStops(superbrain, some program(superbrain))\], `set(c(never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))))`, ?Q1)

- cases:step(\[saysStops(superbrain, some program(superbrain))\], `set(c(never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))))`, none)

### cases:clash(\[saysStops(superbrain, some program(superbrain))\])

No.

### cases:branch(\[saysStops(superbrain, some program(superbrain))\], `set(c(never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))))`, ?R1)

- cases:branch(\[saysStops(superbrain, some program(superbrain))\], `set(c(never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))))`, none)

### cases:search(`set(c(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))))`, ?S1)

- cases:search(`set(c(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))))`, none)

### cases:step(\[stops(some program(superbrain)), never stops(some program(superbrain))\], `set(c(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))))`, ?T1)

- cases:step(\[stops(some program(superbrain)), never stops(some program(superbrain))\], `set(c(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))))`, none)

### cases:clash(\[stops(some program(superbrain)), never stops(some program(superbrain))\])

Yes.

### cases:record(none, \[saysStops(superbrain, some program(superbrain))\], ?U1)

- cases:record(none, \[saysStops(superbrain, some program(superbrain))\], none)

### cases:record(none, \[never saysRunsOn(superbrain, some program(superbrain))\], ?V1)

- cases:record(none, \[never saysRunsOn(superbrain, some program(superbrain))\], none)

### cases:otherwise(none, never saysRunsOn(superbrain, some program(superbrain)), `set(c(never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))))`, ?W1)

- cases:otherwise(none, never saysRunsOn(superbrain, some program(superbrain)), `set(c(never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))))`, none)

### cases:branch(\[saysRunsOn(superbrain, some program(superbrain))\], `set(c(never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))))`, ?X1)

- cases:branch(\[saysRunsOn(superbrain, some program(superbrain))\], `set(c(never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))))`, none)

### cases:search(`set(c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))))`, ?Y1)

- cases:search(`set(c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))))`, none)

### cases:step(\[stops(some program(superbrain)), never stops(some program(superbrain))\], `set(c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))))`, ?Z1)

- cases:step(\[stops(some program(superbrain)), never stops(some program(superbrain))\], `set(c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))))`, none)

### cases:record(none, \[saysRunsOn(superbrain, some program(superbrain))\], ?A2)

- cases:record(none, \[saysRunsOn(superbrain, some program(superbrain))\], none)

### cases:record(none, \[never wrong(superbrain), never silent(superbrain, some program(superbrain))\], none)

Yes.

### cases:relevant(wrong(careful tool), ?D)

- cases:relevant(wrong(careful tool), \[\[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\], \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\])

### cases:gather(\[wrong(careful tool)\], \[never wrong(careful tool)\], ?B2)

- cases:gather(\[wrong(careful tool)\], \[never wrong(careful tool)\], \[\[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\], \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\])

### cases:helps(wrong(careful tool), ?C2)

- cases:helps(wrong(careful tool), \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\])
- cases:helps(wrong(careful tool), \[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\])

### cases:settled(wrong(careful tool))

No.

### cases:clause(wrong(careful tool), \[wrong(careful tool)\])

No.

### cases:clause(wrong(careful tool), ?D2)

- cases:clause(wrong(careful tool), \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\])
- cases:clause(wrong(careful tool), \[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\])

### cases:settled(never saysStops(careful tool, some program(careful tool)))

No.

### cases:clause(never saysStops(careful tool, some program(careful tool)), \[never saysStops(careful tool, some program(careful tool))\])

No.

### cases:clause(saysStops(careful tool, some program(careful tool)), ?_56)

- cases:clause(saysStops(careful tool, some program(careful tool)), \[saysStops(careful tool, some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])

### cases:settled(stops(some program(careful tool)))

No.

### cases:clause(stops(some program(careful tool)), \[stops(some program(careful tool))\])

No.

### cases:clause(never stops(some program(careful tool)), ?_56)

- cases:clause(never stops(some program(careful tool)), \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\])
- cases:clause(never stops(some program(careful tool)), \[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\])

### cases:settled(never saysRunsOn(careful tool, some program(careful tool)))

No.

### cases:clause(never saysRunsOn(careful tool, some program(careful tool)), \[never saysRunsOn(careful tool, some program(careful tool))\])

No.

### cases:clause(saysRunsOn(careful tool, some program(careful tool)), ?_56)

- cases:clause(saysRunsOn(careful tool, some program(careful tool)), \[saysStops(careful tool, some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])

### cases:settled(never stops(some program(careful tool)))

No.

### cases:clause(never stops(some program(careful tool)), \[never stops(some program(careful tool))\])

No.

### cases:clause(stops(some program(careful tool)), ?_56)

- cases:clause(stops(some program(careful tool)), \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\])
- cases:clause(stops(some program(careful tool)), \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\])

### cases:further(\[stops(some program(careful tool)), never stops(some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), saysStops(careful tool, some program(careful tool))\], \[never wrong(careful tool), wrong(careful tool)\], \[\[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\]\], ?F2)

- cases:further(\[stops(some program(careful tool)), never stops(some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), saysStops(careful tool, some program(careful tool))\], \[never wrong(careful tool), wrong(careful tool)\], \[\[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\]\], \[\[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\], \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\])

### cases:gather(\[stops(some program(careful tool)), never stops(some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), saysStops(careful tool, some program(careful tool))\], \[never wrong(careful tool), wrong(careful tool)\], ?G2)

- cases:gather(\[stops(some program(careful tool)), never stops(some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), saysStops(careful tool, some program(careful tool))\], \[never wrong(careful tool), wrong(careful tool)\], \[\[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\])

### cases:helps(stops(some program(careful tool)), ?H2)

- cases:helps(stops(some program(careful tool)), \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\])

### cases:clause(stops(some program(careful tool)), ?I2)

- cases:clause(stops(some program(careful tool)), \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\])
- cases:clause(stops(some program(careful tool)), \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\])

### cases:clause(never wrong(careful tool), ?_61)

No answers.

### cases:helps(never stops(some program(careful tool)), ?H2)

- cases:helps(never stops(some program(careful tool)), \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\])

### cases:clause(never stops(some program(careful tool)), ?K2)

- cases:clause(never stops(some program(careful tool)), \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\])
- cases:clause(never stops(some program(careful tool)), \[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\])

### cases:helps(saysRunsOn(careful tool, some program(careful tool)), ?H2)

No answers.

### cases:settled(saysRunsOn(careful tool, some program(careful tool)))

No.

### cases:clause(saysRunsOn(careful tool, some program(careful tool)), \[saysRunsOn(careful tool, some program(careful tool))\])

No.

### cases:clause(saysRunsOn(careful tool, some program(careful tool)), ?L2)

- cases:clause(saysRunsOn(careful tool, some program(careful tool)), \[saysStops(careful tool, some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])

### cases:settled(saysStops(careful tool, some program(careful tool)))

No.

### cases:clause(saysStops(careful tool, some program(careful tool)), \[saysStops(careful tool, some program(careful tool))\])

No.

### cases:clause(never saysStops(careful tool, some program(careful tool)), ?_64)

- cases:clause(never saysStops(careful tool, some program(careful tool)), \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\])
- cases:clause(never saysStops(careful tool, some program(careful tool)), \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\])

### cases:settled(silent(careful tool, some program(careful tool)))

No.

### cases:clause(silent(careful tool, some program(careful tool)), \[silent(careful tool, some program(careful tool))\])

No.

### cases:clause(never silent(careful tool, some program(careful tool)), ?_64)

No answers.

### cases:helps(saysStops(careful tool, some program(careful tool)), ?H2)

No answers.

### cases:clause(saysStops(careful tool, some program(careful tool)), ?N2)

- cases:clause(saysStops(careful tool, some program(careful tool)), \[saysStops(careful tool, some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])

### cases:clause(never saysRunsOn(careful tool, some program(careful tool)), ?_66)

- cases:clause(never saysRunsOn(careful tool, some program(careful tool)), \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\])
- cases:clause(never saysRunsOn(careful tool, some program(careful tool)), \[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\])

### cases:further("\[\]", \[never wrong(careful tool), wrong(careful tool), stops(some program(careful tool)), never stops(some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), saysStops(careful tool, some program(careful tool))\], \[\[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\], ?P2)

- cases:further("\[\]", \[never wrong(careful tool), wrong(careful tool), stops(some program(careful tool)), never stops(some program(careful tool)), saysRunsOn(careful tool, some program(careful tool)), saysStops(careful tool, some program(careful tool))\], \[\[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\], \[\[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\])

### cases:solve(\[\[never wrong(careful tool)\], \[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\], \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\], none)

No.

### cases:search(`set(c(never(struct('$md:wrong', 'careful tool'))), c(struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))), c(struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, none)

No.

### cases:step(\[never wrong(careful tool)\], `set(c(never(struct('$md:wrong', 'careful tool'))), c(struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))), c(struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, none)

No.

### cases:clash(\[never wrong(careful tool)\])

No.

### cases:branch(\[never wrong(careful tool)\], `set(c(never(struct('$md:wrong', 'careful tool'))), c(struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))), c(struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, none)

No.

### cases:search(`set(c(never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, ?Q2)

- cases:search(`set(c(never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, cases:open(\[never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]))

### cases:step("\[\]", `set(c(never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, ?R2)

- cases:step("\[\]", `set(c(never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, cases:open(\[never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]))

### cases:branch(\[never saysRunsOn(careful tool, some program(careful tool))\], `set(c(never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, ?S2)

- cases:branch(\[never saysRunsOn(careful tool, some program(careful tool))\], `set(c(never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, cases:open(\[never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]))

### cases:search(`set(c(never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, ?T2)

- cases:search(`set(c(never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, cases:open(\[never saysStops(careful tool, some program(careful tool))\]))

### cases:step("\[\]", `set(c(never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, ?U2)

- cases:step("\[\]", `set(c(never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, cases:open(\[never saysStops(careful tool, some program(careful tool))\]))

### cases:branch(\[never saysStops(careful tool, some program(careful tool))\], `set(c(never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, ?V2)

- cases:branch(\[never saysStops(careful tool, some program(careful tool))\], `set(c(never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, cases:open(\[never saysStops(careful tool, some program(careful tool))\]))

### cases:search(set, ?W2)

- cases:search(set, cases:open("\[\]"))

### cases:step("\[\]", set, ?X2)

- cases:step("\[\]", set, cases:open("\[\]"))

### cases:record(cases:open("\[\]"), \[never saysStops(careful tool, some program(careful tool))\], ?Y2)

- cases:record(cases:open("\[\]"), \[never saysStops(careful tool, some program(careful tool))\], cases:open(\[never saysStops(careful tool, some program(careful tool))\]))

### cases:otherwise(cases:open(\[never saysStops(careful tool, some program(careful tool))\]), never saysStops(careful tool, some program(careful tool)), `set(c(never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, ?Z2)

- cases:otherwise(cases:open(\[never saysStops(careful tool, some program(careful tool))\]), never saysStops(careful tool, some program(careful tool)), `set(c(never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, cases:open(\[never saysStops(careful tool, some program(careful tool))\]))

### cases:record(cases:open(\[never saysStops(careful tool, some program(careful tool))\]), \[never saysRunsOn(careful tool, some program(careful tool))\], ?A3)

- cases:record(cases:open(\[never saysStops(careful tool, some program(careful tool))\]), \[never saysRunsOn(careful tool, some program(careful tool))\], cases:open(\[never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]))

### cases:otherwise(cases:open(\[never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]), never saysRunsOn(careful tool, some program(careful tool)), `set(c(never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, ?B3)

- cases:otherwise(cases:open(\[never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]), never saysRunsOn(careful tool, some program(careful tool)), `set(c(never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, cases:open(\[never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]))

### cases:record(cases:open(\[never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]), \[never wrong(careful tool)\], none)

No.

### contrary(?C3, ?D3)

- contrary(some program(superbrain), superbrain)
- contrary(some program(careful tool), careful tool)

### cases:possible(saysStops(superbrain, some program(superbrain)))

Yes.

### cases:possible(saysStops(careful tool, some program(careful tool)))

Yes.

### cases:possible(saysRunsOn(superbrain, some program(superbrain)))

Yes.

### cases:possible(saysRunsOn(careful tool, some program(careful tool)))

Yes.

### cases:possible(saysStops(?E3, ?F3))

- cases:possible(saysStops(superbrain, some program(superbrain)))
- cases:possible(saysStops(careful tool, some program(careful tool)))

### cases:possible(saysRunsOn(?G3, ?H3))

- cases:possible(saysRunsOn(superbrain, some program(superbrain)))
- cases:possible(saysRunsOn(careful tool, some program(careful tool)))

### cases:possible(stops(some program(superbrain)))

Yes.

### cases:possible(stops(some program(careful tool)))

Yes.

### never saysRunsOn(?I3, ?J3)

No answers.

### never saysStops(?K3, ?L3)

No answers.

### never silent(?M3, ?N3)

- never silent(superbrain, some program(superbrain))

### stops(?O3)

No answers.

### never stops(?P3)

No answers.

### wrong(?Q3)

No answers.

### never wrong(?R3)

No answers.

### contrary(?S3, superbrain)

- contrary(some program(superbrain), superbrain)

### contrary(?S3, crystal ball)

No answers.

### question 2(?T3, ?U3)

- question 2(careful tool, \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])

### `open_case(struct('$md:wrong', V3), W3)`

- `open_case(struct('$md:wrong', 'careful tool'), [never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool']))])`

### cases:solve(\[\[never wrong(superbrain)\], \[wrong(superbrain), never saysRunsOn(superbrain, some program(superbrain)), never stops(some program(superbrain))\], \[wrong(superbrain), never saysStops(superbrain, some program(superbrain)), stops(some program(superbrain))\], \[stops(some program(superbrain)), never saysRunsOn(superbrain, some program(superbrain))\], \[never stops(some program(superbrain)), never saysStops(superbrain, some program(superbrain))\], \[saysStops(superbrain, some program(superbrain)), saysRunsOn(superbrain, some program(superbrain)), silent(superbrain, some program(superbrain))\], \[never silent(superbrain, some program(superbrain))\]\], cases:open(?X3))

No answers.

### cases:search(`set(c(never(struct('$md:wrong', 'superbrain'))), c(struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), c(never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))))`, cases:open(?Y3))

No answers.

### cases:step(\[never wrong(superbrain), never silent(superbrain, some program(superbrain))\], `set(c(never(struct('$md:wrong', 'superbrain'))), c(struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), c(never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))))`, cases:open(?Z3))

No answers.

### cases:branch(\[never wrong(superbrain), never silent(superbrain, some program(superbrain))\], `set(c(never(struct('$md:wrong', 'superbrain'))), c(struct('$md:wrong', 'superbrain'), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain']))), never(struct('$md:stops', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:wrong', 'superbrain'), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain']))), struct('$md:stops', skolem(8, 'V0', ['superbrain']))), c(struct('$md:stops', skolem(8, 'V0', ['superbrain'])), never(struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['superbrain']))), never(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])))), c(struct('$md:saysStops', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:saysRunsOn', 'superbrain', skolem(8, 'V0', ['superbrain'])), struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain']))), c(never(struct('$md:silent', 'superbrain', skolem(8, 'V0', ['superbrain'])))))`, cases:open(?A4))

No answers.

### cases:record(none, \[never wrong(superbrain), never silent(superbrain, some program(superbrain))\], cases:open(?B4))

No answers.

### cases:solve(\[\[never wrong(careful tool)\], \[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\], \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\], cases:open(?X3))

- cases:solve(\[\[never wrong(careful tool)\], \[wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never stops(some program(careful tool))\], \[wrong(careful tool), never saysStops(careful tool, some program(careful tool)), stops(some program(careful tool))\], \[stops(some program(careful tool)), never saysRunsOn(careful tool, some program(careful tool))\], \[never stops(some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]\], cases:open(\[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]))

### cases:search(`set(c(never(struct('$md:wrong', 'careful tool'))), c(struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))), c(struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, cases:open(?C4))

- cases:search(`set(c(never(struct('$md:wrong', 'careful tool'))), c(struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))), c(struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, cases:open(\[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]))

### cases:step(\[never wrong(careful tool)\], `set(c(never(struct('$md:wrong', 'careful tool'))), c(struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))), c(struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, cases:open(?D4))

- cases:step(\[never wrong(careful tool)\], `set(c(never(struct('$md:wrong', 'careful tool'))), c(struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))), c(struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, cases:open(\[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]))

### cases:branch(\[never wrong(careful tool)\], `set(c(never(struct('$md:wrong', 'careful tool'))), c(struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))), c(struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, cases:open(?E4))

- cases:branch(\[never wrong(careful tool)\], `set(c(never(struct('$md:wrong', 'careful tool'))), c(struct('$md:wrong', 'careful tool'), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:stops', skolem(8, 'V0', ['careful tool'])))), c(struct('$md:wrong', 'careful tool'), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:stops', skolem(8, 'V0', ['careful tool']))), c(struct('$md:stops', skolem(8, 'V0', ['careful tool'])), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool'])))), c(never(struct('$md:stops', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool'])))))`, cases:open(\[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]))

### cases:record(cases:open(\[never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]), \[never wrong(careful tool)\], cases:open(?F4))

- cases:record(cases:open(\[never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]), \[never wrong(careful tool)\], cases:open(\[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\]))

### cases:shown(\[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\], ?G4)

- cases:shown(\[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\], \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])

### cases:settled(never silent(careful tool, some program(careful tool)))

No.

### cases:clause(never silent(careful tool, some program(careful tool)), \[never silent(careful tool, some program(careful tool))\])

No.

### cases:completed(\[silent(careful tool, some program(careful tool))\], \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\], ?H4)

- cases:completed(\[silent(careful tool, some program(careful tool))\], \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\], \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])

### cases:shown(\[silent(careful tool, some program(careful tool)), never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\], ?I4)

- cases:shown(\[silent(careful tool, some program(careful tool)), never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\], \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])

### cases:clause(never silent(careful tool, some program(careful tool)), ?J4)

No answers.

### cases:completed("\[\]", \[silent(careful tool, some program(careful tool)), never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\], ?K4)

- cases:completed("\[\]", \[silent(careful tool, some program(careful tool)), never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool))\], \[never wrong(careful tool), never saysRunsOn(careful tool, some program(careful tool)), never saysStops(careful tool, some program(careful tool)), silent(careful tool, some program(careful tool))\])

### check 1 holds(?L4)

- check 1 holds(superbrain)

### check 1 fails(?M4)

No answers.

### check 1 holds(superbrain)

Yes.

### certain wrong(superbrain)

Yes.

### cases:possible(wrong(superbrain))

Yes.

### certain wrong(careful tool)

No.

### cases:possible(wrong(careful tool))

Yes.

### certain wrong(crystal ball)

No.

### cases:possible(wrong(crystal ball))

No.

### `open_case(struct('$md:wrong', 'careful tool'), _117)`

- `open_case(struct('$md:wrong', 'careful tool'), [never(struct('$md:wrong', 'careful tool')), never(struct('$md:saysRunsOn', 'careful tool', skolem(8, 'V0', ['careful tool']))), never(struct('$md:saysStops', 'careful tool', skolem(8, 'V0', ['careful tool']))), struct('$md:silent', 'careful tool', skolem(8, 'V0', ['careful tool']))])`
