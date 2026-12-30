# Proof in Logic Markdown

## Answers

### certain inspect(?car)

- certain inspect(beetle)

### open inspect(?car)

No answers.

### open green(?car)

- open green(beetle): blue(beetle), never green(beetle)

## Check results

### car(?car)

- [x] car(beetle)

## Steps

### question 1(beetle)

Clause 8, line 49:

?car = beetle

- certain inspect(beetle)

### certain inspect(beetle)

Clause 58:

`A` = inspect(beetle), `Cs` = \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\]

- cases:possible(inspect(beetle))
- cases:relevant(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

### cases:possible(inspect(beetle))

Clause 21, line 27:

?car = beetle

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:possible(green(beetle))

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:possible(matte(beetle))

Clause 3, line 21:

?car = beetle

- car(beetle)

### cases:relevant(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 42:

`L` = inspect(beetle), `Cs` = \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `M` = never inspect(beetle), `_#0` = ?A

- `once(or(unify(struct('$md:inspect', 'beetle'), never(never(struct('$md:inspect', 'beetle')))), and(not_unify(struct('$md:inspect', 'beetle'), never(A)), unify(never(struct('$md:inspect', 'beetle')), never(struct('$md:inspect', 'beetle'))))))`
- cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 43:

`Ls` = \[inspect(beetle)\], `Seen` = \[never inspect(beetle)\], `Cs` = \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `All` = `all(struct('$md:inspect', 'beetle'))`, `Old` = `old(never(struct('$md:inspect', 'beetle')))`, `C` = ?B, `_#0` = ?C, `Arity90` = ?D, `I` = ?E, `L` = ?F, `D` = ?G, `_#1` = ?H, `Arity91` = ?I, `J` = ?J, `K` = ?K, `_#2` = ?L, `Arity92` = ?M, `H` = ?N, `S` = ?O, `Cs0` = \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], `All93` = `all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`, `Item96` = ?P, `_#3` = ?Q, `Arity98` = ?R, `I94` = ?S, `H95` = ?T, `Before97` = ?U, `New` = \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], `Set` = `set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`, `_#4` = ?V, `Arity99` = ?W, `_#5` = ?X, `Arity100` = ?Y, `Next` = \[never inspect(beetle), inspect(beetle)\], `Met` = `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'))`, `M` = ?Z, `_#6` = ?A1, `Arity101` = ?B1, `_#7` = ?C1, `Arity102` = ?D1, `_#8` = ?E1, `_#9` = ?F1, `Arity104` = ?G1, `I103` = ?H1, `Item103` = ?I1, `Ms0` = \[blue(beetle), blue(beetle), glossy(beetle), glossy(beetle), green(beetle), green(beetle), matte(beetle), matte(beetle)\], `All105` = `all(struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:matte', 'beetle'))`, `Item108` = ?J1, `_#10` = ?K1, `Arity110` = ?L1, `I106` = ?M1, `H107` = ?N1, `Before109` = ?O1, `Ms` = \[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\]

- `univ(all(struct('$md:inspect', 'beetle')), ['all', struct('$md:inspect', 'beetle')])`
- `univ(old(never(struct('$md:inspect', 'beetle'))), ['old', never(struct('$md:inspect', 'beetle'))])`
- `findall_sorted(B, and(functor(all(struct('$md:inspect', 'beetle')), C, D), struct('amounts:upto', D, E), arg(E, all(struct('$md:inspect', 'beetle')), F), struct('cases:helps', F, B), univ(G, ['c', ...B]), findall(1, and(functor(G, H, I), struct('amounts:upto', I, J), arg(J, G, K), functor(old(never(struct('$md:inspect', 'beetle'))), L, M), struct('amounts:upto', M, N), arg(N, old(never(struct('$md:inspect', 'beetle'))), O), identical(K, O)), [])), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ(all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['all', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `findall(P, and(functor(all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), Q, R), struct('amounts:upto', R, S), arg(S, all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), P), once(or(eq(S, 1), and(is(T, sub(S, 1)), arg(T, all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), U), not_identical(P, U))))), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['set', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `findall(F, or(and(functor(old(never(struct('$md:inspect', 'beetle'))), V, W), struct('amounts:upto', W, E), arg(E, old(never(struct('$md:inspect', 'beetle'))), F)), and(functor(all(struct('$md:inspect', 'beetle')), X, Y), struct('amounts:upto', Y, E), arg(E, all(struct('$md:inspect', 'beetle')), F))), [never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')])`
- `univ(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), ['met', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')])`
- `findall_sorted(Z, and(functor(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), A1, B1), struct('amounts:upto', B1, E), arg(E, set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), B), univ(G, ['c', ...B]), functor(G, C1, D1), struct('amounts:upto', D1, J), arg(J, G, K), once(or(unify(K, never(Z)), and(not_unify(K, never(E1)), unify(Z, never(K))))), findall(1, and(functor(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), F1, G1), struct('amounts:upto', G1, H1), arg(H1, met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), I1), identical(I1, Z)), [])), [struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:matte', 'beetle')])`
- `univ(all(struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:matte', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:matte', 'beetle')])`
- `findall(J1, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:matte', 'beetle')), K1, L1), struct('amounts:upto', L1, M1), arg(M1, all(struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:matte', 'beetle')), J1), once(or(eq(M1, 1), and(is(N1, sub(M1, 1)), arg(N1, all(struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:matte', 'beetle')), O1), not_identical(J1, O1))))), [struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 45:

`L` = blue(beetle), `Ls` = \[glossy(beetle), green(beetle), matte(beetle)\], `Seen` = \[never inspect(beetle), inspect(beetle)\], `New` = \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], `Cs` = \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `Rest` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `Set` = `set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`, `More` = `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')])`, `C` = ?P1, `_#0` = ?Q1, `Arity111` = ?R1, `I` = ?S1, `_#1` = ?T1, `Arity112` = ?U1

- cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- `univ(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['set', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `findall(P1, or(and(functor(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), P1)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), P1))), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`

### cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 43:

`Ls` = \[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], `Seen` = \[never inspect(beetle), inspect(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `All` = `all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'))`, `Old` = `old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'))`, `C` = ?V1, `_#0` = ?W1, `Arity90` = ?X1, `I` = ?Y1, `L` = ?Z1, `D` = ?A2, `_#1` = ?B2, `Arity91` = ?C2, `J` = ?D2, `K` = ?E2, `_#2` = ?F2, `Arity92` = ?G2, `H` = ?H2, `S` = ?I2, `Cs0` = \[\[green(beetle), blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')])`, `Item96` = ?J2, `_#3` = ?K2, `Arity98` = ?L2, `I94` = ?M2, `H95` = ?N2, `Before97` = ?O2, `New` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')])`, `_#4` = ?P2, `Arity99` = ?Q2, `_#5` = ?R2, `Arity100` = ?S2, `Next` = \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], `Met` = `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'))`, `M` = ?T2, `_#6` = ?U2, `Arity101` = ?V2, `_#7` = ?W2, `Arity102` = ?X2, `_#8` = ?Y2, `_#9` = ?Z2, `Arity104` = ?A3, `I103` = ?B3, `Item103` = ?C3, `Ms0` = \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], `All105` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')))`, `Item108` = ?D3, `_#10` = ?E3, `Arity110` = ?F3, `I106` = ?G3, `H107` = ?H3, `Before109` = ?I3, `Ms` = \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\]

- `univ(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- `univ(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), ['old', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')])`
- `findall_sorted(V1, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), W1, X1), struct('amounts:upto', X1, Y1), arg(Y1, all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), Z1), struct('cases:helps', Z1, V1), univ(A2, ['c', ...V1]), findall(1, and(functor(A2, B2, C2), struct('amounts:upto', C2, D2), arg(D2, A2, E2), functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), F2, G2), struct('amounts:upto', G2, H2), arg(H2, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), I2), identical(E2, I2)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `findall(J2, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), K2, L2), struct('amounts:upto', L2, M2), arg(M2, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), J2), once(or(eq(M2, 1), and(is(N2, sub(M2, 1)), arg(N2, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), O2), not_identical(J2, O2))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `findall(Z1, or(and(functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), P2, Q2), struct('amounts:upto', Q2, Y1), arg(Y1, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), Z1)), and(functor(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), R2, S2), struct('amounts:upto', S2, Y1), arg(Y1, all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), Z1))), [never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- `univ(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), ['met', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- `findall_sorted(T2, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), U2, V2), struct('amounts:upto', V2, Y1), arg(Y1, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), V1), univ(A2, ['c', ...V1]), functor(A2, W2, X2), struct('amounts:upto', X2, D2), arg(D2, A2, E2), once(or(unify(E2, never(T2)), and(not_unify(E2, never(Y2)), unify(T2, never(E2))))), findall(1, and(functor(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), Z2, A3), struct('amounts:upto', A3, B3), arg(B3, met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), C3), identical(C3, T2)), [])), [never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- `findall(D3, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), E3, F3), struct('amounts:upto', F3, G3), arg(G3, all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), D3), once(or(eq(G3, 1), and(is(H3, sub(G3, 1)), arg(H3, all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), I3), not_identical(D3, I3))))), [never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 45:

`L` = never blue(beetle), `Ls` = \[never glossy(beetle), never green(beetle), never matte(beetle)\], `Seen` = \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], `New` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')])`, `More` = more, `C` = ?J3, `_#0` = ?K3, `Arity111` = ?L3, `I` = ?M3, `_#1` = ?N3, `Arity112` = ?O3

- cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `univ('more', ['more'])`
- `findall(J3, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), J3)), and(functor('more', N3, O3), struct('amounts:upto', O3, M3), arg(M3, 'more', J3))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`

### cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], "\[\]")

Clause 43:

`Ls` = \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], `Seen` = \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')))`, `Old` = `old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'))`, `C` = ?P3, `_#0` = ?Q3, `Arity90` = ?R3, `I` = ?S3, `L` = ?T3, `D` = ?U3, `_#1` = ?V3, `Arity91` = ?W3, `J` = ?X3, `K` = ?Y3, `_#2` = ?Z3, `Arity92` = ?A4, `H` = ?B4, `S` = ?C4, `Cs0` = "\[\]", `All93` = all, `Item96` = ?D4, `_#3` = ?E4, `Arity98` = ?F4, `I94` = ?G4, `H95` = ?H4, `Before97` = ?I4, `New` = "\[\]", `Set` = set, `_#4` = ?J4, `Arity99` = ?K4, `_#5` = ?L4, `Arity100` = ?M4, `Next` = \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], `Met` = `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')))`, `M` = ?N4, `_#6` = ?O4, `Arity101` = ?P4, `_#7` = ?Q4, `Arity102` = ?R4, `_#8` = ?S4, `_#9` = ?T4, `Arity104` = ?U4, `I103` = ?V4, `Item103` = ?W4, `Ms0` = "\[\]", `All105` = all, `Item108` = ?X4, `_#10` = ?Y4, `Arity110` = ?Z4, `I106` = ?A5, `H107` = ?B5, `Before109` = ?C5, `Ms` = "\[\]"

- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- `univ(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), ['old', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- `findall_sorted(P3, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), Q3, R3), struct('amounts:upto', R3, S3), arg(S3, all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), T3), struct('cases:helps', T3, P3), univ(U3, ['c', ...P3]), findall(1, and(functor(U3, V3, W3), struct('amounts:upto', W3, X3), arg(X3, U3, Y3), functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), Z3, A4), struct('amounts:upto', A4, B4), arg(B4, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), C4), identical(Y3, C4)), [])), [])`
- `univ('all', ['all'])`
- `findall(D4, and(functor('all', E4, F4), struct('amounts:upto', F4, G4), arg(G4, 'all', D4), once(or(eq(G4, 1), and(is(H4, sub(G4, 1)), arg(H4, 'all', I4), not_identical(D4, I4))))), [])`
- `univ('set', ['set'])`
- `findall(T3, or(and(functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), J4, K4), struct('amounts:upto', K4, S3), arg(S3, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), T3)), and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), L4, M4), struct('amounts:upto', M4, S3), arg(S3, all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), T3))), [never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- `univ(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), ['met', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- `findall_sorted(N4, and(functor('set', O4, P4), struct('amounts:upto', P4, S3), arg(S3, 'set', P3), univ(U3, ['c', ...P3]), functor(U3, Q4, R4), struct('amounts:upto', R4, X3), arg(X3, U3, Y3), once(or(unify(Y3, never(N4)), and(not_unify(Y3, never(S4)), unify(N4, never(Y3))))), findall(1, and(functor(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), T4, U4), struct('amounts:upto', U4, V4), arg(V4, met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), W4), identical(W4, N4)), [])), [])`
- `univ('all', ['all'])`
- `findall(X4, and(functor('all', Y4, Z4), struct('amounts:upto', Z4, A5), arg(A5, 'all', X4), once(or(eq(A5, 1), and(is(B5, sub(A5, 1)), arg(B5, 'all', C5), not_identical(X4, C5))))), [])`
- cases:further("\[\]", \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], "\[\]", "\[\]")

### cases:possible(blue(beetle))

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:possible(glossy(beetle))

Clause 3, line 21:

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

### cases:clause(matte(beetle), \[matte(beetle), glossy(beetle)\])

Clause 3, line 21:

?car = beetle

- car(beetle)

### cases:clause(glossy(beetle), \[matte(beetle), glossy(beetle)\])

Clause 3, line 21:

?car = beetle

- car(beetle)

### cases:clause(inspect(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])

Clause 21, line 27:

?car = beetle

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(never green(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])

Clause 21, line 27:

?car = beetle

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(never matte(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])

Clause 21, line 27:

?car = beetle

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(inspect(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Clause 22, line 32:

?car = beetle

- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(never green(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Clause 22, line 32:

?car = beetle

- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(never glossy(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Clause 22, line 32:

?car = beetle

- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(inspect(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Clause 23, line 37:

?car = beetle

- cases:possible(blue(beetle))
- cases:possible(matte(beetle))

### cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Clause 23, line 37:

?car = beetle

- cases:possible(blue(beetle))
- cases:possible(matte(beetle))

### cases:clause(never matte(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Clause 23, line 37:

?car = beetle

- cases:possible(blue(beetle))
- cases:possible(matte(beetle))

### cases:clause(inspect(beetle), \[inspect(beetle), never blue(beetle), never glossy(beetle)\])

Clause 24, line 42:

?car = beetle

- cases:possible(blue(beetle))
- cases:possible(glossy(beetle))

### cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never glossy(beetle)\])

Clause 24, line 42:

?car = beetle

- cases:possible(blue(beetle))
- cases:possible(glossy(beetle))

### cases:clause(never glossy(beetle), \[inspect(beetle), never blue(beetle), never glossy(beetle)\])

Clause 24, line 42:

?car = beetle

- cases:possible(blue(beetle))
- cases:possible(glossy(beetle))

### question 3(beetle, \[blue(beetle), never green(beetle)\])

Clause 12, line 51:

?car = beetle, `V1` = \[blue(beetle), never green(beetle)\]

- open green(beetle)

### open green(beetle)

Clause 60:

`A` = green(beetle), `Case` = \[blue(beetle), never green(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\]\], `Ls` = \[never green(beetle), blue(beetle)\]

- cases:possible(green(beetle))
- cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\]\])
- cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(\[never green(beetle), blue(beetle)\]))
- cases:shown(\[never green(beetle), blue(beetle)\], \[blue(beetle), never green(beetle)\])

### cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\]\])

Clause 42:

`L` = green(beetle), `Cs` = \[\[green(beetle), blue(beetle)\]\], `M` = never green(beetle), `_#0` = ?D5

- `once(or(unify(struct('$md:green', 'beetle'), never(never(struct('$md:green', 'beetle')))), and(not_unify(struct('$md:green', 'beetle'), never(D5)), unify(never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle'))))))`
- cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 43:

`Ls` = \[green(beetle)\], `Seen` = \[never green(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\]\], `All` = `all(struct('$md:green', 'beetle'))`, `Old` = `old(never(struct('$md:green', 'beetle')))`, `C` = ?E5, `_#0` = ?F5, `Arity90` = ?G5, `I` = ?H5, `L` = ?I5, `D` = ?J5, `_#1` = ?K5, `Arity91` = ?L5, `J` = ?M5, `K` = ?N5, `_#2` = ?O5, `Arity92` = ?P5, `H` = ?Q5, `S` = ?R5, `Cs0` = \[\[green(beetle), blue(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `Item96` = ?S5, `_#3` = ?T5, `Arity98` = ?U5, `I94` = ?V5, `H95` = ?W5, `Before97` = ?X5, `New` = \[\[green(beetle), blue(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `_#4` = ?Y5, `Arity99` = ?Z5, `_#5` = ?A6, `Arity100` = ?B6, `Next` = \[never green(beetle), green(beetle)\], `Met` = `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'))`, `M` = ?C6, `_#6` = ?D6, `Arity101` = ?E6, `_#7` = ?F6, `Arity102` = ?G6, `_#8` = ?H6, `_#9` = ?I6, `Arity104` = ?J6, `I103` = ?K6, `Item103` = ?L6, `Ms0` = \[never blue(beetle)\], `All105` = `all(never(struct('$md:blue', 'beetle')))`, `Item108` = ?M6, `_#10` = ?N6, `Arity110` = ?O6, `I106` = ?P6, `H107` = ?Q6, `Before109` = ?R6, `Ms` = \[never blue(beetle)\]

- `univ(all(struct('$md:green', 'beetle')), ['all', struct('$md:green', 'beetle')])`
- `univ(old(never(struct('$md:green', 'beetle'))), ['old', never(struct('$md:green', 'beetle'))])`
- `findall_sorted(E5, and(functor(all(struct('$md:green', 'beetle')), F5, G5), struct('amounts:upto', G5, H5), arg(H5, all(struct('$md:green', 'beetle')), I5), struct('cases:helps', I5, E5), univ(J5, ['c', ...E5]), findall(1, and(functor(J5, K5, L5), struct('amounts:upto', L5, M5), arg(M5, J5, N5), functor(old(never(struct('$md:green', 'beetle'))), O5, P5), struct('amounts:upto', P5, Q5), arg(Q5, old(never(struct('$md:green', 'beetle'))), R5), identical(N5, R5)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(S5, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), T5, U5), struct('amounts:upto', U5, V5), arg(V5, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), S5), once(or(eq(V5, 1), and(is(W5, sub(V5, 1)), arg(W5, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), X5), not_identical(S5, X5))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(I5, or(and(functor(old(never(struct('$md:green', 'beetle'))), Y5, Z5), struct('amounts:upto', Z5, H5), arg(H5, old(never(struct('$md:green', 'beetle'))), I5)), and(functor(all(struct('$md:green', 'beetle')), A6, B6), struct('amounts:upto', B6, H5), arg(H5, all(struct('$md:green', 'beetle')), I5))), [never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')])`
- `univ(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), ['met', never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')])`
- `findall_sorted(C6, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), D6, E6), struct('amounts:upto', E6, H5), arg(H5, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), E5), univ(J5, ['c', ...E5]), functor(J5, F6, G6), struct('amounts:upto', G6, M5), arg(M5, J5, N5), once(or(unify(N5, never(C6)), and(not_unify(N5, never(H6)), unify(C6, never(N5))))), findall(1, and(functor(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), I6, J6), struct('amounts:upto', J6, K6), arg(K6, met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), L6), identical(L6, C6)), [])), [never(struct('$md:blue', 'beetle'))])`
- `univ(all(never(struct('$md:blue', 'beetle'))), ['all', never(struct('$md:blue', 'beetle'))])`
- `findall(M6, and(functor(all(never(struct('$md:blue', 'beetle'))), N6, O6), struct('amounts:upto', O6, P6), arg(P6, all(never(struct('$md:blue', 'beetle'))), M6), once(or(eq(P6, 1), and(is(Q6, sub(P6, 1)), arg(Q6, all(never(struct('$md:blue', 'beetle'))), R6), not_identical(M6, R6))))), [never(struct('$md:blue', 'beetle'))])`
- cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

### cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

Clause 45:

`L` = never blue(beetle), `Ls` = "\[\]", `Seen` = \[never green(beetle), green(beetle)\], `New` = \[\[green(beetle), blue(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `More` = more, `C` = ?S6, `_#0` = ?T6, `Arity111` = ?U6, `I` = ?V6, `_#1` = ?W6, `Arity112` = ?X6

- cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ('more', ['more'])`
- `findall(S6, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), T6, U6), struct('amounts:upto', U6, V6), arg(V6, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), S6)), and(functor('more', W6, X6), struct('amounts:upto', X6, V6), arg(V6, 'more', S6))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], "\[\]")

Clause 43:

`Ls` = \[never blue(beetle)\], `Seen` = \[never green(beetle), green(beetle)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:blue', 'beetle')))`, `Old` = `old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'))`, `C` = ?Y6, `_#0` = ?Z6, `Arity90` = ?A7, `I` = ?B7, `L` = ?C7, `D` = ?D7, `_#1` = ?E7, `Arity91` = ?F7, `J` = ?G7, `K` = ?H7, `_#2` = ?I7, `Arity92` = ?J7, `H` = ?K7, `S` = ?L7, `Cs0` = "\[\]", `All93` = all, `Item96` = ?M7, `_#3` = ?N7, `Arity98` = ?O7, `I94` = ?P7, `H95` = ?Q7, `Before97` = ?R7, `New` = "\[\]", `Set` = set, `_#4` = ?S7, `Arity99` = ?T7, `_#5` = ?U7, `Arity100` = ?V7, `Next` = \[never green(beetle), green(beetle), never blue(beetle)\], `Met` = `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')))`, `M` = ?W7, `_#6` = ?X7, `Arity101` = ?Y7, `_#7` = ?Z7, `Arity102` = ?A8, `_#8` = ?B8, `_#9` = ?C8, `Arity104` = ?D8, `I103` = ?E8, `Item103` = ?F8, `Ms0` = "\[\]", `All105` = all, `Item108` = ?G8, `_#10` = ?H8, `Arity110` = ?I8, `I106` = ?J8, `H107` = ?K8, `Before109` = ?L8, `Ms` = "\[\]"

- `univ(all(never(struct('$md:blue', 'beetle'))), ['all', never(struct('$md:blue', 'beetle'))])`
- `univ(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), ['old', never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')])`
- `findall_sorted(Y6, and(functor(all(never(struct('$md:blue', 'beetle'))), Z6, A7), struct('amounts:upto', A7, B7), arg(B7, all(never(struct('$md:blue', 'beetle'))), C7), struct('cases:helps', C7, Y6), univ(D7, ['c', ...Y6]), findall(1, and(functor(D7, E7, F7), struct('amounts:upto', F7, G7), arg(G7, D7, H7), functor(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), I7, J7), struct('amounts:upto', J7, K7), arg(K7, old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), L7), identical(H7, L7)), [])), [])`
- `univ('all', ['all'])`
- `findall(M7, and(functor('all', N7, O7), struct('amounts:upto', O7, P7), arg(P7, 'all', M7), once(or(eq(P7, 1), and(is(Q7, sub(P7, 1)), arg(Q7, 'all', R7), not_identical(M7, R7))))), [])`
- `univ('set', ['set'])`
- `findall(C7, or(and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), S7, T7), struct('amounts:upto', T7, B7), arg(B7, old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), C7)), and(functor(all(never(struct('$md:blue', 'beetle'))), U7, V7), struct('amounts:upto', V7, B7), arg(B7, all(never(struct('$md:blue', 'beetle'))), C7))), [never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle'))])`
- `univ(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle'))), ['met', never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle'))])`
- `findall_sorted(W7, and(functor('set', X7, Y7), struct('amounts:upto', Y7, B7), arg(B7, 'set', Y6), univ(D7, ['c', ...Y6]), functor(D7, Z7, A8), struct('amounts:upto', A8, G7), arg(G7, D7, H7), once(or(unify(H7, never(W7)), and(not_unify(H7, never(B8)), unify(W7, never(H7))))), findall(1, and(functor(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle'))), C8, D8), struct('amounts:upto', D8, E8), arg(E8, met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle'))), F8), identical(F8, W7)), [])), [])`
- `univ('all', ['all'])`
- `findall(G8, and(functor('all', H8, I8), struct('amounts:upto', I8, J8), arg(J8, 'all', G8), once(or(eq(J8, 1), and(is(K8, sub(J8, 1)), arg(K8, 'all', L8), not_identical(G8, L8))))), [])`
- cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle)\], "\[\]", "\[\]")

### cases:shown(\[never green(beetle), blue(beetle)\], \[blue(beetle), never green(beetle)\])

Clause 62:

`Ls` = \[never green(beetle), blue(beetle)\], `Case` = \[blue(beetle), never green(beetle)\], `Old` = `old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'))`, `K` = ?M8, `_#0` = ?N8, `Arity136` = ?O8, `I` = ?P8, `L` = ?Q8, `M` = ?R8, `_#1` = ?S8, `C` = ?T8, `D` = ?U8, `_#2` = ?V8, `Arity137` = ?W8, `J` = ?X8, `_#3` = ?Y8, `Arity139` = ?Z8, `I138` = ?A9, `Item138` = ?B9, `_#4` = ?C9, `Arity140` = ?D9, `H` = ?E9, `N` = ?F9, `P` = ?G9, `_#5` = ?H9, `_#6` = ?I9, `Arity142` = ?J9, `I141` = ?K9, `Item141` = ?L9, `Ks0` = "\[\]", `All143` = all, `Item146` = ?M9, `_#7` = ?N9, `Arity148` = ?O9, `I144` = ?P9, `H145` = ?Q9, `Before147` = ?R9, `Ks` = "\[\]"

- `univ(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), ['old', never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- `findall_sorted(M8, and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), N8, O8), struct('amounts:upto', O8, P8), arg(P8, old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), Q8), once(or(unify(Q8, never(R8)), and(not_unify(Q8, never(S8)), unify(R8, never(Q8))))), struct('cases:clause', R8, T8), univ(U8, ['c', ...T8]), functor(U8, V8, W8), struct('amounts:upto', W8, X8), arg(X8, U8, M8), findall(1, and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), Y8, Z8), struct('amounts:upto', Z8, A9), arg(A9, old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), B9), identical(B9, M8)), []), findall(1, and(functor(U8, C9, D9), struct('amounts:upto', D9, E9), arg(E9, U8, F9), not_identical(F9, M8), once(or(unify(F9, never(G9)), and(not_unify(F9, never(H9)), unify(G9, never(F9))))), findall(1, and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), I9, J9), struct('amounts:upto', J9, K9), arg(K9, old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), L9), identical(L9, G9)), []), not(struct('cases:settled', G9))), [])), [])`
- `univ('all', ['all'])`
- `findall(M9, and(functor('all', N9, O9), struct('amounts:upto', O9, P9), arg(P9, 'all', M9), once(or(eq(P9, 1), and(is(Q9, sub(P9, 1)), arg(Q9, 'all', R9), not_identical(M9, R9))))), [])`
- cases:completed("\[\]", \[never green(beetle), blue(beetle)\], \[blue(beetle), never green(beetle)\])

### check 1 holds(beetle)

Clause 14, line 57:

?car = beetle

- car(beetle)
- certain inspect(beetle)
- not certain green(beetle)
- not certain matte(beetle)

## Derived facts

### question 1(?S9)

- question 1(beetle)

### cases:possible(?S9)

- cases:possible(green(beetle))
- cases:possible(blue(beetle))
- cases:possible(matte(beetle))
- cases:possible(glossy(beetle))
- cases:possible(inspect(beetle))

### cases:clause(?S9, ?T9)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(matte(beetle), \[matte(beetle), glossy(beetle)\])
- cases:clause(glossy(beetle), \[matte(beetle), glossy(beetle)\])
- cases:clause(inspect(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(never green(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(never matte(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(inspect(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])
- cases:clause(never green(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])
- cases:clause(never glossy(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])
- cases:clause(inspect(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])
- cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])
- cases:clause(never matte(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])
- cases:clause(inspect(beetle), \[inspect(beetle), never blue(beetle), never glossy(beetle)\])
- cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never glossy(beetle)\])
- cases:clause(never glossy(beetle), \[inspect(beetle), never blue(beetle), never glossy(beetle)\])

### inspect(?S9)

No answers.

### cases:denial(?S9)

No answers.

### question 2(?S9, ?T9)

No answers.

### question 3(?S9, ?T9)

- question 3(beetle, \[blue(beetle), never green(beetle)\])

### check 1 holds(?S9)

- check 1 holds(beetle)

### check 1 fails(?S9)

No answers.

## Calls

### question 1(?A)

- question 1(beetle)

### certain inspect(?B)

- certain inspect(beetle)

### cases:possible(inspect(?C))

- cases:possible(inspect(beetle))

### cases:relevant(inspect(beetle), ?D)

- cases:relevant(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], ?E)

- cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### amounts:upto(1, ?F)

- amounts:upto(1, 1)

### cases:helps(inspect(beetle), ?G)

- cases:helps(inspect(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])
- cases:helps(inspect(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])
- cases:helps(inspect(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])
- cases:helps(inspect(beetle), \[inspect(beetle), never blue(beetle), never glossy(beetle)\])

### cases:settled(inspect(beetle))

No.

### cases:clause(inspect(beetle), \[inspect(beetle)\])

No.

### cases:clause(inspect(beetle), ?H)

- cases:clause(inspect(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(inspect(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])
- cases:clause(inspect(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])
- cases:clause(inspect(beetle), \[inspect(beetle), never blue(beetle), never glossy(beetle)\])

### amounts:upto(3, ?I)

- amounts:upto(3, 1)
- amounts:upto(3, 2)
- amounts:upto(3, 3)

### amounts:upto(2, ?J)

- amounts:upto(2, 1)
- amounts:upto(2, 2)

### cases:settled(never green(beetle))

No.

### cases:clause(never green(beetle), \[never green(beetle)\])

No.

### cases:clause(green(beetle), ?_10)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(never matte(beetle))

No.

### cases:clause(never matte(beetle), \[never matte(beetle)\])

No.

### cases:clause(matte(beetle), ?_10)

- cases:clause(matte(beetle), \[matte(beetle), glossy(beetle)\])

### cases:settled(never glossy(beetle))

No.

### cases:clause(never glossy(beetle), \[never glossy(beetle)\])

No.

### cases:clause(glossy(beetle), ?_10)

- cases:clause(glossy(beetle), \[matte(beetle), glossy(beetle)\])

### cases:settled(never blue(beetle))

No.

### cases:clause(never blue(beetle), \[never blue(beetle)\])

No.

### cases:clause(blue(beetle), ?_10)

- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

### amounts:upto(4, ?L)

- amounts:upto(4, 1)
- amounts:upto(4, 2)
- amounts:upto(4, 3)
- amounts:upto(4, 4)

### amounts:upto(8, ?M)

- amounts:upto(8, 1)
- amounts:upto(8, 2)
- amounts:upto(8, 3)
- amounts:upto(8, 4)
- amounts:upto(8, 5)
- amounts:upto(8, 6)
- amounts:upto(8, 7)
- amounts:upto(8, 8)

### amounts:upto(7, ?N)

- amounts:upto(7, 1)
- amounts:upto(7, 2)
- amounts:upto(7, 3)
- amounts:upto(7, 4)
- amounts:upto(7, 5)
- amounts:upto(7, 6)
- amounts:upto(7, 7)

### amounts:upto(6, ?O)

- amounts:upto(6, 1)
- amounts:upto(6, 2)
- amounts:upto(6, 3)
- amounts:upto(6, 4)
- amounts:upto(6, 5)
- amounts:upto(6, 6)

### amounts:upto(5, ?P)

- amounts:upto(5, 1)
- amounts:upto(5, 2)
- amounts:upto(5, 3)
- amounts:upto(5, 4)
- amounts:upto(5, 5)

### cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], ?Q)

- cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], ?R)

- cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:helps(blue(beetle), ?S)

- cases:helps(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(blue(beetle))

No.

### cases:clause(blue(beetle), \[blue(beetle)\])

No.

### cases:clause(blue(beetle), ?T)

- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(green(beetle))

No.

### cases:clause(green(beetle), \[green(beetle)\])

No.

### cases:clause(never green(beetle), ?_20)

- cases:clause(never green(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(never green(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

### cases:helps(glossy(beetle), ?S)

- cases:helps(glossy(beetle), \[matte(beetle), glossy(beetle)\])

### cases:settled(glossy(beetle))

No.

### cases:clause(glossy(beetle), \[glossy(beetle)\])

No.

### cases:clause(glossy(beetle), ?V)

- cases:clause(glossy(beetle), \[matte(beetle), glossy(beetle)\])

### cases:settled(matte(beetle))

No.

### cases:clause(matte(beetle), \[matte(beetle)\])

No.

### cases:clause(never matte(beetle), ?_22)

- cases:clause(never matte(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(never matte(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

### cases:helps(green(beetle), ?S)

- cases:helps(green(beetle), \[green(beetle), blue(beetle)\])

### cases:clause(green(beetle), ?X)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

### cases:clause(never blue(beetle), ?_24)

- cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])
- cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never glossy(beetle)\])

### cases:helps(matte(beetle), ?S)

- cases:helps(matte(beetle), \[matte(beetle), glossy(beetle)\])

### cases:clause(matte(beetle), ?Z)

- cases:clause(matte(beetle), \[matte(beetle), glossy(beetle)\])

### cases:clause(never glossy(beetle), ?_26)

- cases:clause(never glossy(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])
- cases:clause(never glossy(beetle), \[inspect(beetle), never blue(beetle), never glossy(beetle)\])

### cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?B1)

- cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], ?C1)

- cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], "\[\]")

### cases:helps(never blue(beetle), ?D1)

No answers.

### cases:clause(never blue(beetle), ?E1)

- cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])
- cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never glossy(beetle)\])

### cases:clause(never inspect(beetle), ?_31)

No answers.

### cases:helps(never glossy(beetle), ?D1)

No answers.

### cases:clause(never glossy(beetle), ?G1)

- cases:clause(never glossy(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])
- cases:clause(never glossy(beetle), \[inspect(beetle), never blue(beetle), never glossy(beetle)\])

### cases:helps(never green(beetle), ?D1)

No answers.

### cases:clause(never green(beetle), ?H1)

- cases:clause(never green(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(never green(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

### cases:helps(never matte(beetle), ?D1)

No answers.

### cases:clause(never matte(beetle), ?I1)

- cases:clause(never matte(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(never matte(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

### amounts:upto(0, ?J1)

No answers.

### cases:further("\[\]", \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], "\[\]", ?K1)

- cases:further("\[\]", \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

Yes.

### cases:step(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

Yes.

### cases:clash(\[never inspect(beetle)\])

No.

### cases:branch(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

Yes.

### cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?L1)

- cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:step("\[\]", `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?M1)

- cases:step("\[\]", `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?N1)

- cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?O1)

- cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:step(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?P1)

- cases:step(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:clash(\[green(beetle)\])

No.

### cases:branch(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?Q1)

- cases:branch(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:search(`set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?R1)

- cases:search(`set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:step(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?S1)

- cases:step(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:clash(\[never glossy(beetle), never matte(beetle)\])

No.

### cases:branch(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?T1)

- cases:branch(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:search(`set('c')`, ?U1)

- cases:search(`set('c')`, none)

### cases:step("\[\]", `set('c')`, ?V1)

- cases:step("\[\]", `set('c')`, none)

### cases:record(none, \[never glossy(beetle), never matte(beetle)\], ?W1)

- cases:record(none, \[never glossy(beetle), never matte(beetle)\], none)

### cases:record(none, \[green(beetle)\], ?X1)

- cases:record(none, \[green(beetle)\], none)

### cases:record(none, \[never blue(beetle)\], ?Y1)

- cases:record(none, \[never blue(beetle)\], none)

### cases:otherwise(none, never blue(beetle), `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?Z1)

- cases:otherwise(none, never blue(beetle), `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:branch(\[blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?A2)

- cases:branch(\[blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:search(`set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?B2)

- cases:search(`set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:step(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?C2)

- cases:step(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:branch(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?D2)

- cases:branch(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:record(none, \[blue(beetle)\], ?E2)

- cases:record(none, \[blue(beetle)\], none)

### cases:record(none, \[never inspect(beetle)\], none)

Yes.

### cases:possible(green(?F2))

- cases:possible(green(beetle))

### cases:possible(matte(beetle))

Yes.

### cases:possible(glossy(beetle))

Yes.

### cases:possible(blue(?G2))

- cases:possible(blue(beetle))

### inspect(?H2)

No answers.

### question 2(?I2, ?J2)

No answers.

### `open_case(struct('$md:inspect', K2), L2)`

No answers.

### cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(?M2))

No answers.

### cases:search(`set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(?N2))

No answers.

### cases:step(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(?O2))

No answers.

### cases:branch(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(?P2))

No answers.

### cases:record(none, \[never inspect(beetle)\], cases:open(?Q2))

No answers.

### question 3(?R2, ?S2)

- question 3(beetle, \[blue(beetle), never green(beetle)\])

### `open_case(struct('$md:green', T2), U2)`

- `open_case(struct('$md:green', 'beetle'), [struct('$md:blue', 'beetle'), never(struct('$md:green', 'beetle'))])`

### cases:relevant(green(beetle), ?V2)

- cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[green(beetle)\], \[never green(beetle)\], ?W2)

- cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?X2)

- cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], ?Y2)

- cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], "\[\]")

### cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle)\], "\[\]", ?Z2)

- cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(?A3))

- cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(\[never green(beetle), blue(beetle)\]))

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(?B3))

- cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(\[never green(beetle), blue(beetle)\]))

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(?C3))

- cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(\[never green(beetle), blue(beetle)\]))

### cases:clash(\[never green(beetle)\])

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(?D3))

- cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(\[never green(beetle), blue(beetle)\]))

### cases:search(`set(c(struct('$md:blue', 'beetle')))`, ?E3)

- cases:search(`set(c(struct('$md:blue', 'beetle')))`, cases:open(\[blue(beetle)\]))

### cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, ?F3)

- cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, cases:open(\[blue(beetle)\]))

### cases:clash(\[blue(beetle)\])

No.

### cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, ?G3)

- cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, cases:open(\[blue(beetle)\]))

### cases:search(set, ?H3)

- cases:search(set, cases:open("\[\]"))

### cases:step("\[\]", set, ?I3)

- cases:step("\[\]", set, cases:open("\[\]"))

### cases:record(cases:open("\[\]"), \[blue(beetle)\], ?J3)

- cases:record(cases:open("\[\]"), \[blue(beetle)\], cases:open(\[blue(beetle)\]))

### cases:record(cases:open(\[blue(beetle)\]), \[never green(beetle)\], cases:open(?K3))

- cases:record(cases:open(\[blue(beetle)\]), \[never green(beetle)\], cases:open(\[never green(beetle), blue(beetle)\]))

### cases:shown(\[never green(beetle), blue(beetle)\], ?L3)

- cases:shown(\[never green(beetle), blue(beetle)\], \[blue(beetle), never green(beetle)\])

### cases:settled(never inspect(beetle))

No.

### cases:clause(never inspect(beetle), \[never inspect(beetle)\])

No.

### cases:completed("\[\]", \[never green(beetle), blue(beetle)\], ?M3)

- cases:completed("\[\]", \[never green(beetle), blue(beetle)\], \[blue(beetle), never green(beetle)\])

### check 1 holds(?N3)

- check 1 holds(beetle)

### certain inspect(beetle)

Yes.

### cases:possible(inspect(beetle))

Yes.

### certain green(beetle)

No.

### cases:possible(green(beetle))

Yes.

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:record(cases:open(\[blue(beetle)\]), \[never green(beetle)\], none)

No.

### certain matte(beetle)

No.

### cases:relevant(matte(beetle), ?O3)

- cases:relevant(matte(beetle), \[\[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[matte(beetle)\], \[never matte(beetle)\], ?P3)

- cases:gather(\[matte(beetle)\], \[never matte(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

### cases:further(\[never glossy(beetle)\], \[never matte(beetle), matte(beetle)\], \[\[matte(beetle), glossy(beetle)\]\], ?Q3)

- cases:further(\[never glossy(beetle)\], \[never matte(beetle), matte(beetle)\], \[\[matte(beetle), glossy(beetle)\]\], \[\[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[never glossy(beetle)\], \[never matte(beetle), matte(beetle)\], ?R3)

- cases:gather(\[never glossy(beetle)\], \[never matte(beetle), matte(beetle)\], "\[\]")

### cases:further("\[\]", \[never matte(beetle), matte(beetle), never glossy(beetle)\], "\[\]", ?S3)

- cases:further("\[\]", \[never matte(beetle), matte(beetle), never glossy(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

No.

### cases:step(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

No.

### cases:clash(\[never matte(beetle)\])

No.

### cases:branch(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

No.

### cases:search(`set(c(struct('$md:glossy', 'beetle')))`, ?T3)

- cases:search(`set(c(struct('$md:glossy', 'beetle')))`, cases:open(\[glossy(beetle)\]))

### cases:step(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, ?U3)

- cases:step(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, cases:open(\[glossy(beetle)\]))

### cases:clash(\[glossy(beetle)\])

No.

### cases:branch(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, ?V3)

- cases:branch(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, cases:open(\[glossy(beetle)\]))

### cases:record(cases:open("\[\]"), \[glossy(beetle)\], ?W3)

- cases:record(cases:open("\[\]"), \[glossy(beetle)\], cases:open(\[glossy(beetle)\]))

### cases:record(cases:open(\[glossy(beetle)\]), \[never matte(beetle)\], none)

No.

### check 1 fails(?X3)

No answers.

### check 1 holds(beetle)

Yes.
