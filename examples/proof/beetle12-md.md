# Proof in Logic Markdown

## Answers

### certain beautiful(?car)

- certain beautiful(beetle)

### open nice(?car)

- open nice(beetle): beautiful(beetle), green(beetle), pretty(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle), never nice(beetle)

## Check results

### car(?car)

- [x] car(beetle)

## Steps

### question 1(beetle)

Clause 19, line 92:

?car = beetle

- certain beautiful(beetle)

### certain beautiful(beetle)

Clause 97:

`A` = beautiful(beetle), `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\], \[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\]

- cases:possible(beautiful(beetle))
- cases:relevant(beautiful(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\], \[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\])
- cases:solve(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\], \[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], none)

### cases:possible(beautiful(beetle))

Clause 31, line 54:

?car = beetle

- cases:possible(nice11(beetle))

### cases:possible(nice11(beetle))

Clause 5, line 32:

?car = beetle

- cases:possible(nice1(beetle))

### cases:possible(nice1(beetle))

Clause 4, line 28:

?car = beetle

- cases:possible(nice(beetle))

### cases:possible(nice(beetle))

Clause 3, line 24:

?car = beetle

- cases:possible(green(beetle))

### cases:possible(green(beetle))

Clause 2, line 18:

?car = beetle

- car(beetle)

### cases:relevant(beautiful(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\], \[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\])

Clause 81:

`L` = beautiful(beetle), `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\], \[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], `M` = never beautiful(beetle), `_#0` = ?A

- `once(or(unify(struct('$md:beautiful', 'beetle'), never(never(struct('$md:beautiful', 'beetle')))), and(not_unify(struct('$md:beautiful', 'beetle'), never(A)), unify(never(struct('$md:beautiful', 'beetle')), never(struct('$md:beautiful', 'beetle'))))))`
- cases:gather(\[beautiful(beetle)\], \[never beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\], \[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\])

### cases:gather(\[beautiful(beetle)\], \[never beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\], \[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\])

Clause 82:

`Ls` = \[beautiful(beetle)\], `Seen` = \[never beautiful(beetle)\], `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\], \[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], `All` = `all(struct('$md:beautiful', 'beetle'))`, `Old` = `old(never(struct('$md:beautiful', 'beetle')))`, `C` = ?B, `_#0` = ?C, `Arity90` = ?D, `I` = ?E, `L` = ?F, `D` = ?G, `_#1` = ?H, `Arity91` = ?I, `J` = ?J, `K` = ?K, `_#2` = ?L, `Arity92` = ?M, `H` = ?N, `S` = ?O, `Cs0` = \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\]\], `All93` = `all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))])`, `Item96` = ?P, `_#3` = ?Q, `Arity98` = ?R, `I94` = ?S, `H95` = ?T, `Before97` = ?U, `New` = \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\]\], `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))])`, `_#4` = ?V, `Arity99` = ?W, `_#5` = ?X, `Arity100` = ?Y, `Next` = \[never beautiful(beetle), beautiful(beetle)\], `Met` = `met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))`, `M` = ?Z, `_#6` = ?A1, `Arity101` = ?B1, `_#7` = ?C1, `Arity102` = ?D1, `_#8` = ?E1, `_#9` = ?F1, `Arity104` = ?G1, `I103` = ?H1, `Item103` = ?I1, `Ms0` = \[blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], `All105` = `all(struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'))`, `Item108` = ?J1, `_#10` = ?K1, `Arity110` = ?L1, `I106` = ?M1, `H107` = ?N1, `Before109` = ?O1, `Ms` = \[blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\]

- `univ(all(struct('$md:beautiful', 'beetle')), ['all', struct('$md:beautiful', 'beetle')])`
- `univ(old(never(struct('$md:beautiful', 'beetle'))), ['old', never(struct('$md:beautiful', 'beetle'))])`
- `findall_sorted(B, and(functor(all(struct('$md:beautiful', 'beetle')), C, D), struct('amounts:upto', D, E), arg(E, all(struct('$md:beautiful', 'beetle')), F), struct('cases:helps', F, B), univ(G, ['c', ...B]), findall(1, and(functor(G, H, I), struct('amounts:upto', I, J), arg(J, G, K), functor(old(never(struct('$md:beautiful', 'beetle'))), L, M), struct('amounts:upto', M, N), arg(N, old(never(struct('$md:beautiful', 'beetle'))), O), identical(K, O)), [])), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))]])`
- `univ(all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))]), ['all', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))]])`
- `findall(P, and(functor(all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))]), Q, R), struct('amounts:upto', R, S), arg(S, all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))]), P), once(or(eq(S, 1), and(is(T, sub(S, 1)), arg(T, all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))]), U), not_identical(P, U))))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))]])`
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))]])`
- `findall(F, or(and(functor(old(never(struct('$md:beautiful', 'beetle'))), V, W), struct('amounts:upto', W, E), arg(E, old(never(struct('$md:beautiful', 'beetle'))), F)), and(functor(all(struct('$md:beautiful', 'beetle')), X, Y), struct('amounts:upto', Y, E), arg(E, all(struct('$md:beautiful', 'beetle')), F))), [never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')])`
- `univ(met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), ['met', never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')])`
- `findall_sorted(Z, and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))]), A1, B1), struct('amounts:upto', B1, E), arg(E, set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))]), B), univ(G, ['c', ...B]), functor(G, C1, D1), struct('amounts:upto', D1, J), arg(J, G, K), once(or(unify(K, never(Z)), and(not_unify(K, never(E1)), unify(Z, never(K))))), findall(1, and(functor(met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), F1, G1), struct('amounts:upto', G1, H1), arg(H1, met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), I1), identical(I1, Z)), [])), [struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')])`
- `univ(all(struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')])`
- `findall(J1, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')), K1, L1), struct('amounts:upto', L1, M1), arg(M1, all(struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')), J1), once(or(eq(M1, 1), and(is(N1, sub(M1, 1)), arg(N1, all(struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')), O1), not_identical(J1, O1))))), [struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')])`
- cases:further(\[blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\], \[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\])

### cases:further(\[blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\], \[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\])

Clause 84:

`L` = blue(beetle), `Ls` = \[nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], `Seen` = \[never beautiful(beetle), beautiful(beetle)\], `New` = \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\]\], `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\], \[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], `Rest` = \[\[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))])`, `More` = `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `C` = ?P1, `_#0` = ?Q1, `Arity111` = ?R1, `I` = ?S1, `_#1` = ?T1, `Arity112` = ?U1

- cases:gather(\[blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\])
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(P1, or(and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))]), P1)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), P1))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`

### cases:gather(\[blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\])

Clause 82:

`Ls` = \[blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], `Seen` = \[never beautiful(beetle), beautiful(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], `All` = `all(struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'))`, `Old` = `old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))`, `C` = ?V1, `_#0` = ?W1, `Arity90` = ?X1, `I` = ?Y1, `L` = ?Z1, `D` = ?A2, `_#1` = ?B2, `Arity91` = ?C2, `J` = ?D2, `K` = ?E2, `_#2` = ?F2, `Arity92` = ?G2, `H` = ?H2, `S` = ?I2, `Cs0` = \[\[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))])`, `Item96` = ?J2, `_#3` = ?K2, `Arity98` = ?L2, `I94` = ?M2, `H95` = ?N2, `Before97` = ?O2, `New` = \[\[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))])`, `_#4` = ?P2, `Arity99` = ?Q2, `_#5` = ?R2, `Arity100` = ?S2, `Next` = \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], `Met` = `met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'))`, `M` = ?T2, `_#6` = ?U2, `Arity101` = ?V2, `_#7` = ?W2, `Arity102` = ?X2, `_#8` = ?Y2, `_#9` = ?Z2, `Arity104` = ?A3, `I103` = ?B3, `Item103` = ?C3, `Ms0` = \[nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], `All105` = `all(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle')))`, `Item108` = ?D3, `_#10` = ?E3, `Arity110` = ?F3, `I106` = ?G3, `H107` = ?H3, `Before109` = ?I3, `Ms` = \[nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\]

- `univ(all(struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')])`
- `univ(old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), ['old', never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')])`
- `findall_sorted(V1, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')), W1, X1), struct('amounts:upto', X1, Y1), arg(Y1, all(struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')), Z1), struct('cases:helps', Z1, V1), univ(A2, ['c', ...V1]), findall(1, and(functor(A2, B2, C2), struct('amounts:upto', C2, D2), arg(D2, A2, E2), functor(old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), F2, G2), struct('amounts:upto', G2, H2), arg(H2, old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), I2), identical(E2, I2)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]])`
- `findall(J2, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), K2, L2), struct('amounts:upto', L2, M2), arg(M2, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), J2), once(or(eq(M2, 1), and(is(N2, sub(M2, 1)), arg(N2, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), O2), not_identical(J2, O2))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]])`
- `findall(Z1, or(and(functor(old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), P2, Q2), struct('amounts:upto', Q2, Y1), arg(Y1, old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), Z1)), and(functor(all(struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')), R2, S2), struct('amounts:upto', S2, Y1), arg(Y1, all(struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')), Z1))), [never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')])`
- `univ(met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')), ['met', never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')])`
- `findall_sorted(T2, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), U2, V2), struct('amounts:upto', V2, Y1), arg(Y1, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), V1), univ(A2, ['c', ...V1]), functor(A2, W2, X2), struct('amounts:upto', X2, D2), arg(D2, A2, E2), once(or(unify(E2, never(T2)), and(not_unify(E2, never(Y2)), unify(T2, never(E2))))), findall(1, and(functor(met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')), Z2, A3), struct('amounts:upto', A3, B3), arg(B3, met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')), C3), identical(C3, T2)), [])), [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))])`
- `univ(all(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), ['all', struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))])`
- `findall(D3, and(functor(all(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), E3, F3), struct('amounts:upto', F3, G3), arg(G3, all(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), D3), once(or(eq(G3, 1), and(is(H3, sub(G3, 1)), arg(H3, all(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), I3), not_identical(D3, I3))))), [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))])`
- cases:further(\[nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\])

### cases:further(\[nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\])

Clause 84:

`L` = nice1(beetle), `Ls` = \[nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], `Seen` = \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], `New` = \[\[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], `Rest` = \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))])`, `More` = `more([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `C` = ?J3, `_#0` = ?K3, `Arity111` = ?L3, `I` = ?M3, `_#1` = ?N3, `Arity112` = ?O3

- cases:gather(\[nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\])
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]])`
- `univ(more([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['more', [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(J3, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), J3)), and(functor(more([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), N3, O3), struct('amounts:upto', O3, M3), arg(M3, more([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), J3))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))], [struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`

### cases:gather(\[nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\])

Clause 82:

`Ls` = \[nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], `Seen` = \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], `Cs` = \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], `All` = `all(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle')))`, `Old` = `old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'))`, `C` = ?P3, `_#0` = ?Q3, `Arity90` = ?R3, `I` = ?S3, `L` = ?T3, `D` = ?U3, `_#1` = ?V3, `Arity91` = ?W3, `J` = ?X3, `K` = ?Y3, `_#2` = ?Z3, `Arity92` = ?A4, `H` = ?B4, `S` = ?C4, `Cs0` = \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], `All93` = `all([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `Item96` = ?D4, `_#3` = ?E4, `Arity98` = ?F4, `I94` = ?G4, `H95` = ?H4, `Before97` = ?I4, `New` = \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], `Set` = `set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `_#4` = ?J4, `Arity99` = ?K4, `_#5` = ?L4, `Arity100` = ?M4, `Next` = \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle), nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], `Met` = `met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle')))`, `M` = ?N4, `_#6` = ?O4, `Arity101` = ?P4, `_#7` = ?Q4, `Arity102` = ?R4, `_#8` = ?S4, `_#9` = ?T4, `Arity104` = ?U4, `I103` = ?V4, `Item103` = ?W4, `Ms0` = \[green(beetle), nice(beetle), pretty(beetle), never nice(beetle), never nice1(beetle), never nice2(beetle), never pretty(beetle), never pretty1(beetle), never pretty2(beetle)\], `All105` = `all(struct('$md:green', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:nice1', 'beetle')), never(struct('$md:nice2', 'beetle')), never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle')))`, `Item108` = ?X4, `_#10` = ?Y4, `Arity110` = ?Z4, `I106` = ?A5, `H107` = ?B5, `Before109` = ?C5, `Ms` = \[green(beetle), nice(beetle), pretty(beetle), never nice(beetle), never nice1(beetle), never nice2(beetle), never pretty(beetle), never pretty1(beetle), never pretty2(beetle)\]

- `univ(all(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), ['all', struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))])`
- `univ(old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')), ['old', never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')])`
- `findall_sorted(P3, and(functor(all(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), Q3, R3), struct('amounts:upto', R3, S3), arg(S3, all(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), T3), struct('cases:helps', T3, P3), univ(U3, ['c', ...P3]), findall(1, and(functor(U3, V3, W3), struct('amounts:upto', W3, X3), arg(X3, U3, Y3), functor(old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')), Z3, A4), struct('amounts:upto', A4, B4), arg(B4, old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')), C4), identical(Y3, C4)), [])), [[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `univ(all([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['all', [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(D4, and(functor(all([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), E4, F4), struct('amounts:upto', F4, G4), arg(G4, all([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), D4), once(or(eq(G4, 1), and(is(H4, sub(G4, 1)), arg(H4, all([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), I4), not_identical(D4, I4))))), [[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `univ(set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['set', [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(T3, or(and(functor(old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')), J4, K4), struct('amounts:upto', K4, S3), arg(S3, old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle')), T3)), and(functor(all(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), L4, M4), struct('amounts:upto', M4, S3), arg(S3, all(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), T3))), [never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))])`
- `univ(met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), ['met', never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))])`
- `findall_sorted(N4, and(functor(set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), O4, P4), struct('amounts:upto', P4, S3), arg(S3, set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), P3), univ(U3, ['c', ...P3]), functor(U3, Q4, R4), struct('amounts:upto', R4, X3), arg(X3, U3, Y3), once(or(unify(Y3, never(N4)), and(not_unify(Y3, never(S4)), unify(N4, never(Y3))))), findall(1, and(functor(met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), T4, U4), struct('amounts:upto', U4, V4), arg(V4, met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), W4), identical(W4, N4)), [])), [struct('$md:green', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:nice1', 'beetle')), never(struct('$md:nice2', 'beetle')), never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))])`
- `univ(all(struct('$md:green', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:nice1', 'beetle')), never(struct('$md:nice2', 'beetle')), never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), ['all', struct('$md:green', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:nice1', 'beetle')), never(struct('$md:nice2', 'beetle')), never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))])`
- `findall(X4, and(functor(all(struct('$md:green', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:nice1', 'beetle')), never(struct('$md:nice2', 'beetle')), never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), Y4, Z4), struct('amounts:upto', Z4, A5), arg(A5, all(struct('$md:green', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:nice1', 'beetle')), never(struct('$md:nice2', 'beetle')), never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), X4), once(or(eq(A5, 1), and(is(B5, sub(A5, 1)), arg(B5, all(struct('$md:green', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:nice1', 'beetle')), never(struct('$md:nice2', 'beetle')), never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), C5), not_identical(X4, C5))))), [struct('$md:green', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:nice1', 'beetle')), never(struct('$md:nice2', 'beetle')), never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))])`
- cases:further(\[green(beetle), nice(beetle), pretty(beetle), never nice(beetle), never nice1(beetle), never nice2(beetle), never pretty(beetle), never pretty1(beetle), never pretty2(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle), nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\])

### cases:further(\[green(beetle), nice(beetle), pretty(beetle), never nice(beetle), never nice1(beetle), never nice2(beetle), never pretty(beetle), never pretty1(beetle), never pretty2(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle), nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\])

Clause 84:

`L` = green(beetle), `Ls` = \[nice(beetle), pretty(beetle), never nice(beetle), never nice1(beetle), never nice2(beetle), never pretty(beetle), never pretty1(beetle), never pretty2(beetle)\], `Seen` = \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle), nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], `New` = \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], `Cs` = \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `More` = more, `C` = ?D5, `_#0` = ?E5, `Arity111` = ?F5, `I` = ?G5, `_#1` = ?H5, `Arity112` = ?I5

- cases:gather(\[green(beetle), nice(beetle), pretty(beetle), never nice(beetle), never nice1(beetle), never nice2(beetle), never pretty(beetle), never pretty1(beetle), never pretty2(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle), nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], "\[\]")
- `univ(set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['set', [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(D5, or(and(functor(set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), E5, F5), struct('amounts:upto', F5, G5), arg(G5, set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), D5)), and(functor('more', H5, I5), struct('amounts:upto', I5, G5), arg(G5, 'more', D5))), [[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`

### cases:gather(\[green(beetle), nice(beetle), pretty(beetle), never nice(beetle), never nice1(beetle), never nice2(beetle), never pretty(beetle), never pretty1(beetle), never pretty2(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle), nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], "\[\]")

Clause 82:

`Ls` = \[green(beetle), nice(beetle), pretty(beetle), never nice(beetle), never nice1(beetle), never nice2(beetle), never pretty(beetle), never pretty1(beetle), never pretty2(beetle)\], `Seen` = \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle), nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], `Cs` = "\[\]", `All` = `all(struct('$md:green', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:nice1', 'beetle')), never(struct('$md:nice2', 'beetle')), never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle')))`, `Old` = `old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle')))`, `C` = ?J5, `_#0` = ?K5, `Arity90` = ?L5, `I` = ?M5, `L` = ?N5, `D` = ?O5, `_#1` = ?P5, `Arity91` = ?Q5, `J` = ?R5, `K` = ?S5, `_#2` = ?T5, `Arity92` = ?U5, `H` = ?V5, `S` = ?W5, `Cs0` = "\[\]", `All93` = all, `Item96` = ?X5, `_#3` = ?Y5, `Arity98` = ?Z5, `I94` = ?A6, `H95` = ?B6, `Before97` = ?C6, `New` = "\[\]", `Set` = set, `_#4` = ?D6, `Arity99` = ?E6, `_#5` = ?F6, `Arity100` = ?G6, `Next` = \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle), nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle), green(beetle), nice(beetle), pretty(beetle), never nice(beetle), never nice1(beetle), never nice2(beetle), never pretty(beetle), never pretty1(beetle), never pretty2(beetle)\], `Met` = `met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle')), struct('$md:green', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:nice1', 'beetle')), never(struct('$md:nice2', 'beetle')), never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle')))`, `M` = ?H6, `_#6` = ?I6, `Arity101` = ?J6, `_#7` = ?K6, `Arity102` = ?L6, `_#8` = ?M6, `_#9` = ?N6, `Arity104` = ?O6, `I103` = ?P6, `Item103` = ?Q6, `Ms0` = "\[\]", `All105` = all, `Item108` = ?R6, `_#10` = ?S6, `Arity110` = ?T6, `I106` = ?U6, `H107` = ?V6, `Before109` = ?W6, `Ms` = "\[\]"

- `univ(all(struct('$md:green', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:nice1', 'beetle')), never(struct('$md:nice2', 'beetle')), never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), ['all', struct('$md:green', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:nice1', 'beetle')), never(struct('$md:nice2', 'beetle')), never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))])`
- `univ(old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), ['old', never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))])`
- `findall_sorted(J5, and(functor(all(struct('$md:green', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:nice1', 'beetle')), never(struct('$md:nice2', 'beetle')), never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), K5, L5), struct('amounts:upto', L5, M5), arg(M5, all(struct('$md:green', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:nice1', 'beetle')), never(struct('$md:nice2', 'beetle')), never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), N5), struct('cases:helps', N5, J5), univ(O5, ['c', ...J5]), findall(1, and(functor(O5, P5, Q5), struct('amounts:upto', Q5, R5), arg(R5, O5, S5), functor(old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), T5, U5), struct('amounts:upto', U5, V5), arg(V5, old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), W5), identical(S5, W5)), [])), [])`
- `univ('all', ['all'])`
- `findall(X5, and(functor('all', Y5, Z5), struct('amounts:upto', Z5, A6), arg(A6, 'all', X5), once(or(eq(A6, 1), and(is(B6, sub(A6, 1)), arg(B6, 'all', C6), not_identical(X5, C6))))), [])`
- `univ('set', ['set'])`
- `findall(N5, or(and(functor(old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), D6, E6), struct('amounts:upto', E6, M5), arg(M5, old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), N5)), and(functor(all(struct('$md:green', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:nice1', 'beetle')), never(struct('$md:nice2', 'beetle')), never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), F6, G6), struct('amounts:upto', G6, M5), arg(M5, all(struct('$md:green', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:nice1', 'beetle')), never(struct('$md:nice2', 'beetle')), never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), N5))), [never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle')), struct('$md:green', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:nice1', 'beetle')), never(struct('$md:nice2', 'beetle')), never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))])`
- `univ(met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle')), struct('$md:green', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:nice1', 'beetle')), never(struct('$md:nice2', 'beetle')), never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), ['met', never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle')), struct('$md:green', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:nice1', 'beetle')), never(struct('$md:nice2', 'beetle')), never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))])`
- `findall_sorted(H6, and(functor('set', I6, J6), struct('amounts:upto', J6, M5), arg(M5, 'set', J5), univ(O5, ['c', ...J5]), functor(O5, K6, L6), struct('amounts:upto', L6, R5), arg(R5, O5, S5), once(or(unify(S5, never(H6)), and(not_unify(S5, never(M6)), unify(H6, never(S5))))), findall(1, and(functor(met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle')), struct('$md:green', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:nice1', 'beetle')), never(struct('$md:nice2', 'beetle')), never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), N6, O6), struct('amounts:upto', O6, P6), arg(P6, met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice11', 'beetle')), never(struct('$md:nice12', 'beetle')), never(struct('$md:nice21', 'beetle')), never(struct('$md:nice22', 'beetle')), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle')), struct('$md:green', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:nice1', 'beetle')), never(struct('$md:nice2', 'beetle')), never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), Q6), identical(Q6, H6)), [])), [])`
- `univ('all', ['all'])`
- `findall(R6, and(functor('all', S6, T6), struct('amounts:upto', T6, U6), arg(U6, 'all', R6), once(or(eq(U6, 1), and(is(V6, sub(U6, 1)), arg(V6, 'all', W6), not_identical(R6, W6))))), [])`
- cases:further("\[\]", \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle), nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle), green(beetle), nice(beetle), pretty(beetle), never nice(beetle), never nice1(beetle), never nice2(beetle), never pretty(beetle), never pretty1(beetle), never pretty2(beetle)\], "\[\]", "\[\]")

### cases:possible(blue(beetle))

Clause 2, line 18:

?car = beetle

- car(beetle)

### cases:possible(pretty(beetle))

Clause 3, line 24:

?car = beetle

- cases:possible(green(beetle))

### cases:possible(nice2(beetle))

Clause 4, line 28:

?car = beetle

- cases:possible(nice(beetle))

### cases:possible(nice12(beetle))

Clause 5, line 32:

?car = beetle

- cases:possible(nice1(beetle))

### cases:possible(nice21(beetle))

Clause 6, line 36:

?car = beetle

- cases:possible(nice2(beetle))

### cases:possible(nice22(beetle))

Clause 6, line 36:

?car = beetle

- cases:possible(nice2(beetle))

### cases:possible(pretty1(beetle))

Clause 7, line 40:

?car = beetle

- cases:possible(pretty(beetle))

### cases:possible(pretty2(beetle))

Clause 7, line 40:

?car = beetle

- cases:possible(pretty(beetle))

### cases:possible(pretty11(beetle))

Clause 8, line 44:

?car = beetle

- cases:possible(pretty1(beetle))

### cases:possible(pretty12(beetle))

Clause 8, line 44:

?car = beetle

- cases:possible(pretty1(beetle))

### cases:possible(pretty21(beetle))

Clause 9, line 48:

?car = beetle

- cases:possible(pretty2(beetle))

### cases:possible(pretty22(beetle))

Clause 9, line 48:

?car = beetle

- cases:possible(pretty2(beetle))

### cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

Clause 2, line 18:

?car = beetle

- car(beetle)

### cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

Clause 2, line 18:

?car = beetle

- car(beetle)

### cases:clause(nice(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

Clause 3, line 24:

?car = beetle

- cases:possible(green(beetle))

### cases:clause(pretty(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

Clause 3, line 24:

?car = beetle

- cases:possible(green(beetle))

### cases:clause(never green(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

Clause 3, line 24:

?car = beetle

- cases:possible(green(beetle))

### cases:clause(nice1(beetle), \[nice1(beetle), nice2(beetle), never nice(beetle)\])

Clause 4, line 28:

?car = beetle

- cases:possible(nice(beetle))

### cases:clause(nice2(beetle), \[nice1(beetle), nice2(beetle), never nice(beetle)\])

Clause 4, line 28:

?car = beetle

- cases:possible(nice(beetle))

### cases:clause(never nice(beetle), \[nice1(beetle), nice2(beetle), never nice(beetle)\])

Clause 4, line 28:

?car = beetle

- cases:possible(nice(beetle))

### cases:clause(nice11(beetle), \[nice11(beetle), nice12(beetle), never nice1(beetle)\])

Clause 5, line 32:

?car = beetle

- cases:possible(nice1(beetle))

### cases:clause(nice12(beetle), \[nice11(beetle), nice12(beetle), never nice1(beetle)\])

Clause 5, line 32:

?car = beetle

- cases:possible(nice1(beetle))

### cases:clause(never nice1(beetle), \[nice11(beetle), nice12(beetle), never nice1(beetle)\])

Clause 5, line 32:

?car = beetle

- cases:possible(nice1(beetle))

### cases:clause(nice21(beetle), \[nice21(beetle), nice22(beetle), never nice2(beetle)\])

Clause 6, line 36:

?car = beetle

- cases:possible(nice2(beetle))

### cases:clause(nice22(beetle), \[nice21(beetle), nice22(beetle), never nice2(beetle)\])

Clause 6, line 36:

?car = beetle

- cases:possible(nice2(beetle))

### cases:clause(never nice2(beetle), \[nice21(beetle), nice22(beetle), never nice2(beetle)\])

Clause 6, line 36:

?car = beetle

- cases:possible(nice2(beetle))

### cases:clause(pretty1(beetle), \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\])

Clause 7, line 40:

?car = beetle

- cases:possible(pretty(beetle))

### cases:clause(pretty2(beetle), \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\])

Clause 7, line 40:

?car = beetle

- cases:possible(pretty(beetle))

### cases:clause(never pretty(beetle), \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\])

Clause 7, line 40:

?car = beetle

- cases:possible(pretty(beetle))

### cases:clause(pretty11(beetle), \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\])

Clause 8, line 44:

?car = beetle

- cases:possible(pretty1(beetle))

### cases:clause(pretty12(beetle), \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\])

Clause 8, line 44:

?car = beetle

- cases:possible(pretty1(beetle))

### cases:clause(never pretty1(beetle), \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\])

Clause 8, line 44:

?car = beetle

- cases:possible(pretty1(beetle))

### cases:clause(pretty21(beetle), \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\])

Clause 9, line 48:

?car = beetle

- cases:possible(pretty2(beetle))

### cases:clause(pretty22(beetle), \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\])

Clause 9, line 48:

?car = beetle

- cases:possible(pretty2(beetle))

### cases:clause(never pretty2(beetle), \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\])

Clause 9, line 48:

?car = beetle

- cases:possible(pretty2(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never nice11(beetle)\])

Clause 31, line 54:

?car = beetle

- cases:possible(nice11(beetle))

### cases:clause(never nice11(beetle), \[beautiful(beetle), never nice11(beetle)\])

Clause 31, line 54:

?car = beetle

- cases:possible(nice11(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never nice12(beetle)\])

Clause 32, line 58:

?car = beetle

- cases:possible(nice12(beetle))

### cases:clause(never nice12(beetle), \[beautiful(beetle), never nice12(beetle)\])

Clause 32, line 58:

?car = beetle

- cases:possible(nice12(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never nice21(beetle)\])

Clause 33, line 62:

?car = beetle

- cases:possible(nice21(beetle))

### cases:clause(never nice21(beetle), \[beautiful(beetle), never nice21(beetle)\])

Clause 33, line 62:

?car = beetle

- cases:possible(nice21(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never nice22(beetle)\])

Clause 34, line 66:

?car = beetle

- cases:possible(nice22(beetle))

### cases:clause(never nice22(beetle), \[beautiful(beetle), never nice22(beetle)\])

Clause 34, line 66:

?car = beetle

- cases:possible(nice22(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never pretty11(beetle)\])

Clause 35, line 70:

?car = beetle

- cases:possible(pretty11(beetle))

### cases:clause(never pretty11(beetle), \[beautiful(beetle), never pretty11(beetle)\])

Clause 35, line 70:

?car = beetle

- cases:possible(pretty11(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never pretty12(beetle)\])

Clause 36, line 74:

?car = beetle

- cases:possible(pretty12(beetle))

### cases:clause(never pretty12(beetle), \[beautiful(beetle), never pretty12(beetle)\])

Clause 36, line 74:

?car = beetle

- cases:possible(pretty12(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never pretty21(beetle)\])

Clause 37, line 78:

?car = beetle

- cases:possible(pretty21(beetle))

### cases:clause(never pretty21(beetle), \[beautiful(beetle), never pretty21(beetle)\])

Clause 37, line 78:

?car = beetle

- cases:possible(pretty21(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never pretty22(beetle)\])

Clause 38, line 82:

?car = beetle

- cases:possible(pretty22(beetle))

### cases:clause(never pretty22(beetle), \[beautiful(beetle), never pretty22(beetle)\])

Clause 38, line 82:

?car = beetle

- cases:possible(pretty22(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 39, line 86:

?car = beetle

- cases:possible(blue(beetle))

### cases:clause(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 39, line 86:

?car = beetle

- cases:possible(blue(beetle))

### question 2(beetle, \[beautiful(beetle), green(beetle), pretty(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle), never nice(beetle)\])

Clause 21, line 93:

?car = beetle, `V1` = \[beautiful(beetle), green(beetle), pretty(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle), never nice(beetle)\]

- open nice(beetle)

### open nice(beetle)

Clause 99:

`A` = nice(beetle), `Case` = \[beautiful(beetle), green(beetle), pretty(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle), never nice(beetle)\], `Cs` = \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], `Ls` = \[never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]

- cases:possible(nice(beetle))
- cases:relevant(nice(beetle), \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\])
- cases:solve(\[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], cases:open(\[never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]))
- cases:shown(\[never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\], \[beautiful(beetle), green(beetle), pretty(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle), never nice(beetle)\])

### cases:relevant(nice(beetle), \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\])

Clause 81:

`L` = nice(beetle), `Cs` = \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], `M` = never nice(beetle), `_#0` = ?X6

- `once(or(unify(struct('$md:nice', 'beetle'), never(never(struct('$md:nice', 'beetle')))), and(not_unify(struct('$md:nice', 'beetle'), never(X6)), unify(never(struct('$md:nice', 'beetle')), never(struct('$md:nice', 'beetle'))))))`
- cases:gather(\[nice(beetle)\], \[never nice(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\])

### cases:gather(\[nice(beetle)\], \[never nice(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\])

Clause 82:

`Ls` = \[nice(beetle)\], `Seen` = \[never nice(beetle)\], `Cs` = \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], `All` = `all(struct('$md:nice', 'beetle'))`, `Old` = `old(never(struct('$md:nice', 'beetle')))`, `C` = ?Y6, `_#0` = ?Z6, `Arity90` = ?A7, `I` = ?B7, `L` = ?C7, `D` = ?D7, `_#1` = ?E7, `Arity91` = ?F7, `J` = ?G7, `K` = ?H7, `_#2` = ?I7, `Arity92` = ?J7, `H` = ?K7, `S` = ?L7, `Cs0` = \[\[nice(beetle), pretty(beetle), never green(beetle)\]\], `All93` = `all([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))])`, `Item96` = ?M7, `_#3` = ?N7, `Arity98` = ?O7, `I94` = ?P7, `H95` = ?Q7, `Before97` = ?R7, `New` = \[\[nice(beetle), pretty(beetle), never green(beetle)\]\], `Set` = `set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))])`, `_#4` = ?S7, `Arity99` = ?T7, `_#5` = ?U7, `Arity100` = ?V7, `Next` = \[never nice(beetle), nice(beetle)\], `Met` = `met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'))`, `M` = ?W7, `_#6` = ?X7, `Arity101` = ?Y7, `_#7` = ?Z7, `Arity102` = ?A8, `_#8` = ?B8, `_#9` = ?C8, `Arity104` = ?D8, `I103` = ?E8, `Item103` = ?F8, `Ms0` = \[green(beetle), never pretty(beetle)\], `All105` = `all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')))`, `Item108` = ?G8, `_#10` = ?H8, `Arity110` = ?I8, `I106` = ?J8, `H107` = ?K8, `Before109` = ?L8, `Ms` = \[green(beetle), never pretty(beetle)\]

- `univ(all(struct('$md:nice', 'beetle')), ['all', struct('$md:nice', 'beetle')])`
- `univ(old(never(struct('$md:nice', 'beetle'))), ['old', never(struct('$md:nice', 'beetle'))])`
- `findall_sorted(Y6, and(functor(all(struct('$md:nice', 'beetle')), Z6, A7), struct('amounts:upto', A7, B7), arg(B7, all(struct('$md:nice', 'beetle')), C7), struct('cases:helps', C7, Y6), univ(D7, ['c', ...Y6]), findall(1, and(functor(D7, E7, F7), struct('amounts:upto', F7, G7), arg(G7, D7, H7), functor(old(never(struct('$md:nice', 'beetle'))), I7, J7), struct('amounts:upto', J7, K7), arg(K7, old(never(struct('$md:nice', 'beetle'))), L7), identical(H7, L7)), [])), [[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(all([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), ['all', [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(M7, and(functor(all([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), N7, O7), struct('amounts:upto', O7, P7), arg(P7, all([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), M7), once(or(eq(P7, 1), and(is(Q7, sub(P7, 1)), arg(Q7, all([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), R7), not_identical(M7, R7))))), [[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(C7, or(and(functor(old(never(struct('$md:nice', 'beetle'))), S7, T7), struct('amounts:upto', T7, B7), arg(B7, old(never(struct('$md:nice', 'beetle'))), C7)), and(functor(all(struct('$md:nice', 'beetle')), U7, V7), struct('amounts:upto', V7, B7), arg(B7, all(struct('$md:nice', 'beetle')), C7))), [never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')])`
- `univ(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), ['met', never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')])`
- `findall_sorted(W7, and(functor(set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), X7, Y7), struct('amounts:upto', Y7, B7), arg(B7, set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), Y6), univ(D7, ['c', ...Y6]), functor(D7, Z7, A8), struct('amounts:upto', A8, G7), arg(G7, D7, H7), once(or(unify(H7, never(W7)), and(not_unify(H7, never(B8)), unify(W7, never(H7))))), findall(1, and(functor(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), C8, D8), struct('amounts:upto', D8, E8), arg(E8, met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), F8), identical(F8, W7)), [])), [struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))])`
- `univ(all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), ['all', struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))])`
- `findall(G8, and(functor(all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), H8, I8), struct('amounts:upto', I8, J8), arg(J8, all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), G8), once(or(eq(J8, 1), and(is(K8, sub(J8, 1)), arg(K8, all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), L8), not_identical(G8, L8))))), [struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))])`
- cases:further(\[green(beetle), never pretty(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\])

### cases:further(\[green(beetle), never pretty(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\])

Clause 84:

`L` = green(beetle), `Ls` = \[never pretty(beetle)\], `Seen` = \[never nice(beetle), nice(beetle)\], `New` = \[\[nice(beetle), pretty(beetle), never green(beetle)\]\], `Cs` = \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], `Rest` = \[\[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], `Set` = `set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))])`, `More` = `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))])`, `C` = ?M8, `_#0` = ?N8, `Arity111` = ?O8, `I` = ?P8, `_#1` = ?Q8, `Arity112` = ?R8

- cases:gather(\[green(beetle), never pretty(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\])
- `univ(set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]])`
- `findall(M8, or(and(functor(set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), N8, O8), struct('amounts:upto', O8, P8), arg(P8, set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), M8)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), Q8, R8), struct('amounts:upto', R8, P8), arg(P8, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), M8))), [[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]])`

### cases:gather(\[green(beetle), never pretty(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\])

Clause 82:

`Ls` = \[green(beetle), never pretty(beetle)\], `Seen` = \[never nice(beetle), nice(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], `All` = `all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')))`, `Old` = `old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'))`, `C` = ?S8, `_#0` = ?T8, `Arity90` = ?U8, `I` = ?V8, `L` = ?W8, `D` = ?X8, `_#1` = ?Y8, `Arity91` = ?Z8, `J` = ?A9, `K` = ?B9, `_#2` = ?C9, `Arity92` = ?D9, `H` = ?E9, `S` = ?F9, `Cs0` = \[\[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `Item96` = ?G9, `_#3` = ?H9, `Arity98` = ?I9, `I94` = ?J9, `H95` = ?K9, `Before97` = ?L9, `New` = \[\[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `_#4` = ?M9, `Arity99` = ?N9, `_#5` = ?O9, `Arity100` = ?P9, `Next` = \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], `Met` = `met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')))`, `M` = ?Q9, `_#6` = ?R9, `Arity101` = ?S9, `_#7` = ?T9, `Arity102` = ?U9, `_#8` = ?V9, `_#9` = ?W9, `Arity104` = ?X9, `I103` = ?Y9, `Item103` = ?Z9, `Ms0` = \[pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], `All105` = `all(struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle')))`, `Item108` = ?A10, `_#10` = ?B10, `Arity110` = ?C10, `I106` = ?D10, `H107` = ?E10, `Before109` = ?F10, `Ms` = \[pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\]

- `univ(all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), ['all', struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))])`
- `univ(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), ['old', never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')])`
- `findall_sorted(S8, and(functor(all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), T8, U8), struct('amounts:upto', U8, V8), arg(V8, all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), W8), struct('cases:helps', W8, S8), univ(X8, ['c', ...S8]), findall(1, and(functor(X8, Y8, Z8), struct('amounts:upto', Z8, A9), arg(A9, X8, B9), functor(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), C9, D9), struct('amounts:upto', D9, E9), arg(E9, old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), F9), identical(B9, F9)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(G9, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), H9, I9), struct('amounts:upto', I9, J9), arg(J9, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), G9), once(or(eq(J9, 1), and(is(K9, sub(J9, 1)), arg(K9, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), L9), not_identical(G9, L9))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(W8, or(and(functor(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), M9, N9), struct('amounts:upto', N9, V8), arg(V8, old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), W8)), and(functor(all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), O9, P9), struct('amounts:upto', P9, V8), arg(V8, all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), W8))), [never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))])`
- `univ(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), ['met', never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))])`
- `findall_sorted(Q9, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), R9, S9), struct('amounts:upto', S9, V8), arg(V8, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), S8), univ(X8, ['c', ...S8]), functor(X8, T9, U9), struct('amounts:upto', U9, A9), arg(A9, X8, B9), once(or(unify(B9, never(Q9)), and(not_unify(B9, never(V9)), unify(Q9, never(B9))))), findall(1, and(functor(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), W9, X9), struct('amounts:upto', X9, Y9), arg(Y9, met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), Z9), identical(Z9, Q9)), [])), [struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))])`
- `univ(all(struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), ['all', struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))])`
- `findall(A10, and(functor(all(struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), B10, C10), struct('amounts:upto', C10, D10), arg(D10, all(struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), A10), once(or(eq(D10, 1), and(is(E10, sub(D10, 1)), arg(E10, all(struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), F10), not_identical(A10, F10))))), [struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))])`
- cases:further(\[pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], \[\[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\])

### cases:further(\[pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], \[\[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\])

Clause 84:

`L` = pretty(beetle), `Ls` = \[never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], `Seen` = \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], `New` = \[\[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], `Rest` = \[\[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `More` = `more([struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))])`, `C` = ?G10, `_#0` = ?H10, `Arity111` = ?I10, `I` = ?J10, `_#1` = ?K10, `Arity112` = ?L10

- cases:gather(\[pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], \[\[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\])
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `univ(more([struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), ['more', [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]])`
- `findall(G10, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), H10, I10), struct('amounts:upto', I10, J10), arg(J10, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))]), G10)), and(functor(more([struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), K10, L10), struct('amounts:upto', L10, J10), arg(J10, more([struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), G10))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]])`

### cases:gather(\[pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], \[\[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\])

Clause 82:

`Ls` = \[pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], `Seen` = \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], `Cs` = \[\[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], `All` = `all(struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle')))`, `Old` = `old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')))`, `C` = ?M10, `_#0` = ?N10, `Arity90` = ?O10, `I` = ?P10, `L` = ?Q10, `D` = ?R10, `_#1` = ?S10, `Arity91` = ?T10, `J` = ?U10, `K` = ?V10, `_#2` = ?W10, `Arity92` = ?X10, `H` = ?Y10, `S` = ?Z10, `Cs0` = \[\[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], `All93` = `all([struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))])`, `Item96` = ?A11, `_#3` = ?B11, `Arity98` = ?C11, `I94` = ?D11, `H95` = ?E11, `Before97` = ?F11, `New` = \[\[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], `Set` = `set([struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))])`, `_#4` = ?G11, `Arity99` = ?H11, `_#5` = ?I11, `Arity100` = ?J11, `Next` = \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], `Met` = `met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle')))`, `M` = ?K11, `_#6` = ?L11, `Arity101` = ?M11, `_#7` = ?N11, `Arity102` = ?O11, `_#8` = ?P11, `_#9` = ?Q11, `Arity104` = ?R11, `I103` = ?S11, `Item103` = ?T11, `Ms0` = \[pretty1(beetle), pretty2(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], `All105` = `all(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle')))`, `Item108` = ?U11, `_#10` = ?V11, `Arity110` = ?W11, `I106` = ?X11, `H107` = ?Y11, `Before109` = ?Z11, `Ms` = \[pretty1(beetle), pretty2(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\]

- `univ(all(struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), ['all', struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))])`
- `univ(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), ['old', never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))])`
- `findall_sorted(M10, and(functor(all(struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), N10, O10), struct('amounts:upto', O10, P10), arg(P10, all(struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), Q10), struct('cases:helps', Q10, M10), univ(R10, ['c', ...M10]), findall(1, and(functor(R10, S10, T10), struct('amounts:upto', T10, U10), arg(U10, R10, V10), functor(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), W10, X10), struct('amounts:upto', X10, Y10), arg(Y10, old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), Z10), identical(V10, Z10)), [])), [[struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]])`
- `univ(all([struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), ['all', [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]])`
- `findall(A11, and(functor(all([struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), B11, C11), struct('amounts:upto', C11, D11), arg(D11, all([struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), A11), once(or(eq(D11, 1), and(is(E11, sub(D11, 1)), arg(E11, all([struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), F11), not_identical(A11, F11))))), [[struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]])`
- `univ(set([struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), ['set', [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]])`
- `findall(Q10, or(and(functor(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), G11, H11), struct('amounts:upto', H11, P10), arg(P10, old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), Q10)), and(functor(all(struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), I11, J11), struct('amounts:upto', J11, P10), arg(P10, all(struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), Q10))), [never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))])`
- `univ(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), ['met', never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))])`
- `findall_sorted(K11, and(functor(set([struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), L11, M11), struct('amounts:upto', M11, P10), arg(P10, set([struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), M10), univ(R10, ['c', ...M10]), functor(R10, N11, O11), struct('amounts:upto', O11, U10), arg(U10, R10, V10), once(or(unify(V10, never(K11)), and(not_unify(V10, never(P11)), unify(K11, never(V10))))), findall(1, and(functor(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), Q11, R11), struct('amounts:upto', R11, S11), arg(S11, met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), T11), identical(T11, K11)), [])), [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))])`
- `univ(all(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), ['all', struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))])`
- `findall(U11, and(functor(all(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), V11, W11), struct('amounts:upto', W11, X11), arg(X11, all(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), U11), once(or(eq(X11, 1), and(is(Y11, sub(X11, 1)), arg(Y11, all(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), Z11), not_identical(U11, Z11))))), [struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))])`
- cases:further(\[pretty1(beetle), pretty2(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], \[\[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], \[\[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\])

### cases:further(\[pretty1(beetle), pretty2(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], \[\[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], \[\[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\])

Clause 84:

`L` = pretty1(beetle), `Ls` = \[pretty2(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], `Seen` = \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], `New` = \[\[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], `Cs` = \[\[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))])`, `More` = more, `C` = ?A12, `_#0` = ?B12, `Arity111` = ?C12, `I` = ?D12, `_#1` = ?E12, `Arity112` = ?F12

- cases:gather(\[pretty1(beetle), pretty2(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], "\[\]")
- `univ(set([struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), ['set', [struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(A12, or(and(functor(set([struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), B12, C12), struct('amounts:upto', C12, D12), arg(D12, set([struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]), A12)), and(functor('more', E12, F12), struct('amounts:upto', F12, D12), arg(D12, 'more', A12))), [[struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))], [struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))]])`

### cases:gather(\[pretty1(beetle), pretty2(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], "\[\]")

Clause 82:

`Ls` = \[pretty1(beetle), pretty2(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], `Seen` = \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], `Cs` = "\[\]", `All` = `all(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle')))`, `Old` = `old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle')))`, `C` = ?G12, `_#0` = ?H12, `Arity90` = ?I12, `I` = ?J12, `L` = ?K12, `D` = ?L12, `_#1` = ?M12, `Arity91` = ?N12, `J` = ?O12, `K` = ?P12, `_#2` = ?Q12, `Arity92` = ?R12, `H` = ?S12, `S` = ?T12, `Cs0` = "\[\]", `All93` = all, `Item96` = ?U12, `_#3` = ?V12, `Arity98` = ?W12, `I94` = ?X12, `H95` = ?Y12, `Before97` = ?Z12, `New` = "\[\]", `Set` = set, `_#4` = ?A13, `Arity99` = ?B13, `_#5` = ?C13, `Arity100` = ?D13, `Next` = \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle), pretty1(beetle), pretty2(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], `Met` = `met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle')), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle')))`, `M` = ?E13, `_#6` = ?F13, `Arity101` = ?G13, `_#7` = ?H13, `Arity102` = ?I13, `_#8` = ?J13, `_#9` = ?K13, `Arity104` = ?L13, `I103` = ?M13, `Item103` = ?N13, `Ms0` = "\[\]", `All105` = all, `Item108` = ?O13, `_#10` = ?P13, `Arity110` = ?Q13, `I106` = ?R13, `H107` = ?S13, `Before109` = ?T13, `Ms` = "\[\]"

- `univ(all(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), ['all', struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))])`
- `univ(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), ['old', never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))])`
- `findall_sorted(G12, and(functor(all(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), H12, I12), struct('amounts:upto', I12, J12), arg(J12, all(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), K12), struct('cases:helps', K12, G12), univ(L12, ['c', ...G12]), findall(1, and(functor(L12, M12, N12), struct('amounts:upto', N12, O12), arg(O12, L12, P12), functor(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), Q12, R12), struct('amounts:upto', R12, S12), arg(S12, old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), T12), identical(P12, T12)), [])), [])`
- `univ('all', ['all'])`
- `findall(U12, and(functor('all', V12, W12), struct('amounts:upto', W12, X12), arg(X12, 'all', U12), once(or(eq(X12, 1), and(is(Y12, sub(X12, 1)), arg(Y12, 'all', Z12), not_identical(U12, Z12))))), [])`
- `univ('set', ['set'])`
- `findall(K12, or(and(functor(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), A13, B13), struct('amounts:upto', B13, J12), arg(J12, old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle'))), K12)), and(functor(all(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), C13, D13), struct('amounts:upto', D13, J12), arg(J12, all(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), K12))), [never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle')), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))])`
- `univ(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle')), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), ['met', never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle')), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))])`
- `findall_sorted(E13, and(functor('set', F13, G13), struct('amounts:upto', G13, J12), arg(J12, 'set', G12), univ(L12, ['c', ...G12]), functor(L12, H13, I13), struct('amounts:upto', I13, O12), arg(O12, L12, P12), once(or(unify(P12, never(E13)), and(not_unify(P12, never(J13)), unify(E13, never(P12))))), findall(1, and(functor(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle')), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), K13, L13), struct('amounts:upto', L13, M13), arg(M13, met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:pretty1', 'beetle')), never(struct('$md:pretty2', 'beetle')), struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty11', 'beetle')), never(struct('$md:pretty12', 'beetle')), never(struct('$md:pretty21', 'beetle')), never(struct('$md:pretty22', 'beetle'))), N13), identical(N13, E13)), [])), [])`
- `univ('all', ['all'])`
- `findall(O13, and(functor('all', P13, Q13), struct('amounts:upto', Q13, R13), arg(R13, 'all', O13), once(or(eq(R13, 1), and(is(S13, sub(R13, 1)), arg(S13, 'all', T13), not_identical(O13, T13))))), [])`
- cases:further("\[\]", \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle), pretty1(beetle), pretty2(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], "\[\]", "\[\]")

### cases:shown(\[never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\], \[beautiful(beetle), green(beetle), pretty(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle), never nice(beetle)\])

Clause 101:

`Ls` = \[never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\], `Case` = \[beautiful(beetle), green(beetle), pretty(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle), never nice(beetle)\], `Old` = `old(never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle'))`, `K` = ?U13, `_#0` = ?V13, `Arity136` = ?W13, `I` = ?X13, `L` = ?Y13, `M` = ?Z13, `_#1` = ?A14, `C` = ?B14, `D` = ?C14, `_#2` = ?D14, `Arity137` = ?E14, `J` = ?F14, `_#3` = ?G14, `Arity139` = ?H14, `I138` = ?I14, `Item138` = ?J14, `_#4` = ?K14, `Arity140` = ?L14, `H` = ?M14, `N` = ?N14, `P` = ?O14, `_#5` = ?P14, `_#6` = ?Q14, `Arity142` = ?R14, `I141` = ?S14, `Item141` = ?T14, `Ks0` = \[beautiful(beetle), beautiful(beetle)\], `All143` = `all(struct('$md:beautiful', 'beetle'), struct('$md:beautiful', 'beetle'))`, `Item146` = ?U14, `_#7` = ?V14, `Arity148` = ?W14, `I144` = ?X14, `H145` = ?Y14, `Before147` = ?Z14, `Ks` = \[beautiful(beetle)\]

- `univ(old(never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle')), ['old', never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle')])`
- `findall_sorted(U13, and(functor(old(never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle')), V13, W13), struct('amounts:upto', W13, X13), arg(X13, old(never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle')), Y13), once(or(unify(Y13, never(Z13)), and(not_unify(Y13, never(A14)), unify(Z13, never(Y13))))), struct('cases:clause', Z13, B14), univ(C14, ['c', ...B14]), functor(C14, D14, E14), struct('amounts:upto', E14, F14), arg(F14, C14, U13), findall(1, and(functor(old(never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle')), G14, H14), struct('amounts:upto', H14, I14), arg(I14, old(never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle')), J14), identical(J14, U13)), []), findall(1, and(functor(C14, K14, L14), struct('amounts:upto', L14, M14), arg(M14, C14, N14), not_identical(N14, U13), once(or(unify(N14, never(O14)), and(not_unify(N14, never(P14)), unify(O14, never(N14))))), findall(1, and(functor(old(never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle')), Q14, R14), struct('amounts:upto', R14, S14), arg(S14, old(never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle')), T14), identical(T14, O14)), []), not(struct('cases:settled', O14))), [])), [struct('$md:beautiful', 'beetle'), struct('$md:beautiful', 'beetle')])`
- `univ(all(struct('$md:beautiful', 'beetle'), struct('$md:beautiful', 'beetle')), ['all', struct('$md:beautiful', 'beetle'), struct('$md:beautiful', 'beetle')])`
- `findall(U14, and(functor(all(struct('$md:beautiful', 'beetle'), struct('$md:beautiful', 'beetle')), V14, W14), struct('amounts:upto', W14, X14), arg(X14, all(struct('$md:beautiful', 'beetle'), struct('$md:beautiful', 'beetle')), U14), once(or(eq(X14, 1), and(is(Y14, sub(X14, 1)), arg(Y14, all(struct('$md:beautiful', 'beetle'), struct('$md:beautiful', 'beetle')), Z14), not_identical(U14, Z14))))), [struct('$md:beautiful', 'beetle')])`
- cases:completed(\[beautiful(beetle)\], \[never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\], \[beautiful(beetle), green(beetle), pretty(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle), never nice(beetle)\])

### cases:completed(\[beautiful(beetle)\], \[never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\], \[beautiful(beetle), green(beetle), pretty(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle), never nice(beetle)\])

Clause 103:

`K` = beautiful(beetle), `Ks` = "\[\]", `Ls` = \[never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\], `Case` = \[beautiful(beetle), green(beetle), pretty(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle), never nice(beetle)\], `New` = `struct('new', struct('$md:beautiful', 'beetle'))`, `Old` = `old(never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle'))`, `L` = ?A15, `_#0` = ?B15, `Arity150` = ?C15, `I` = ?D15, `_#1` = ?E15, `Arity151` = ?F15, `Ms` = \[beautiful(beetle), never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]

- `univ(struct('new', struct('$md:beautiful', 'beetle')), ['new', struct('$md:beautiful', 'beetle')])`
- `univ(old(never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle')), ['old', never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle')])`
- `findall(A15, or(and(functor(struct('new', struct('$md:beautiful', 'beetle')), B15, C15), struct('amounts:upto', C15, D15), arg(D15, struct('new', struct('$md:beautiful', 'beetle')), A15)), and(functor(old(never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle')), E15, F15), struct('amounts:upto', F15, D15), arg(D15, old(never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle')), A15))), [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle')])`
- cases:shown(\[beautiful(beetle), never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\], \[beautiful(beetle), green(beetle), pretty(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle), never nice(beetle)\])

### cases:shown(\[beautiful(beetle), never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\], \[beautiful(beetle), green(beetle), pretty(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle), never nice(beetle)\])

Clause 101:

`Ls` = \[beautiful(beetle), never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\], `Case` = \[beautiful(beetle), green(beetle), pretty(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle), never nice(beetle)\], `Old` = `old(struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle'))`, `K` = ?G15, `_#0` = ?H15, `Arity136` = ?I15, `I` = ?J15, `L` = ?K15, `M` = ?L15, `_#1` = ?M15, `C` = ?N15, `D` = ?O15, `_#2` = ?P15, `Arity137` = ?Q15, `J` = ?R15, `_#3` = ?S15, `Arity139` = ?T15, `I138` = ?U15, `Item138` = ?V15, `_#4` = ?W15, `Arity140` = ?X15, `H` = ?Y15, `N` = ?Z15, `P` = ?A16, `_#5` = ?B16, `_#6` = ?C16, `Arity142` = ?D16, `I141` = ?E16, `Item141` = ?F16, `Ks0` = "\[\]", `All143` = all, `Item146` = ?G16, `_#7` = ?H16, `Arity148` = ?I16, `I144` = ?J16, `H145` = ?K16, `Before147` = ?L16, `Ks` = "\[\]"

- `univ(old(struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle')), ['old', struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle')])`
- `findall_sorted(G15, and(functor(old(struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle')), H15, I15), struct('amounts:upto', I15, J15), arg(J15, old(struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle')), K15), once(or(unify(K15, never(L15)), and(not_unify(K15, never(M15)), unify(L15, never(K15))))), struct('cases:clause', L15, N15), univ(O15, ['c', ...N15]), functor(O15, P15, Q15), struct('amounts:upto', Q15, R15), arg(R15, O15, G15), findall(1, and(functor(old(struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle')), S15, T15), struct('amounts:upto', T15, U15), arg(U15, old(struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle')), V15), identical(V15, G15)), []), findall(1, and(functor(O15, W15, X15), struct('amounts:upto', X15, Y15), arg(Y15, O15, Z15), not_identical(Z15, G15), once(or(unify(Z15, never(A16)), and(not_unify(Z15, never(B16)), unify(A16, never(Z15))))), findall(1, and(functor(old(struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle')), C16, D16), struct('amounts:upto', D16, E16), arg(E16, old(struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle')), struct('$md:pretty', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle')), F16), identical(F16, A16)), []), not(struct('cases:settled', A16))), [])), [])`
- `univ('all', ['all'])`
- `findall(G16, and(functor('all', H16, I16), struct('amounts:upto', I16, J16), arg(J16, 'all', G16), once(or(eq(J16, 1), and(is(K16, sub(J16, 1)), arg(K16, 'all', L16), not_identical(G16, L16))))), [])`
- cases:completed("\[\]", \[beautiful(beetle), never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\], \[beautiful(beetle), green(beetle), pretty(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle), never nice(beetle)\])

### check 1 holds(beetle)

Clause 23, line 99:

?car = beetle

- car(beetle)
- certain beautiful(beetle)
- not certain green(beetle)
- not certain nice(beetle)

## Derived facts

### question 1(?M16)

- question 1(beetle)

### cases:possible(?M16)

- cases:possible(green(beetle))
- cases:possible(blue(beetle))
- cases:possible(nice(beetle))
- cases:possible(pretty(beetle))
- cases:possible(nice1(beetle))
- cases:possible(nice2(beetle))
- cases:possible(nice11(beetle))
- cases:possible(nice12(beetle))
- cases:possible(nice21(beetle))
- cases:possible(nice22(beetle))
- cases:possible(pretty1(beetle))
- cases:possible(pretty2(beetle))
- cases:possible(pretty11(beetle))
- cases:possible(pretty12(beetle))
- cases:possible(pretty21(beetle))
- cases:possible(pretty22(beetle))
- cases:possible(beautiful(beetle))

### cases:clause(?M16, ?N16)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(nice(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])
- cases:clause(pretty(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])
- cases:clause(never green(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])
- cases:clause(nice1(beetle), \[nice1(beetle), nice2(beetle), never nice(beetle)\])
- cases:clause(nice2(beetle), \[nice1(beetle), nice2(beetle), never nice(beetle)\])
- cases:clause(never nice(beetle), \[nice1(beetle), nice2(beetle), never nice(beetle)\])
- cases:clause(nice11(beetle), \[nice11(beetle), nice12(beetle), never nice1(beetle)\])
- cases:clause(nice12(beetle), \[nice11(beetle), nice12(beetle), never nice1(beetle)\])
- cases:clause(never nice1(beetle), \[nice11(beetle), nice12(beetle), never nice1(beetle)\])
- cases:clause(nice21(beetle), \[nice21(beetle), nice22(beetle), never nice2(beetle)\])
- cases:clause(nice22(beetle), \[nice21(beetle), nice22(beetle), never nice2(beetle)\])
- cases:clause(never nice2(beetle), \[nice21(beetle), nice22(beetle), never nice2(beetle)\])
- cases:clause(pretty1(beetle), \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\])
- cases:clause(pretty2(beetle), \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\])
- cases:clause(never pretty(beetle), \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\])
- cases:clause(pretty11(beetle), \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\])
- cases:clause(pretty12(beetle), \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\])
- cases:clause(never pretty1(beetle), \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\])
- cases:clause(pretty21(beetle), \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\])
- cases:clause(pretty22(beetle), \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\])
- cases:clause(never pretty2(beetle), \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never nice11(beetle)\])
- cases:clause(never nice11(beetle), \[beautiful(beetle), never nice11(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never nice12(beetle)\])
- cases:clause(never nice12(beetle), \[beautiful(beetle), never nice12(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never nice21(beetle)\])
- cases:clause(never nice21(beetle), \[beautiful(beetle), never nice21(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never nice22(beetle)\])
- cases:clause(never nice22(beetle), \[beautiful(beetle), never nice22(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never pretty11(beetle)\])
- cases:clause(never pretty11(beetle), \[beautiful(beetle), never pretty11(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never pretty12(beetle)\])
- cases:clause(never pretty12(beetle), \[beautiful(beetle), never pretty12(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never pretty21(beetle)\])
- cases:clause(never pretty21(beetle), \[beautiful(beetle), never pretty21(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never pretty22(beetle)\])
- cases:clause(never pretty22(beetle), \[beautiful(beetle), never pretty22(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])
- cases:clause(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])

### beautiful(?M16)

No answers.

### question 2(?M16, ?N16)

- question 2(beetle, \[beautiful(beetle), green(beetle), pretty(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle), never nice(beetle)\])

### check 1 holds(?M16)

- check 1 holds(beetle)

### check 1 fails(?M16)

No answers.

## Calls

### question 1(?A)

- question 1(beetle)

### certain beautiful(?B)

- certain beautiful(beetle)

### cases:possible(beautiful(?C))

- cases:possible(beautiful(beetle))

### cases:relevant(beautiful(beetle), ?D)

- cases:relevant(beautiful(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\], \[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\])

### cases:gather(\[beautiful(beetle)\], \[never beautiful(beetle)\], ?E)

- cases:gather(\[beautiful(beetle)\], \[never beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\], \[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\])

### amounts:upto(1, ?F)

- amounts:upto(1, 1)

### cases:helps(beautiful(beetle), ?G)

- cases:helps(beautiful(beetle), \[beautiful(beetle), never nice11(beetle)\])
- cases:helps(beautiful(beetle), \[beautiful(beetle), never nice12(beetle)\])
- cases:helps(beautiful(beetle), \[beautiful(beetle), never nice21(beetle)\])
- cases:helps(beautiful(beetle), \[beautiful(beetle), never nice22(beetle)\])
- cases:helps(beautiful(beetle), \[beautiful(beetle), never pretty11(beetle)\])
- cases:helps(beautiful(beetle), \[beautiful(beetle), never pretty12(beetle)\])
- cases:helps(beautiful(beetle), \[beautiful(beetle), never pretty21(beetle)\])
- cases:helps(beautiful(beetle), \[beautiful(beetle), never pretty22(beetle)\])
- cases:helps(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

### cases:settled(beautiful(beetle))

No.

### cases:clause(beautiful(beetle), \[beautiful(beetle)\])

No.

### cases:clause(beautiful(beetle), ?H)

- cases:clause(beautiful(beetle), \[beautiful(beetle), never nice11(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never nice12(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never nice21(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never nice22(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never pretty11(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never pretty12(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never pretty21(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never pretty22(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

### amounts:upto(2, ?I)

- amounts:upto(2, 1)
- amounts:upto(2, 2)

### cases:settled(never nice11(beetle))

No.

### cases:clause(never nice11(beetle), \[never nice11(beetle)\])

No.

### cases:clause(nice11(beetle), ?_9)

- cases:clause(nice11(beetle), \[nice11(beetle), nice12(beetle), never nice1(beetle)\])

### cases:settled(never nice12(beetle))

No.

### cases:clause(never nice12(beetle), \[never nice12(beetle)\])

No.

### cases:clause(nice12(beetle), ?_9)

- cases:clause(nice12(beetle), \[nice11(beetle), nice12(beetle), never nice1(beetle)\])

### cases:settled(never nice21(beetle))

No.

### cases:clause(never nice21(beetle), \[never nice21(beetle)\])

No.

### cases:clause(nice21(beetle), ?_9)

- cases:clause(nice21(beetle), \[nice21(beetle), nice22(beetle), never nice2(beetle)\])

### cases:settled(never nice22(beetle))

No.

### cases:clause(never nice22(beetle), \[never nice22(beetle)\])

No.

### cases:clause(nice22(beetle), ?_9)

- cases:clause(nice22(beetle), \[nice21(beetle), nice22(beetle), never nice2(beetle)\])

### cases:settled(never pretty11(beetle))

No.

### cases:clause(never pretty11(beetle), \[never pretty11(beetle)\])

No.

### cases:clause(pretty11(beetle), ?_9)

- cases:clause(pretty11(beetle), \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\])

### cases:settled(never pretty12(beetle))

No.

### cases:clause(never pretty12(beetle), \[never pretty12(beetle)\])

No.

### cases:clause(pretty12(beetle), ?_9)

- cases:clause(pretty12(beetle), \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\])

### cases:settled(never pretty21(beetle))

No.

### cases:clause(never pretty21(beetle), \[never pretty21(beetle)\])

No.

### cases:clause(pretty21(beetle), ?_9)

- cases:clause(pretty21(beetle), \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\])

### cases:settled(never pretty22(beetle))

No.

### cases:clause(never pretty22(beetle), \[never pretty22(beetle)\])

No.

### cases:clause(pretty22(beetle), ?_9)

- cases:clause(pretty22(beetle), \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\])

### cases:settled(never blue(beetle))

No.

### cases:clause(never blue(beetle), \[never blue(beetle)\])

No.

### cases:clause(blue(beetle), ?_9)

- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

### amounts:upto(9, ?K)

- amounts:upto(9, 1)
- amounts:upto(9, 2)
- amounts:upto(9, 3)
- amounts:upto(9, 4)
- amounts:upto(9, 5)
- amounts:upto(9, 6)
- amounts:upto(9, 7)
- amounts:upto(9, 8)
- amounts:upto(9, 9)

### amounts:upto(8, ?L)

- amounts:upto(8, 1)
- amounts:upto(8, 2)
- amounts:upto(8, 3)
- amounts:upto(8, 4)
- amounts:upto(8, 5)
- amounts:upto(8, 6)
- amounts:upto(8, 7)
- amounts:upto(8, 8)

### amounts:upto(7, ?M)

- amounts:upto(7, 1)
- amounts:upto(7, 2)
- amounts:upto(7, 3)
- amounts:upto(7, 4)
- amounts:upto(7, 5)
- amounts:upto(7, 6)
- amounts:upto(7, 7)

### amounts:upto(6, ?N)

- amounts:upto(6, 1)
- amounts:upto(6, 2)
- amounts:upto(6, 3)
- amounts:upto(6, 4)
- amounts:upto(6, 5)
- amounts:upto(6, 6)

### amounts:upto(5, ?O)

- amounts:upto(5, 1)
- amounts:upto(5, 2)
- amounts:upto(5, 3)
- amounts:upto(5, 4)
- amounts:upto(5, 5)

### amounts:upto(4, ?P)

- amounts:upto(4, 1)
- amounts:upto(4, 2)
- amounts:upto(4, 3)
- amounts:upto(4, 4)

### amounts:upto(3, ?Q)

- amounts:upto(3, 1)
- amounts:upto(3, 2)
- amounts:upto(3, 3)

### cases:further(\[blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\]\], ?R)

- cases:further(\[blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\], \[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\])

### cases:gather(\[blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], ?S)

- cases:gather(\[blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\])

### cases:helps(blue(beetle), ?T)

- cases:helps(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(blue(beetle))

No.

### cases:clause(blue(beetle), \[blue(beetle)\])

No.

### cases:clause(blue(beetle), ?U)

- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(green(beetle))

No.

### cases:clause(green(beetle), \[green(beetle)\])

No.

### cases:clause(never green(beetle), ?_21)

- cases:clause(never green(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

### cases:helps(nice11(beetle), ?T)

- cases:helps(nice11(beetle), \[nice11(beetle), nice12(beetle), never nice1(beetle)\])

### cases:settled(nice11(beetle))

No.

### cases:clause(nice11(beetle), \[nice11(beetle)\])

No.

### cases:clause(nice11(beetle), ?W)

- cases:clause(nice11(beetle), \[nice11(beetle), nice12(beetle), never nice1(beetle)\])

### cases:settled(nice12(beetle))

No.

### cases:clause(nice12(beetle), \[nice12(beetle)\])

No.

### cases:clause(never nice12(beetle), ?_23)

- cases:clause(never nice12(beetle), \[beautiful(beetle), never nice12(beetle)\])

### cases:settled(never nice1(beetle))

No.

### cases:clause(never nice1(beetle), \[never nice1(beetle)\])

No.

### cases:clause(nice1(beetle), ?_23)

- cases:clause(nice1(beetle), \[nice1(beetle), nice2(beetle), never nice(beetle)\])

### cases:helps(nice12(beetle), ?T)

- cases:helps(nice12(beetle), \[nice11(beetle), nice12(beetle), never nice1(beetle)\])

### cases:clause(nice12(beetle), ?Y)

- cases:clause(nice12(beetle), \[nice11(beetle), nice12(beetle), never nice1(beetle)\])

### cases:clause(never nice11(beetle), ?_25)

- cases:clause(never nice11(beetle), \[beautiful(beetle), never nice11(beetle)\])

### cases:helps(nice21(beetle), ?T)

- cases:helps(nice21(beetle), \[nice21(beetle), nice22(beetle), never nice2(beetle)\])

### cases:settled(nice21(beetle))

No.

### cases:clause(nice21(beetle), \[nice21(beetle)\])

No.

### cases:clause(nice21(beetle), ?A1)

- cases:clause(nice21(beetle), \[nice21(beetle), nice22(beetle), never nice2(beetle)\])

### cases:settled(nice22(beetle))

No.

### cases:clause(nice22(beetle), \[nice22(beetle)\])

No.

### cases:clause(never nice22(beetle), ?_27)

- cases:clause(never nice22(beetle), \[beautiful(beetle), never nice22(beetle)\])

### cases:settled(never nice2(beetle))

No.

### cases:clause(never nice2(beetle), \[never nice2(beetle)\])

No.

### cases:clause(nice2(beetle), ?_27)

- cases:clause(nice2(beetle), \[nice1(beetle), nice2(beetle), never nice(beetle)\])

### cases:helps(nice22(beetle), ?T)

- cases:helps(nice22(beetle), \[nice21(beetle), nice22(beetle), never nice2(beetle)\])

### cases:clause(nice22(beetle), ?C1)

- cases:clause(nice22(beetle), \[nice21(beetle), nice22(beetle), never nice2(beetle)\])

### cases:clause(never nice21(beetle), ?_29)

- cases:clause(never nice21(beetle), \[beautiful(beetle), never nice21(beetle)\])

### cases:helps(pretty11(beetle), ?T)

- cases:helps(pretty11(beetle), \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\])

### cases:settled(pretty11(beetle))

No.

### cases:clause(pretty11(beetle), \[pretty11(beetle)\])

No.

### cases:clause(pretty11(beetle), ?E1)

- cases:clause(pretty11(beetle), \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\])

### cases:settled(pretty12(beetle))

No.

### cases:clause(pretty12(beetle), \[pretty12(beetle)\])

No.

### cases:clause(never pretty12(beetle), ?_31)

- cases:clause(never pretty12(beetle), \[beautiful(beetle), never pretty12(beetle)\])

### cases:settled(never pretty1(beetle))

No.

### cases:clause(never pretty1(beetle), \[never pretty1(beetle)\])

No.

### cases:clause(pretty1(beetle), ?_31)

- cases:clause(pretty1(beetle), \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\])

### cases:helps(pretty12(beetle), ?T)

- cases:helps(pretty12(beetle), \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\])

### cases:clause(pretty12(beetle), ?G1)

- cases:clause(pretty12(beetle), \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\])

### cases:clause(never pretty11(beetle), ?_33)

- cases:clause(never pretty11(beetle), \[beautiful(beetle), never pretty11(beetle)\])

### cases:helps(pretty21(beetle), ?T)

- cases:helps(pretty21(beetle), \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\])

### cases:settled(pretty21(beetle))

No.

### cases:clause(pretty21(beetle), \[pretty21(beetle)\])

No.

### cases:clause(pretty21(beetle), ?I1)

- cases:clause(pretty21(beetle), \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\])

### cases:settled(pretty22(beetle))

No.

### cases:clause(pretty22(beetle), \[pretty22(beetle)\])

No.

### cases:clause(never pretty22(beetle), ?_35)

- cases:clause(never pretty22(beetle), \[beautiful(beetle), never pretty22(beetle)\])

### cases:settled(never pretty2(beetle))

No.

### cases:clause(never pretty2(beetle), \[never pretty2(beetle)\])

No.

### cases:clause(pretty2(beetle), ?_35)

- cases:clause(pretty2(beetle), \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\])

### cases:helps(pretty22(beetle), ?T)

- cases:helps(pretty22(beetle), \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\])

### cases:clause(pretty22(beetle), ?K1)

- cases:clause(pretty22(beetle), \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\])

### cases:clause(never pretty21(beetle), ?_37)

- cases:clause(never pretty21(beetle), \[beautiful(beetle), never pretty21(beetle)\])

### amounts:upto(11, ?M1)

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

### amounts:upto(10, ?N1)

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

### amounts:upto(14, ?O1)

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

### amounts:upto(13, ?P1)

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

### amounts:upto(12, ?Q1)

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

### cases:further(\[nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], ?R1)

- cases:further(\[nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\])

### cases:gather(\[nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], ?S1)

- cases:gather(\[nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\])

### cases:helps(nice1(beetle), ?T1)

- cases:helps(nice1(beetle), \[nice1(beetle), nice2(beetle), never nice(beetle)\])

### cases:settled(nice1(beetle))

No.

### cases:clause(nice1(beetle), \[nice1(beetle)\])

No.

### cases:clause(nice1(beetle), ?U1)

- cases:clause(nice1(beetle), \[nice1(beetle), nice2(beetle), never nice(beetle)\])

### cases:settled(nice2(beetle))

No.

### cases:clause(nice2(beetle), \[nice2(beetle)\])

No.

### cases:clause(never nice2(beetle), ?_47)

- cases:clause(never nice2(beetle), \[nice21(beetle), nice22(beetle), never nice2(beetle)\])

### cases:settled(never nice(beetle))

No.

### cases:clause(never nice(beetle), \[never nice(beetle)\])

No.

### cases:clause(nice(beetle), ?_47)

- cases:clause(nice(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

### cases:helps(nice2(beetle), ?T1)

- cases:helps(nice2(beetle), \[nice1(beetle), nice2(beetle), never nice(beetle)\])

### cases:clause(nice2(beetle), ?W1)

- cases:clause(nice2(beetle), \[nice1(beetle), nice2(beetle), never nice(beetle)\])

### cases:clause(never nice1(beetle), ?_49)

- cases:clause(never nice1(beetle), \[nice11(beetle), nice12(beetle), never nice1(beetle)\])

### cases:helps(pretty1(beetle), ?T1)

- cases:helps(pretty1(beetle), \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\])

### cases:settled(pretty1(beetle))

No.

### cases:clause(pretty1(beetle), \[pretty1(beetle)\])

No.

### cases:clause(pretty1(beetle), ?Y1)

- cases:clause(pretty1(beetle), \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\])

### cases:settled(pretty2(beetle))

No.

### cases:clause(pretty2(beetle), \[pretty2(beetle)\])

No.

### cases:clause(never pretty2(beetle), ?_51)

- cases:clause(never pretty2(beetle), \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\])

### cases:settled(never pretty(beetle))

No.

### cases:clause(never pretty(beetle), \[never pretty(beetle)\])

No.

### cases:clause(pretty(beetle), ?_51)

- cases:clause(pretty(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

### cases:helps(pretty2(beetle), ?T1)

- cases:helps(pretty2(beetle), \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\])

### cases:clause(pretty2(beetle), ?A2)

- cases:clause(pretty2(beetle), \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\])

### cases:clause(never pretty1(beetle), ?_53)

- cases:clause(never pretty1(beetle), \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\])

### cases:helps(never blue(beetle), ?T1)

No answers.

### cases:clause(never blue(beetle), ?C2)

- cases:clause(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])

### cases:clause(never beautiful(beetle), ?_55)

No answers.

### cases:helps(never green(beetle), ?T1)

- cases:helps(never green(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

### cases:settled(never green(beetle))

No.

### cases:clause(never green(beetle), \[never green(beetle)\])

No.

### cases:clause(never green(beetle), ?E2)

- cases:clause(never green(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

### cases:settled(nice(beetle))

No.

### cases:clause(nice(beetle), \[nice(beetle)\])

No.

### cases:clause(never nice(beetle), ?_57)

- cases:clause(never nice(beetle), \[nice1(beetle), nice2(beetle), never nice(beetle)\])

### cases:settled(pretty(beetle))

No.

### cases:clause(pretty(beetle), \[pretty(beetle)\])

No.

### cases:clause(never pretty(beetle), ?_57)

- cases:clause(never pretty(beetle), \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\])

### cases:helps(never nice11(beetle), ?T1)

No answers.

### cases:clause(never nice11(beetle), ?G2)

- cases:clause(never nice11(beetle), \[beautiful(beetle), never nice11(beetle)\])

### cases:helps(never nice12(beetle), ?T1)

No answers.

### cases:clause(never nice12(beetle), ?H2)

- cases:clause(never nice12(beetle), \[beautiful(beetle), never nice12(beetle)\])

### cases:helps(never nice21(beetle), ?T1)

No answers.

### cases:clause(never nice21(beetle), ?I2)

- cases:clause(never nice21(beetle), \[beautiful(beetle), never nice21(beetle)\])

### cases:helps(never nice22(beetle), ?T1)

No answers.

### cases:clause(never nice22(beetle), ?J2)

- cases:clause(never nice22(beetle), \[beautiful(beetle), never nice22(beetle)\])

### cases:helps(never pretty11(beetle), ?T1)

No answers.

### cases:clause(never pretty11(beetle), ?K2)

- cases:clause(never pretty11(beetle), \[beautiful(beetle), never pretty11(beetle)\])

### cases:helps(never pretty12(beetle), ?T1)

No answers.

### cases:clause(never pretty12(beetle), ?L2)

- cases:clause(never pretty12(beetle), \[beautiful(beetle), never pretty12(beetle)\])

### cases:helps(never pretty21(beetle), ?T1)

No answers.

### cases:clause(never pretty21(beetle), ?M2)

- cases:clause(never pretty21(beetle), \[beautiful(beetle), never pretty21(beetle)\])

### cases:helps(never pretty22(beetle), ?T1)

No answers.

### cases:clause(never pretty22(beetle), ?N2)

- cases:clause(never pretty22(beetle), \[beautiful(beetle), never pretty22(beetle)\])

### amounts:upto(25, ?O2)

- amounts:upto(25, 1)
- amounts:upto(25, 2)
- amounts:upto(25, 3)
- amounts:upto(25, 4)
- amounts:upto(25, 5)
- amounts:upto(25, 6)
- amounts:upto(25, 7)
- amounts:upto(25, 8)
- amounts:upto(25, 9)
- amounts:upto(25, 10)
- amounts:upto(25, 11)
- amounts:upto(25, 12)
- amounts:upto(25, 13)
- amounts:upto(25, 14)
- amounts:upto(25, 15)
- amounts:upto(25, 16)
- amounts:upto(25, 17)
- amounts:upto(25, 18)
- amounts:upto(25, 19)
- amounts:upto(25, 20)
- amounts:upto(25, 21)
- amounts:upto(25, 22)
- amounts:upto(25, 23)
- amounts:upto(25, 24)
- amounts:upto(25, 25)

### amounts:upto(24, ?P2)

- amounts:upto(24, 1)
- amounts:upto(24, 2)
- amounts:upto(24, 3)
- amounts:upto(24, 4)
- amounts:upto(24, 5)
- amounts:upto(24, 6)
- amounts:upto(24, 7)
- amounts:upto(24, 8)
- amounts:upto(24, 9)
- amounts:upto(24, 10)
- amounts:upto(24, 11)
- amounts:upto(24, 12)
- amounts:upto(24, 13)
- amounts:upto(24, 14)
- amounts:upto(24, 15)
- amounts:upto(24, 16)
- amounts:upto(24, 17)
- amounts:upto(24, 18)
- amounts:upto(24, 19)
- amounts:upto(24, 20)
- amounts:upto(24, 21)
- amounts:upto(24, 22)
- amounts:upto(24, 23)
- amounts:upto(24, 24)

### amounts:upto(23, ?Q2)

- amounts:upto(23, 1)
- amounts:upto(23, 2)
- amounts:upto(23, 3)
- amounts:upto(23, 4)
- amounts:upto(23, 5)
- amounts:upto(23, 6)
- amounts:upto(23, 7)
- amounts:upto(23, 8)
- amounts:upto(23, 9)
- amounts:upto(23, 10)
- amounts:upto(23, 11)
- amounts:upto(23, 12)
- amounts:upto(23, 13)
- amounts:upto(23, 14)
- amounts:upto(23, 15)
- amounts:upto(23, 16)
- amounts:upto(23, 17)
- amounts:upto(23, 18)
- amounts:upto(23, 19)
- amounts:upto(23, 20)
- amounts:upto(23, 21)
- amounts:upto(23, 22)
- amounts:upto(23, 23)

### amounts:upto(22, ?R2)

- amounts:upto(22, 1)
- amounts:upto(22, 2)
- amounts:upto(22, 3)
- amounts:upto(22, 4)
- amounts:upto(22, 5)
- amounts:upto(22, 6)
- amounts:upto(22, 7)
- amounts:upto(22, 8)
- amounts:upto(22, 9)
- amounts:upto(22, 10)
- amounts:upto(22, 11)
- amounts:upto(22, 12)
- amounts:upto(22, 13)
- amounts:upto(22, 14)
- amounts:upto(22, 15)
- amounts:upto(22, 16)
- amounts:upto(22, 17)
- amounts:upto(22, 18)
- amounts:upto(22, 19)
- amounts:upto(22, 20)
- amounts:upto(22, 21)
- amounts:upto(22, 22)

### amounts:upto(21, ?S2)

- amounts:upto(21, 1)
- amounts:upto(21, 2)
- amounts:upto(21, 3)
- amounts:upto(21, 4)
- amounts:upto(21, 5)
- amounts:upto(21, 6)
- amounts:upto(21, 7)
- amounts:upto(21, 8)
- amounts:upto(21, 9)
- amounts:upto(21, 10)
- amounts:upto(21, 11)
- amounts:upto(21, 12)
- amounts:upto(21, 13)
- amounts:upto(21, 14)
- amounts:upto(21, 15)
- amounts:upto(21, 16)
- amounts:upto(21, 17)
- amounts:upto(21, 18)
- amounts:upto(21, 19)
- amounts:upto(21, 20)
- amounts:upto(21, 21)

### amounts:upto(20, ?T2)

- amounts:upto(20, 1)
- amounts:upto(20, 2)
- amounts:upto(20, 3)
- amounts:upto(20, 4)
- amounts:upto(20, 5)
- amounts:upto(20, 6)
- amounts:upto(20, 7)
- amounts:upto(20, 8)
- amounts:upto(20, 9)
- amounts:upto(20, 10)
- amounts:upto(20, 11)
- amounts:upto(20, 12)
- amounts:upto(20, 13)
- amounts:upto(20, 14)
- amounts:upto(20, 15)
- amounts:upto(20, 16)
- amounts:upto(20, 17)
- amounts:upto(20, 18)
- amounts:upto(20, 19)
- amounts:upto(20, 20)

### amounts:upto(19, ?U2)

- amounts:upto(19, 1)
- amounts:upto(19, 2)
- amounts:upto(19, 3)
- amounts:upto(19, 4)
- amounts:upto(19, 5)
- amounts:upto(19, 6)
- amounts:upto(19, 7)
- amounts:upto(19, 8)
- amounts:upto(19, 9)
- amounts:upto(19, 10)
- amounts:upto(19, 11)
- amounts:upto(19, 12)
- amounts:upto(19, 13)
- amounts:upto(19, 14)
- amounts:upto(19, 15)
- amounts:upto(19, 16)
- amounts:upto(19, 17)
- amounts:upto(19, 18)
- amounts:upto(19, 19)

### amounts:upto(18, ?V2)

- amounts:upto(18, 1)
- amounts:upto(18, 2)
- amounts:upto(18, 3)
- amounts:upto(18, 4)
- amounts:upto(18, 5)
- amounts:upto(18, 6)
- amounts:upto(18, 7)
- amounts:upto(18, 8)
- amounts:upto(18, 9)
- amounts:upto(18, 10)
- amounts:upto(18, 11)
- amounts:upto(18, 12)
- amounts:upto(18, 13)
- amounts:upto(18, 14)
- amounts:upto(18, 15)
- amounts:upto(18, 16)
- amounts:upto(18, 17)
- amounts:upto(18, 18)

### amounts:upto(17, ?W2)

- amounts:upto(17, 1)
- amounts:upto(17, 2)
- amounts:upto(17, 3)
- amounts:upto(17, 4)
- amounts:upto(17, 5)
- amounts:upto(17, 6)
- amounts:upto(17, 7)
- amounts:upto(17, 8)
- amounts:upto(17, 9)
- amounts:upto(17, 10)
- amounts:upto(17, 11)
- amounts:upto(17, 12)
- amounts:upto(17, 13)
- amounts:upto(17, 14)
- amounts:upto(17, 15)
- amounts:upto(17, 16)
- amounts:upto(17, 17)

### amounts:upto(16, ?X2)

- amounts:upto(16, 1)
- amounts:upto(16, 2)
- amounts:upto(16, 3)
- amounts:upto(16, 4)
- amounts:upto(16, 5)
- amounts:upto(16, 6)
- amounts:upto(16, 7)
- amounts:upto(16, 8)
- amounts:upto(16, 9)
- amounts:upto(16, 10)
- amounts:upto(16, 11)
- amounts:upto(16, 12)
- amounts:upto(16, 13)
- amounts:upto(16, 14)
- amounts:upto(16, 15)
- amounts:upto(16, 16)

### amounts:upto(15, ?Y2)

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

### cases:further(\[green(beetle), nice(beetle), pretty(beetle), never nice(beetle), never nice1(beetle), never nice2(beetle), never pretty(beetle), never pretty1(beetle), never pretty2(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle), nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], ?Z2)

- cases:further(\[green(beetle), nice(beetle), pretty(beetle), never nice(beetle), never nice1(beetle), never nice2(beetle), never pretty(beetle), never pretty1(beetle), never pretty2(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle), nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\])

### cases:gather(\[green(beetle), nice(beetle), pretty(beetle), never nice(beetle), never nice1(beetle), never nice2(beetle), never pretty(beetle), never pretty1(beetle), never pretty2(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle), nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], ?A3)

- cases:gather(\[green(beetle), nice(beetle), pretty(beetle), never nice(beetle), never nice1(beetle), never nice2(beetle), never pretty(beetle), never pretty1(beetle), never pretty2(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle), nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], "\[\]")

### cases:helps(green(beetle), ?B3)

- cases:helps(green(beetle), \[green(beetle), blue(beetle)\])

### cases:clause(green(beetle), ?C3)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

### cases:clause(never blue(beetle), ?_81)

- cases:clause(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])

### cases:helps(nice(beetle), ?B3)

- cases:helps(nice(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

### cases:clause(nice(beetle), ?E3)

- cases:clause(nice(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

### cases:clause(green(beetle), ?_83)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

### cases:helps(pretty(beetle), ?B3)

- cases:helps(pretty(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

### cases:clause(pretty(beetle), ?G3)

- cases:clause(pretty(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

### cases:helps(never nice(beetle), ?B3)

- cases:helps(never nice(beetle), \[nice1(beetle), nice2(beetle), never nice(beetle)\])

### cases:clause(never nice(beetle), ?H3)

- cases:clause(never nice(beetle), \[nice1(beetle), nice2(beetle), never nice(beetle)\])

### cases:helps(never nice1(beetle), ?B3)

- cases:helps(never nice1(beetle), \[nice11(beetle), nice12(beetle), never nice1(beetle)\])

### cases:clause(never nice1(beetle), ?I3)

- cases:clause(never nice1(beetle), \[nice11(beetle), nice12(beetle), never nice1(beetle)\])

### cases:helps(never nice2(beetle), ?B3)

- cases:helps(never nice2(beetle), \[nice21(beetle), nice22(beetle), never nice2(beetle)\])

### cases:clause(never nice2(beetle), ?J3)

- cases:clause(never nice2(beetle), \[nice21(beetle), nice22(beetle), never nice2(beetle)\])

### cases:helps(never pretty(beetle), ?B3)

- cases:helps(never pretty(beetle), \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\])

### cases:clause(never pretty(beetle), ?K3)

- cases:clause(never pretty(beetle), \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\])

### cases:helps(never pretty1(beetle), ?B3)

- cases:helps(never pretty1(beetle), \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\])

### cases:clause(never pretty1(beetle), ?L3)

- cases:clause(never pretty1(beetle), \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\])

### cases:helps(never pretty2(beetle), ?B3)

- cases:helps(never pretty2(beetle), \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\])

### cases:clause(never pretty2(beetle), ?M3)

- cases:clause(never pretty2(beetle), \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\])

### amounts:upto(0, ?N3)

No answers.

### cases:further("\[\]", \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle), nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle), green(beetle), nice(beetle), pretty(beetle), never nice(beetle), never nice1(beetle), never nice2(beetle), never pretty(beetle), never pretty1(beetle), never pretty2(beetle)\], "\[\]", ?O3)

- cases:further("\[\]", \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice11(beetle), nice12(beetle), nice21(beetle), nice22(beetle), pretty11(beetle), pretty12(beetle), pretty21(beetle), pretty22(beetle), nice1(beetle), nice2(beetle), pretty1(beetle), pretty2(beetle), never blue(beetle), never green(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle), green(beetle), nice(beetle), pretty(beetle), never nice(beetle), never nice1(beetle), never nice2(beetle), never pretty(beetle), never pretty1(beetle), never pretty2(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice11(beetle)\], \[beautiful(beetle), never nice12(beetle)\], \[beautiful(beetle), never nice21(beetle)\], \[beautiful(beetle), never nice22(beetle)\], \[beautiful(beetle), never pretty11(beetle)\], \[beautiful(beetle), never pretty12(beetle)\], \[beautiful(beetle), never pretty21(beetle)\], \[beautiful(beetle), never pretty22(beetle)\], \[green(beetle), blue(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))))`, none)

Yes.

### cases:step(\[never beautiful(beetle)\], `set(c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))))`, none)

Yes.

### cases:clash(\[never beautiful(beetle)\])

No.

### cases:branch(\[never beautiful(beetle)\], `set(c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:nice11', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:nice12', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:nice21', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:nice22', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty11', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty12', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty21', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty22', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))))`, none)

Yes.

### cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:nice11', 'beetle'))), c(never(struct('$md:nice12', 'beetle'))), c(never(struct('$md:nice21', 'beetle'))), c(never(struct('$md:nice22', 'beetle'))), c(never(struct('$md:pretty11', 'beetle'))), c(never(struct('$md:pretty12', 'beetle'))), c(never(struct('$md:pretty21', 'beetle'))), c(never(struct('$md:pretty22', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))))`, ?P3)

- cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:nice11', 'beetle'))), c(never(struct('$md:nice12', 'beetle'))), c(never(struct('$md:nice21', 'beetle'))), c(never(struct('$md:nice22', 'beetle'))), c(never(struct('$md:pretty11', 'beetle'))), c(never(struct('$md:pretty12', 'beetle'))), c(never(struct('$md:pretty21', 'beetle'))), c(never(struct('$md:pretty22', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))))`, none)

### cases:step(\[never blue(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:nice11', 'beetle'))), c(never(struct('$md:nice12', 'beetle'))), c(never(struct('$md:nice21', 'beetle'))), c(never(struct('$md:nice22', 'beetle'))), c(never(struct('$md:pretty11', 'beetle'))), c(never(struct('$md:pretty12', 'beetle'))), c(never(struct('$md:pretty21', 'beetle'))), c(never(struct('$md:pretty22', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))))`, ?Q3)

- cases:step(\[never blue(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:nice11', 'beetle'))), c(never(struct('$md:nice12', 'beetle'))), c(never(struct('$md:nice21', 'beetle'))), c(never(struct('$md:nice22', 'beetle'))), c(never(struct('$md:pretty11', 'beetle'))), c(never(struct('$md:pretty12', 'beetle'))), c(never(struct('$md:pretty21', 'beetle'))), c(never(struct('$md:pretty22', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))))`, none)

### cases:clash(\[never blue(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\])

No.

### cases:branch(\[never blue(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:nice11', 'beetle'))), c(never(struct('$md:nice12', 'beetle'))), c(never(struct('$md:nice21', 'beetle'))), c(never(struct('$md:nice22', 'beetle'))), c(never(struct('$md:pretty11', 'beetle'))), c(never(struct('$md:pretty12', 'beetle'))), c(never(struct('$md:pretty21', 'beetle'))), c(never(struct('$md:pretty22', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))))`, ?R3)

- cases:branch(\[never blue(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:nice11', 'beetle'))), c(never(struct('$md:nice12', 'beetle'))), c(never(struct('$md:nice21', 'beetle'))), c(never(struct('$md:nice22', 'beetle'))), c(never(struct('$md:pretty11', 'beetle'))), c(never(struct('$md:pretty12', 'beetle'))), c(never(struct('$md:pretty21', 'beetle'))), c(never(struct('$md:pretty22', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))))`, none)

### cases:search(`set(c(struct('$md:green', 'beetle')), c(never(struct('$md:nice1', 'beetle'))), c(never(struct('$md:nice2', 'beetle'))), c(never(struct('$md:pretty1', 'beetle'))), c(never(struct('$md:pretty2', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))))`, ?S3)

- cases:search(`set(c(struct('$md:green', 'beetle')), c(never(struct('$md:nice1', 'beetle'))), c(never(struct('$md:nice2', 'beetle'))), c(never(struct('$md:pretty1', 'beetle'))), c(never(struct('$md:pretty2', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))))`, none)

### cases:step(\[green(beetle), never nice1(beetle), never nice2(beetle), never pretty1(beetle), never pretty2(beetle)\], `set(c(struct('$md:green', 'beetle')), c(never(struct('$md:nice1', 'beetle'))), c(never(struct('$md:nice2', 'beetle'))), c(never(struct('$md:pretty1', 'beetle'))), c(never(struct('$md:pretty2', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))))`, ?T3)

- cases:step(\[green(beetle), never nice1(beetle), never nice2(beetle), never pretty1(beetle), never pretty2(beetle)\], `set(c(struct('$md:green', 'beetle')), c(never(struct('$md:nice1', 'beetle'))), c(never(struct('$md:nice2', 'beetle'))), c(never(struct('$md:pretty1', 'beetle'))), c(never(struct('$md:pretty2', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))))`, none)

### cases:clash(\[green(beetle), never nice1(beetle), never nice2(beetle), never pretty1(beetle), never pretty2(beetle)\])

No.

### cases:branch(\[green(beetle), never nice1(beetle), never nice2(beetle), never pretty1(beetle), never pretty2(beetle)\], `set(c(struct('$md:green', 'beetle')), c(never(struct('$md:nice1', 'beetle'))), c(never(struct('$md:nice2', 'beetle'))), c(never(struct('$md:pretty1', 'beetle'))), c(never(struct('$md:pretty2', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))))`, ?U3)

- cases:branch(\[green(beetle), never nice1(beetle), never nice2(beetle), never pretty1(beetle), never pretty2(beetle)\], `set(c(struct('$md:green', 'beetle')), c(never(struct('$md:nice1', 'beetle'))), c(never(struct('$md:nice2', 'beetle'))), c(never(struct('$md:pretty1', 'beetle'))), c(never(struct('$md:pretty2', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))))`, none)

### cases:search(`set(c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle')), c(never(struct('$md:nice', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))))`, ?V3)

- cases:search(`set(c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle')), c(never(struct('$md:nice', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))))`, none)

### cases:step(\[never nice(beetle), never pretty(beetle)\], `set(c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle')), c(never(struct('$md:nice', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))))`, ?W3)

- cases:step(\[never nice(beetle), never pretty(beetle)\], `set(c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle')), c(never(struct('$md:nice', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))))`, none)

### cases:clash(\[never nice(beetle), never pretty(beetle)\])

No.

### cases:branch(\[never nice(beetle), never pretty(beetle)\], `set(c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle')), c(never(struct('$md:nice', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))))`, ?X3)

- cases:branch(\[never nice(beetle), never pretty(beetle)\], `set(c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle')), c(never(struct('$md:nice', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))))`, none)

### cases:search(`set('c')`, ?Y3)

- cases:search(`set('c')`, none)

### cases:step("\[\]", `set('c')`, ?Z3)

- cases:step("\[\]", `set('c')`, none)

### cases:record(none, \[never nice(beetle), never pretty(beetle)\], ?A4)

- cases:record(none, \[never nice(beetle), never pretty(beetle)\], none)

### cases:record(none, \[green(beetle), never nice1(beetle), never nice2(beetle), never pretty1(beetle), never pretty2(beetle)\], ?B4)

- cases:record(none, \[green(beetle), never nice1(beetle), never nice2(beetle), never pretty1(beetle), never pretty2(beetle)\], none)

### cases:record(none, \[never blue(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], ?C4)

- cases:record(none, \[never blue(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], none)

### cases:record(none, \[never beautiful(beetle)\], none)

Yes.

### cases:possible(green(?D4))

- cases:possible(green(beetle))

### cases:possible(nice(?E4))

- cases:possible(nice(beetle))

### cases:possible(nice1(?F4))

- cases:possible(nice1(beetle))

### cases:possible(nice2(?G4))

- cases:possible(nice2(beetle))

### cases:possible(pretty(?H4))

- cases:possible(pretty(beetle))

### cases:possible(pretty1(?I4))

- cases:possible(pretty1(beetle))

### cases:possible(pretty2(?J4))

- cases:possible(pretty2(beetle))

### cases:possible(nice11(?K4))

- cases:possible(nice11(beetle))

### cases:possible(nice12(?L4))

- cases:possible(nice12(beetle))

### cases:possible(nice21(?M4))

- cases:possible(nice21(beetle))

### cases:possible(nice22(?N4))

- cases:possible(nice22(beetle))

### cases:possible(pretty11(?O4))

- cases:possible(pretty11(beetle))

### cases:possible(pretty12(?P4))

- cases:possible(pretty12(beetle))

### cases:possible(pretty21(?Q4))

- cases:possible(pretty21(beetle))

### cases:possible(pretty22(?R4))

- cases:possible(pretty22(beetle))

### cases:possible(blue(?S4))

- cases:possible(blue(beetle))

### beautiful(?T4)

No answers.

### question 2(?U4, ?V4)

- question 2(beetle, \[beautiful(beetle), green(beetle), pretty(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle), never nice(beetle)\])

### `open_case(struct('$md:nice', W4), X4)`

- `open_case(struct('$md:nice', 'beetle'), [struct('$md:beautiful', 'beetle'), struct('$md:green', 'beetle'), struct('$md:pretty', 'beetle'), struct('$md:pretty1', 'beetle'), struct('$md:pretty11', 'beetle'), struct('$md:pretty21', 'beetle'), never(struct('$md:nice', 'beetle'))])`

### cases:relevant(nice(beetle), ?Y4)

- cases:relevant(nice(beetle), \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\])

### cases:gather(\[nice(beetle)\], \[never nice(beetle)\], ?Z4)

- cases:gather(\[nice(beetle)\], \[never nice(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\])

### cases:further(\[green(beetle), never pretty(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\]\], ?A5)

- cases:further(\[green(beetle), never pretty(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\])

### cases:gather(\[green(beetle), never pretty(beetle)\], \[never nice(beetle), nice(beetle)\], ?B5)

- cases:gather(\[green(beetle), never pretty(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\])

### cases:further(\[pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], \[\[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], ?C5)

- cases:further(\[pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], \[\[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\])

### cases:gather(\[pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], ?D5)

- cases:gather(\[pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], \[\[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\])

### cases:further(\[pretty1(beetle), pretty2(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], \[\[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], ?E5)

- cases:further(\[pretty1(beetle), pretty2(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], \[\[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], \[\[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\])

### cases:gather(\[pretty1(beetle), pretty2(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], ?F5)

- cases:gather(\[pretty1(beetle), pretty2(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle)\], "\[\]")

### cases:further("\[\]", \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle), pretty1(beetle), pretty2(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], "\[\]", ?G5)

- cases:further("\[\]", \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never blue(beetle), never green(beetle), never pretty1(beetle), never pretty2(beetle), pretty1(beetle), pretty2(beetle), never pretty11(beetle), never pretty12(beetle), never pretty21(beetle), never pretty22(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], cases:open(?H5))

- cases:solve(\[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], cases:open(\[never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]))

### cases:search(`set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(?I5))

- cases:search(`set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]))

### cases:step(\[never nice(beetle)\], `set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(?J5))

- cases:step(\[never nice(beetle)\], `set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]))

### cases:clash(\[never nice(beetle)\])

No.

### cases:branch(\[never nice(beetle)\], `set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(?K5))

- cases:branch(\[never nice(beetle)\], `set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]))

### cases:search(`set(c(struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, ?L5)

- cases:search(`set(c(struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]))

### cases:step("\[\]", `set(c(struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, ?M5)

- cases:step("\[\]", `set(c(struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]))

### cases:branch(\[pretty(beetle)\], `set(c(struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, ?N5)

- cases:branch(\[pretty(beetle)\], `set(c(struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]))

### cases:search(`set(c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle')), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, ?O5)

- cases:search(`set(c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle')), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]))

### cases:step("\[\]", `set(c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle')), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, ?P5)

- cases:step("\[\]", `set(c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle')), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]))

### cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle')), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, ?Q5)

- cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle')), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]))

### cases:search(`set(c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle')), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, ?R5)

- cases:search(`set(c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle')), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[pretty1(beetle), pretty11(beetle), pretty21(beetle)\]))

### cases:step("\[\]", `set(c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle')), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, ?S5)

- cases:step("\[\]", `set(c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle')), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[pretty1(beetle), pretty11(beetle), pretty21(beetle)\]))

### cases:branch(\[pretty1(beetle)\], `set(c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle')), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, ?T5)

- cases:branch(\[pretty1(beetle)\], `set(c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle')), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[pretty1(beetle), pretty11(beetle), pretty21(beetle)\]))

### cases:search(`set(c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle')), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, ?U5)

- cases:search(`set(c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle')), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[pretty11(beetle), pretty21(beetle)\]))

### cases:step("\[\]", `set(c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle')), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, ?V5)

- cases:step("\[\]", `set(c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle')), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[pretty11(beetle), pretty21(beetle)\]))

### cases:branch(\[pretty11(beetle)\], `set(c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle')), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, ?W5)

- cases:branch(\[pretty11(beetle)\], `set(c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle')), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[pretty11(beetle), pretty21(beetle)\]))

### cases:search(`set(c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, ?X5)

- cases:search(`set(c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[pretty21(beetle)\]))

### cases:step("\[\]", `set(c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, ?Y5)

- cases:step("\[\]", `set(c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[pretty21(beetle)\]))

### cases:branch(\[pretty21(beetle)\], `set(c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, ?Z5)

- cases:branch(\[pretty21(beetle)\], `set(c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[pretty21(beetle)\]))

### cases:search(set, ?A6)

- cases:search(set, cases:open("\[\]"))

### cases:step("\[\]", set, ?B6)

- cases:step("\[\]", set, cases:open("\[\]"))

### cases:record(cases:open("\[\]"), \[pretty21(beetle)\], ?C6)

- cases:record(cases:open("\[\]"), \[pretty21(beetle)\], cases:open(\[pretty21(beetle)\]))

### cases:otherwise(cases:open(\[pretty21(beetle)\]), pretty21(beetle), `set(c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, ?D6)

- cases:otherwise(cases:open(\[pretty21(beetle)\]), pretty21(beetle), `set(c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[pretty21(beetle)\]))

### cases:record(cases:open(\[pretty21(beetle)\]), \[pretty11(beetle)\], ?E6)

- cases:record(cases:open(\[pretty21(beetle)\]), \[pretty11(beetle)\], cases:open(\[pretty11(beetle), pretty21(beetle)\]))

### cases:otherwise(cases:open(\[pretty11(beetle), pretty21(beetle)\]), pretty11(beetle), `set(c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle')), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, ?F6)

- cases:otherwise(cases:open(\[pretty11(beetle), pretty21(beetle)\]), pretty11(beetle), `set(c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle')), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[pretty11(beetle), pretty21(beetle)\]))

### cases:record(cases:open(\[pretty11(beetle), pretty21(beetle)\]), \[pretty1(beetle)\], ?G6)

- cases:record(cases:open(\[pretty11(beetle), pretty21(beetle)\]), \[pretty1(beetle)\], cases:open(\[pretty1(beetle), pretty11(beetle), pretty21(beetle)\]))

### cases:otherwise(cases:open(\[pretty1(beetle), pretty11(beetle), pretty21(beetle)\]), pretty1(beetle), `set(c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle')), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, ?H6)

- cases:otherwise(cases:open(\[pretty1(beetle), pretty11(beetle), pretty21(beetle)\]), pretty1(beetle), `set(c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle')), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[pretty1(beetle), pretty11(beetle), pretty21(beetle)\]))

### cases:record(cases:open(\[pretty1(beetle), pretty11(beetle), pretty21(beetle)\]), \[green(beetle)\], ?I6)

- cases:record(cases:open(\[pretty1(beetle), pretty11(beetle), pretty21(beetle)\]), \[green(beetle)\], cases:open(\[green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]))

### cases:otherwise(cases:open(\[green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]), green(beetle), `set(c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle')), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, ?J6)

- cases:otherwise(cases:open(\[green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]), green(beetle), `set(c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle')), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]))

### cases:record(cases:open(\[green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]), \[pretty(beetle)\], ?K6)

- cases:record(cases:open(\[green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]), \[pretty(beetle)\], cases:open(\[pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]))

### cases:otherwise(cases:open(\[pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]), pretty(beetle), `set(c(struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, ?L6)

- cases:otherwise(cases:open(\[pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]), pretty(beetle), `set(c(struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, cases:open(\[pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]))

### cases:record(cases:open(\[pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]), \[never nice(beetle)\], cases:open(?M6))

- cases:record(cases:open(\[pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]), \[never nice(beetle)\], cases:open(\[never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]))

### cases:shown(\[never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\], ?N6)

- cases:shown(\[never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\], \[beautiful(beetle), green(beetle), pretty(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle), never nice(beetle)\])

### cases:settled(never beautiful(beetle))

No.

### cases:clause(never beautiful(beetle), \[never beautiful(beetle)\])

No.

### cases:completed(\[beautiful(beetle)\], \[never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\], ?O6)

- cases:completed(\[beautiful(beetle)\], \[never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\], \[beautiful(beetle), green(beetle), pretty(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle), never nice(beetle)\])

### cases:shown(\[beautiful(beetle), never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\], ?P6)

- cases:shown(\[beautiful(beetle), never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\], \[beautiful(beetle), green(beetle), pretty(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle), never nice(beetle)\])

### cases:clause(never beautiful(beetle), ?Q6)

No answers.

### cases:completed("\[\]", \[beautiful(beetle), never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\], ?R6)

- cases:completed("\[\]", \[beautiful(beetle), never nice(beetle), pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\], \[beautiful(beetle), green(beetle), pretty(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle), never nice(beetle)\])

### check 1 holds(?S6)

- check 1 holds(beetle)

### certain beautiful(beetle)

Yes.

### cases:possible(beautiful(beetle))

Yes.

### certain green(beetle)

No.

### cases:possible(green(beetle))

Yes.

### cases:relevant(green(beetle), ?T6)

- cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[green(beetle)\], \[never green(beetle)\], ?U6)

- cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?V6)

- cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], ?W6)

- cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], "\[\]")

### cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle)\], "\[\]", ?X6)

- cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:clash(\[never green(beetle)\])

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:search(`set(c(struct('$md:blue', 'beetle')))`, ?Y6)

- cases:search(`set(c(struct('$md:blue', 'beetle')))`, cases:open(\[blue(beetle)\]))

### cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, ?Z6)

- cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, cases:open(\[blue(beetle)\]))

### cases:clash(\[blue(beetle)\])

No.

### cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, ?A7)

- cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, cases:open(\[blue(beetle)\]))

### cases:record(cases:open("\[\]"), \[blue(beetle)\], ?B7)

- cases:record(cases:open("\[\]"), \[blue(beetle)\], cases:open(\[blue(beetle)\]))

### cases:record(cases:open(\[blue(beetle)\]), \[never green(beetle)\], none)

No.

### certain nice(beetle)

No.

### cases:possible(nice(beetle))

Yes.

### cases:solve(\[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[pretty1(beetle), pretty2(beetle), never pretty(beetle)\], \[pretty11(beetle), pretty12(beetle), never pretty1(beetle)\], \[pretty21(beetle), pretty22(beetle), never pretty2(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, none)

No.

### cases:step(\[never nice(beetle)\], `set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, none)

No.

### cases:branch(\[never nice(beetle)\], `set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:pretty1', 'beetle'), struct('$md:pretty2', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:pretty11', 'beetle'), struct('$md:pretty12', 'beetle'), never(struct('$md:pretty1', 'beetle'))), c(struct('$md:pretty21', 'beetle'), struct('$md:pretty22', 'beetle'), never(struct('$md:pretty2', 'beetle'))))`, none)

No.

### cases:record(cases:open(\[pretty(beetle), green(beetle), pretty1(beetle), pretty11(beetle), pretty21(beetle)\]), \[never nice(beetle)\], none)

No.

### check 1 fails(?C7)

No answers.

### check 1 holds(beetle)

Yes.

### certain pretty(beetle)

No.

### cases:possible(pretty(beetle))

Yes.

### cases:relevant(pretty(beetle), ?D7)

- cases:relevant(pretty(beetle), \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\]\])

### cases:gather(\[pretty(beetle)\], \[never pretty(beetle)\], ?E7)

- cases:gather(\[pretty(beetle)\], \[never pretty(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\]\])

### cases:further(\[green(beetle), never nice(beetle)\], \[never pretty(beetle), pretty(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\]\], ?F7)

- cases:further(\[green(beetle), never nice(beetle)\], \[never pretty(beetle), pretty(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\]\])

### cases:gather(\[green(beetle), never nice(beetle)\], \[never pretty(beetle), pretty(beetle)\], ?G7)

- cases:gather(\[green(beetle), never nice(beetle)\], \[never pretty(beetle), pretty(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\]\])

### cases:further(\[nice(beetle), never blue(beetle), never green(beetle), never nice1(beetle), never nice2(beetle)\], \[never pretty(beetle), pretty(beetle), green(beetle), never nice(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\]\], ?H7)

- cases:further(\[nice(beetle), never blue(beetle), never green(beetle), never nice1(beetle), never nice2(beetle)\], \[never pretty(beetle), pretty(beetle), green(beetle), never nice(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\]\])

### cases:gather(\[nice(beetle), never blue(beetle), never green(beetle), never nice1(beetle), never nice2(beetle)\], \[never pretty(beetle), pretty(beetle), green(beetle), never nice(beetle)\], ?I7)

- cases:gather(\[nice(beetle), never blue(beetle), never green(beetle), never nice1(beetle), never nice2(beetle)\], \[never pretty(beetle), pretty(beetle), green(beetle), never nice(beetle)\], \[\[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\]\])

### cases:further(\[nice1(beetle), nice2(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle)\], \[never pretty(beetle), pretty(beetle), green(beetle), never nice(beetle), nice(beetle), never blue(beetle), never green(beetle), never nice1(beetle), never nice2(beetle)\], \[\[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\]\], ?J7)

- cases:further(\[nice1(beetle), nice2(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle)\], \[never pretty(beetle), pretty(beetle), green(beetle), never nice(beetle), nice(beetle), never blue(beetle), never green(beetle), never nice1(beetle), never nice2(beetle)\], \[\[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\]\], \[\[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\]\])

### cases:gather(\[nice1(beetle), nice2(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle)\], \[never pretty(beetle), pretty(beetle), green(beetle), never nice(beetle), nice(beetle), never blue(beetle), never green(beetle), never nice1(beetle), never nice2(beetle)\], ?K7)

- cases:gather(\[nice1(beetle), nice2(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle)\], \[never pretty(beetle), pretty(beetle), green(beetle), never nice(beetle), nice(beetle), never blue(beetle), never green(beetle), never nice1(beetle), never nice2(beetle)\], "\[\]")

### cases:further("\[\]", \[never pretty(beetle), pretty(beetle), green(beetle), never nice(beetle), nice(beetle), never blue(beetle), never green(beetle), never nice1(beetle), never nice2(beetle), nice1(beetle), nice2(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle)\], "\[\]", ?L7)

- cases:further("\[\]", \[never pretty(beetle), pretty(beetle), green(beetle), never nice(beetle), nice(beetle), never blue(beetle), never green(beetle), never nice1(beetle), never nice2(beetle), nice1(beetle), nice2(beetle), never nice11(beetle), never nice12(beetle), never nice21(beetle), never nice22(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice1(beetle), nice2(beetle), never nice(beetle)\], \[nice11(beetle), nice12(beetle), never nice1(beetle)\], \[nice21(beetle), nice22(beetle), never nice2(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:pretty', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, none)

No.

### cases:step(\[never pretty(beetle)\], `set(c(never(struct('$md:pretty', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, none)

No.

### cases:clash(\[never pretty(beetle)\])

No.

### cases:branch(\[never pretty(beetle)\], `set(c(never(struct('$md:pretty', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, none)

No.

### cases:search(`set(c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, ?M7)

- cases:search(`set(c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, cases:open(\[nice(beetle), green(beetle), nice1(beetle), nice11(beetle), nice21(beetle)\]))

### cases:step("\[\]", `set(c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, ?N7)

- cases:step("\[\]", `set(c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, cases:open(\[nice(beetle), green(beetle), nice1(beetle), nice11(beetle), nice21(beetle)\]))

### cases:branch(\[nice(beetle)\], `set(c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, ?O7)

- cases:branch(\[nice(beetle)\], `set(c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, cases:open(\[nice(beetle), green(beetle), nice1(beetle), nice11(beetle), nice21(beetle)\]))

### cases:search(`set(c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, ?P7)

- cases:search(`set(c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, cases:open(\[green(beetle), nice1(beetle), nice11(beetle), nice21(beetle)\]))

### cases:step("\[\]", `set(c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, ?Q7)

- cases:step("\[\]", `set(c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, cases:open(\[green(beetle), nice1(beetle), nice11(beetle), nice21(beetle)\]))

### cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, ?R7)

- cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, cases:open(\[green(beetle), nice1(beetle), nice11(beetle), nice21(beetle)\]))

### cases:search(`set(c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, ?S7)

- cases:search(`set(c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, cases:open(\[nice1(beetle), nice11(beetle), nice21(beetle)\]))

### cases:step("\[\]", `set(c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, ?T7)

- cases:step("\[\]", `set(c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, cases:open(\[nice1(beetle), nice11(beetle), nice21(beetle)\]))

### cases:branch(\[nice1(beetle)\], `set(c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, ?U7)

- cases:branch(\[nice1(beetle)\], `set(c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, cases:open(\[nice1(beetle), nice11(beetle), nice21(beetle)\]))

### cases:search(`set(c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle')), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, ?V7)

- cases:search(`set(c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle')), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, cases:open(\[nice11(beetle), nice21(beetle)\]))

### cases:step("\[\]", `set(c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle')), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, ?W7)

- cases:step("\[\]", `set(c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle')), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, cases:open(\[nice11(beetle), nice21(beetle)\]))

### cases:branch(\[nice11(beetle)\], `set(c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle')), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, ?X7)

- cases:branch(\[nice11(beetle)\], `set(c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle')), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, cases:open(\[nice11(beetle), nice21(beetle)\]))

### cases:search(`set(c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, ?Y7)

- cases:search(`set(c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, cases:open(\[nice21(beetle)\]))

### cases:step("\[\]", `set(c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, ?Z7)

- cases:step("\[\]", `set(c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, cases:open(\[nice21(beetle)\]))

### cases:branch(\[nice21(beetle)\], `set(c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, ?A8)

- cases:branch(\[nice21(beetle)\], `set(c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, cases:open(\[nice21(beetle)\]))

### cases:record(cases:open("\[\]"), \[nice21(beetle)\], ?B8)

- cases:record(cases:open("\[\]"), \[nice21(beetle)\], cases:open(\[nice21(beetle)\]))

### cases:otherwise(cases:open(\[nice21(beetle)\]), nice21(beetle), `set(c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, ?C8)

- cases:otherwise(cases:open(\[nice21(beetle)\]), nice21(beetle), `set(c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, cases:open(\[nice21(beetle)\]))

### cases:record(cases:open(\[nice21(beetle)\]), \[nice11(beetle)\], ?D8)

- cases:record(cases:open(\[nice21(beetle)\]), \[nice11(beetle)\], cases:open(\[nice11(beetle), nice21(beetle)\]))

### cases:otherwise(cases:open(\[nice11(beetle), nice21(beetle)\]), nice11(beetle), `set(c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle')), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, ?E8)

- cases:otherwise(cases:open(\[nice11(beetle), nice21(beetle)\]), nice11(beetle), `set(c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle')), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, cases:open(\[nice11(beetle), nice21(beetle)\]))

### cases:record(cases:open(\[nice11(beetle), nice21(beetle)\]), \[nice1(beetle)\], ?F8)

- cases:record(cases:open(\[nice11(beetle), nice21(beetle)\]), \[nice1(beetle)\], cases:open(\[nice1(beetle), nice11(beetle), nice21(beetle)\]))

### cases:otherwise(cases:open(\[nice1(beetle), nice11(beetle), nice21(beetle)\]), nice1(beetle), `set(c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, ?G8)

- cases:otherwise(cases:open(\[nice1(beetle), nice11(beetle), nice21(beetle)\]), nice1(beetle), `set(c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, cases:open(\[nice1(beetle), nice11(beetle), nice21(beetle)\]))

### cases:record(cases:open(\[nice1(beetle), nice11(beetle), nice21(beetle)\]), \[green(beetle)\], ?H8)

- cases:record(cases:open(\[nice1(beetle), nice11(beetle), nice21(beetle)\]), \[green(beetle)\], cases:open(\[green(beetle), nice1(beetle), nice11(beetle), nice21(beetle)\]))

### cases:otherwise(cases:open(\[green(beetle), nice1(beetle), nice11(beetle), nice21(beetle)\]), green(beetle), `set(c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, ?I8)

- cases:otherwise(cases:open(\[green(beetle), nice1(beetle), nice11(beetle), nice21(beetle)\]), green(beetle), `set(c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle')), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, cases:open(\[green(beetle), nice1(beetle), nice11(beetle), nice21(beetle)\]))

### cases:record(cases:open(\[green(beetle), nice1(beetle), nice11(beetle), nice21(beetle)\]), \[nice(beetle)\], ?J8)

- cases:record(cases:open(\[green(beetle), nice1(beetle), nice11(beetle), nice21(beetle)\]), \[nice(beetle)\], cases:open(\[nice(beetle), green(beetle), nice1(beetle), nice11(beetle), nice21(beetle)\]))

### cases:otherwise(cases:open(\[nice(beetle), green(beetle), nice1(beetle), nice11(beetle), nice21(beetle)\]), nice(beetle), `set(c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, ?K8)

- cases:otherwise(cases:open(\[nice(beetle), green(beetle), nice1(beetle), nice11(beetle), nice21(beetle)\]), nice(beetle), `set(c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice1', 'beetle'), struct('$md:nice2', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:nice11', 'beetle'), struct('$md:nice12', 'beetle'), never(struct('$md:nice1', 'beetle'))), c(struct('$md:nice21', 'beetle'), struct('$md:nice22', 'beetle'), never(struct('$md:nice2', 'beetle'))))`, cases:open(\[nice(beetle), green(beetle), nice1(beetle), nice11(beetle), nice21(beetle)\]))

### cases:record(cases:open(\[nice(beetle), green(beetle), nice1(beetle), nice11(beetle), nice21(beetle)\]), \[never pretty(beetle)\], none)

No.
