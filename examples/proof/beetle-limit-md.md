# Proof in Logic Markdown

## Answers

### certain inspect(?car)

No answers.

### open inspect(?car)

- open inspect(beetle): blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)

## Check results

### car(?car)

- [x] car(beetle)

## Steps

### cases:possible(green(beetle))

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:possible(blue(beetle))

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:possible(matte(beetle))

Clause 3, line 21:

?car = beetle

- car(beetle)

### cases:possible(glossy(beetle))

Clause 3, line 21:

?car = beetle

- car(beetle)

### cases:possible(inspect(beetle))

Clause 19, line 27:

?car = beetle

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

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

Clause 19, line 27:

?car = beetle

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(never green(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])

Clause 19, line 27:

?car = beetle

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(never matte(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])

Clause 19, line 27:

?car = beetle

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(inspect(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Clause 20, line 32:

?car = beetle

- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(never green(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Clause 20, line 32:

?car = beetle

- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(never glossy(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Clause 20, line 32:

?car = beetle

- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(inspect(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Clause 21, line 37:

?car = beetle

- cases:possible(blue(beetle))
- cases:possible(matte(beetle))

### cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Clause 21, line 37:

?car = beetle

- cases:possible(blue(beetle))
- cases:possible(matte(beetle))

### cases:clause(never matte(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Clause 21, line 37:

?car = beetle

- cases:possible(blue(beetle))
- cases:possible(matte(beetle))

### question 2(beetle, \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\])

Clause 9, line 45:

?car = beetle, `V1` = \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\]

- open inspect(beetle)

### open inspect(beetle)

Clause 57:

`A` = inspect(beetle), `Case` = \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\], `Cs` = \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `Ls` = \[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]

- cases:possible(inspect(beetle))
- cases:relevant(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(\[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]))
- cases:shown(\[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\], \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\])

### cases:relevant(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 39:

`L` = inspect(beetle), `Cs` = \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `M` = never inspect(beetle), `_#0` = ?A

- `once(or(unify(struct('$md:inspect', 'beetle'), never(never(struct('$md:inspect', 'beetle')))), and(not_unify(struct('$md:inspect', 'beetle'), never(A)), unify(never(struct('$md:inspect', 'beetle')), never(struct('$md:inspect', 'beetle'))))))`
- cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 40:

`Ls` = \[inspect(beetle)\], `Seen` = \[never inspect(beetle)\], `Cs` = \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `All` = `all(struct('$md:inspect', 'beetle'))`, `Old` = `old(never(struct('$md:inspect', 'beetle')))`, `C` = ?B, `_#0` = ?C, `Arity90` = ?D, `I` = ?E, `L` = ?F, `D` = ?G, `_#1` = ?H, `Arity91` = ?I, `J` = ?J, `K` = ?K, `_#2` = ?L, `Arity92` = ?M, `H` = ?N, `S` = ?O, `Cs0` = \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], `All93` = `all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`, `Item96` = ?P, `_#3` = ?Q, `Arity98` = ?R, `I94` = ?S, `H95` = ?T, `Before97` = ?U, `New` = \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], `Set` = `set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`, `_#4` = ?V, `Arity99` = ?W, `_#5` = ?X, `Arity100` = ?Y, `Next` = \[never inspect(beetle), inspect(beetle)\], `Met` = `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'))`, `M` = ?Z, `_#6` = ?A1, `Arity101` = ?B1, `_#7` = ?C1, `Arity102` = ?D1, `_#8` = ?E1, `_#9` = ?F1, `Arity104` = ?G1, `I103` = ?H1, `Item103` = ?I1, `Ms0` = \[blue(beetle), glossy(beetle), green(beetle), green(beetle), matte(beetle), matte(beetle)\], `All105` = `all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:matte', 'beetle'))`, `Item108` = ?J1, `_#10` = ?K1, `Arity110` = ?L1, `I106` = ?M1, `H107` = ?N1, `Before109` = ?O1, `Ms` = \[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\]

- `univ(all(struct('$md:inspect', 'beetle')), ['all', struct('$md:inspect', 'beetle')])`
- `univ(old(never(struct('$md:inspect', 'beetle'))), ['old', never(struct('$md:inspect', 'beetle'))])`
- `findall_sorted(B, and(functor(all(struct('$md:inspect', 'beetle')), C, D), struct('amounts:upto', D, E), arg(E, all(struct('$md:inspect', 'beetle')), F), struct('cases:helps', F, B), univ(G, ['c', ...B]), findall(1, and(functor(G, H, I), struct('amounts:upto', I, J), arg(J, G, K), functor(old(never(struct('$md:inspect', 'beetle'))), L, M), struct('amounts:upto', M, N), arg(N, old(never(struct('$md:inspect', 'beetle'))), O), identical(K, O)), [])), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ(all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['all', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `findall(P, and(functor(all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), Q, R), struct('amounts:upto', R, S), arg(S, all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), P), once(or(eq(S, 1), and(is(T, sub(S, 1)), arg(T, all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), U), not_identical(P, U))))), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['set', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `findall(F, or(and(functor(old(never(struct('$md:inspect', 'beetle'))), V, W), struct('amounts:upto', W, E), arg(E, old(never(struct('$md:inspect', 'beetle'))), F)), and(functor(all(struct('$md:inspect', 'beetle')), X, Y), struct('amounts:upto', Y, E), arg(E, all(struct('$md:inspect', 'beetle')), F))), [never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')])`
- `univ(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), ['met', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')])`
- `findall_sorted(Z, and(functor(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), A1, B1), struct('amounts:upto', B1, E), arg(E, set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), B), univ(G, ['c', ...B]), functor(G, C1, D1), struct('amounts:upto', D1, J), arg(J, G, K), once(or(unify(K, never(Z)), and(not_unify(K, never(E1)), unify(Z, never(K))))), findall(1, and(functor(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), F1, G1), struct('amounts:upto', G1, H1), arg(H1, met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), I1), identical(I1, Z)), [])), [struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:matte', 'beetle')])`
- `univ(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:matte', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:matte', 'beetle')])`
- `findall(J1, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:matte', 'beetle')), K1, L1), struct('amounts:upto', L1, M1), arg(M1, all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:matte', 'beetle')), J1), once(or(eq(M1, 1), and(is(N1, sub(M1, 1)), arg(N1, all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:matte', 'beetle')), O1), not_identical(J1, O1))))), [struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 42:

`L` = blue(beetle), `Ls` = \[glossy(beetle), green(beetle), matte(beetle)\], `Seen` = \[never inspect(beetle), inspect(beetle)\], `New` = \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], `Cs` = \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `Rest` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `Set` = `set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`, `More` = `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')])`, `C` = ?P1, `_#0` = ?Q1, `Arity111` = ?R1, `I` = ?S1, `_#1` = ?T1, `Arity112` = ?U1

- cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- `univ(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['set', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `findall(P1, or(and(functor(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), P1)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), P1))), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`

### cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 40:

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

Clause 42:

`L` = never blue(beetle), `Ls` = \[never glossy(beetle), never green(beetle), never matte(beetle)\], `Seen` = \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], `New` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')])`, `More` = more, `C` = ?J3, `_#0` = ?K3, `Arity111` = ?L3, `I` = ?M3, `_#1` = ?N3, `Arity112` = ?O3

- cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `univ('more', ['more'])`
- `findall(J3, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), J3)), and(functor('more', N3, O3), struct('amounts:upto', O3, M3), arg(M3, 'more', J3))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`

### cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], "\[\]")

Clause 40:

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

### cases:shown(\[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\], \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\])

Clause 59:

`Ls` = \[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\], `Case` = \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\], `Old` = `old(never(struct('$md:inspect', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle')))`, `K` = ?D5, `_#0` = ?E5, `Arity136` = ?F5, `I` = ?G5, `L` = ?H5, `M` = ?I5, `_#1` = ?J5, `C` = ?K5, `D` = ?L5, `_#2` = ?M5, `Arity137` = ?N5, `J` = ?O5, `_#3` = ?P5, `Arity139` = ?Q5, `I138` = ?R5, `Item138` = ?S5, `_#4` = ?T5, `Arity140` = ?U5, `H` = ?V5, `N` = ?W5, `P` = ?X5, `_#5` = ?Y5, `_#6` = ?Z5, `Arity142` = ?A6, `I141` = ?B6, `Item141` = ?C6, `Ks0` = "\[\]", `All143` = all, `Item146` = ?D6, `_#7` = ?E6, `Arity148` = ?F6, `I144` = ?G6, `H145` = ?H6, `Before147` = ?I6, `Ks` = "\[\]"

- `univ(old(never(struct('$md:inspect', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), ['old', never(struct('$md:inspect', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))])`
- `findall_sorted(D5, and(functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), E5, F5), struct('amounts:upto', F5, G5), arg(G5, old(never(struct('$md:inspect', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), H5), once(or(unify(H5, never(I5)), and(not_unify(H5, never(J5)), unify(I5, never(H5))))), struct('cases:clause', I5, K5), univ(L5, ['c', ...K5]), functor(L5, M5, N5), struct('amounts:upto', N5, O5), arg(O5, L5, D5), findall(1, and(functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), P5, Q5), struct('amounts:upto', Q5, R5), arg(R5, old(never(struct('$md:inspect', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), S5), identical(S5, D5)), []), findall(1, and(functor(L5, T5, U5), struct('amounts:upto', U5, V5), arg(V5, L5, W5), not_identical(W5, D5), once(or(unify(W5, never(X5)), and(not_unify(W5, never(Y5)), unify(X5, never(W5))))), findall(1, and(functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), Z5, A6), struct('amounts:upto', A6, B6), arg(B6, old(never(struct('$md:inspect', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), C6), identical(C6, X5)), []), not(struct('cases:settled', X5))), [])), [])`
- `univ('all', ['all'])`
- `findall(D6, and(functor('all', E6, F6), struct('amounts:upto', F6, G6), arg(G6, 'all', D6), once(or(eq(G6, 1), and(is(H6, sub(G6, 1)), arg(H6, 'all', I6), not_identical(D6, I6))))), [])`
- cases:completed("\[\]", \[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\], \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\])

### check 1 holds(beetle)

Clause 11, line 51:

?car = beetle

- car(beetle)
- not certain inspect(beetle)
- not certain never inspect(beetle)

## Derived facts

### question 1(?J6)

No answers.

### cases:possible(?J6)

- cases:possible(green(beetle))
- cases:possible(blue(beetle))
- cases:possible(matte(beetle))
- cases:possible(glossy(beetle))
- cases:possible(inspect(beetle))

### cases:clause(?J6, ?K6)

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

### inspect(?J6)

No answers.

### cases:denial(?J6)

No answers.

### question 2(?J6, ?K6)

- question 2(beetle, \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\])

### check 1 holds(?J6)

- check 1 holds(beetle)

### check 1 fails(?J6)

No answers.

## Calls

### question 1(?A)

No answers.

### certain inspect(?B)

No answers.

### cases:possible(inspect(?C))

- cases:possible(inspect(beetle))

### cases:relevant(inspect(beetle), ?D)

- cases:relevant(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], ?E)

- cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### amounts:upto(1, ?F)

- amounts:upto(1, 1)

### cases:helps(inspect(beetle), ?G)

- cases:helps(inspect(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])
- cases:helps(inspect(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])
- cases:helps(inspect(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

### cases:settled(inspect(beetle))

No.

### cases:clause(inspect(beetle), \[inspect(beetle)\])

No.

### cases:clause(inspect(beetle), ?H)

- cases:clause(inspect(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(inspect(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])
- cases:clause(inspect(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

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

### amounts:upto(6, ?L)

- amounts:upto(6, 1)
- amounts:upto(6, 2)
- amounts:upto(6, 3)
- amounts:upto(6, 4)
- amounts:upto(6, 5)
- amounts:upto(6, 6)

### amounts:upto(5, ?M)

- amounts:upto(5, 1)
- amounts:upto(5, 2)
- amounts:upto(5, 3)
- amounts:upto(5, 4)
- amounts:upto(5, 5)

### amounts:upto(4, ?N)

- amounts:upto(4, 1)
- amounts:upto(4, 2)
- amounts:upto(4, 3)
- amounts:upto(4, 4)

### cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], ?O)

- cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], ?P)

- cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:helps(blue(beetle), ?Q)

- cases:helps(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(blue(beetle))

No.

### cases:clause(blue(beetle), \[blue(beetle)\])

No.

### cases:clause(blue(beetle), ?R)

- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(green(beetle))

No.

### cases:clause(green(beetle), \[green(beetle)\])

No.

### cases:clause(never green(beetle), ?_18)

- cases:clause(never green(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(never green(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

### cases:helps(glossy(beetle), ?Q)

- cases:helps(glossy(beetle), \[matte(beetle), glossy(beetle)\])

### cases:settled(glossy(beetle))

No.

### cases:clause(glossy(beetle), \[glossy(beetle)\])

No.

### cases:clause(glossy(beetle), ?T)

- cases:clause(glossy(beetle), \[matte(beetle), glossy(beetle)\])

### cases:settled(matte(beetle))

No.

### cases:clause(matte(beetle), \[matte(beetle)\])

No.

### cases:clause(never matte(beetle), ?_20)

- cases:clause(never matte(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(never matte(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

### cases:helps(green(beetle), ?Q)

- cases:helps(green(beetle), \[green(beetle), blue(beetle)\])

### cases:clause(green(beetle), ?V)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

### cases:clause(never blue(beetle), ?_22)

- cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

### cases:helps(matte(beetle), ?Q)

- cases:helps(matte(beetle), \[matte(beetle), glossy(beetle)\])

### cases:clause(matte(beetle), ?X)

- cases:clause(matte(beetle), \[matte(beetle), glossy(beetle)\])

### cases:clause(never glossy(beetle), ?_24)

- cases:clause(never glossy(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

### cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?Z)

- cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], ?A1)

- cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], "\[\]")

### cases:helps(never blue(beetle), ?B1)

No answers.

### cases:clause(never blue(beetle), ?C1)

- cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

### cases:clause(never inspect(beetle), ?_29)

No answers.

### cases:helps(never glossy(beetle), ?B1)

No answers.

### cases:clause(never glossy(beetle), ?E1)

- cases:clause(never glossy(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

### cases:helps(never green(beetle), ?B1)

No answers.

### cases:clause(never green(beetle), ?F1)

- cases:clause(never green(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(never green(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

### cases:helps(never matte(beetle), ?B1)

No answers.

### cases:clause(never matte(beetle), ?G1)

- cases:clause(never matte(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(never matte(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

### amounts:upto(0, ?H1)

No answers.

### cases:further("\[\]", \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], "\[\]", ?I1)

- cases:further("\[\]", \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

No.

### cases:step(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

No.

### cases:clash(\[never inspect(beetle)\])

No.

### cases:branch(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

No.

### cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?J1)

- cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]))

### cases:step("\[\]", `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?K1)

- cases:step("\[\]", `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]))

### cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?L1)

- cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?M1)

- cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:step(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?N1)

- cases:step(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:clash(\[green(beetle)\])

No.

### cases:branch(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?O1)

- cases:branch(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:search(`set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?P1)

- cases:search(`set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:step(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?Q1)

- cases:step(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:clash(\[never glossy(beetle), never matte(beetle)\])

No.

### cases:branch(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?R1)

- cases:branch(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:search(`set('c')`, ?S1)

- cases:search(`set('c')`, none)

### cases:step("\[\]", `set('c')`, ?T1)

- cases:step("\[\]", `set('c')`, none)

### cases:record(none, \[never glossy(beetle), never matte(beetle)\], ?U1)

- cases:record(none, \[never glossy(beetle), never matte(beetle)\], none)

### cases:record(none, \[green(beetle)\], ?V1)

- cases:record(none, \[green(beetle)\], none)

### cases:record(none, \[never blue(beetle)\], ?W1)

- cases:record(none, \[never blue(beetle)\], none)

### cases:otherwise(none, never blue(beetle), `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?X1)

- cases:otherwise(none, never blue(beetle), `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]))

### cases:branch(\[blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?Y1)

- cases:branch(\[blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]))

### cases:search(`set(c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?Z1)

- cases:search(`set(c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[never matte(beetle), glossy(beetle), never green(beetle)\]))

### cases:step(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?A2)

- cases:step(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[never matte(beetle), glossy(beetle), never green(beetle)\]))

### cases:clash(\[never matte(beetle)\])

No.

### cases:branch(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?B2)

- cases:branch(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[never matte(beetle), glossy(beetle), never green(beetle)\]))

### cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:glossy', 'beetle')))`, ?C2)

- cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:glossy', 'beetle')))`, cases:open(\[glossy(beetle), never green(beetle)\]))

### cases:step(\[glossy(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:glossy', 'beetle')))`, ?D2)

- cases:step(\[glossy(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:glossy', 'beetle')))`, cases:open(\[glossy(beetle), never green(beetle)\]))

### cases:clash(\[glossy(beetle)\])

No.

### cases:branch(\[glossy(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:glossy', 'beetle')))`, ?E2)

- cases:branch(\[glossy(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:glossy', 'beetle')))`, cases:open(\[glossy(beetle), never green(beetle)\]))

### cases:search(`set(c(never(struct('$md:green', 'beetle'))))`, ?F2)

- cases:search(`set(c(never(struct('$md:green', 'beetle'))))`, cases:open(\[never green(beetle)\]))

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))))`, ?G2)

- cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))))`, cases:open(\[never green(beetle)\]))

### cases:clash(\[never green(beetle)\])

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))))`, ?H2)

- cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))))`, cases:open(\[never green(beetle)\]))

### cases:search(set, ?I2)

- cases:search(set, cases:open("\[\]"))

### cases:step("\[\]", set, ?J2)

- cases:step("\[\]", set, cases:open("\[\]"))

### cases:record(cases:open("\[\]"), \[never green(beetle)\], ?K2)

- cases:record(cases:open("\[\]"), \[never green(beetle)\], cases:open(\[never green(beetle)\]))

### cases:record(cases:open(\[never green(beetle)\]), \[glossy(beetle)\], ?L2)

- cases:record(cases:open(\[never green(beetle)\]), \[glossy(beetle)\], cases:open(\[glossy(beetle), never green(beetle)\]))

### cases:record(cases:open(\[glossy(beetle), never green(beetle)\]), \[never matte(beetle)\], ?M2)

- cases:record(cases:open(\[glossy(beetle), never green(beetle)\]), \[never matte(beetle)\], cases:open(\[never matte(beetle), glossy(beetle), never green(beetle)\]))

### cases:record(cases:open(\[never matte(beetle), glossy(beetle), never green(beetle)\]), \[blue(beetle)\], ?N2)

- cases:record(cases:open(\[never matte(beetle), glossy(beetle), never green(beetle)\]), \[blue(beetle)\], cases:open(\[blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]))

### cases:record(cases:open(\[blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]), \[never inspect(beetle)\], none)

No.

### cases:possible(green(?O2))

- cases:possible(green(beetle))

### cases:possible(matte(beetle))

Yes.

### cases:possible(glossy(beetle))

Yes.

### cases:possible(blue(?P2))

- cases:possible(blue(beetle))

### inspect(?Q2)

No answers.

### question 2(?R2, ?S2)

- question 2(beetle, \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\])

### `open_case(struct('$md:inspect', T2), U2)`

- `open_case(struct('$md:inspect', 'beetle'), [struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:matte', 'beetle'))])`

### cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(?V2))

- cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(\[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]))

### cases:search(`set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(?W2))

- cases:search(`set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]))

### cases:step(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(?X2))

- cases:step(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]))

### cases:branch(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(?Y2))

- cases:branch(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]))

### cases:record(cases:open(\[blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]), \[never inspect(beetle)\], cases:open(?Z2))

- cases:record(cases:open(\[blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]), \[never inspect(beetle)\], cases:open(\[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]))

### cases:shown(\[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\], ?A3)

- cases:shown(\[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\], \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\])

### cases:completed("\[\]", \[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\], ?B3)

- cases:completed("\[\]", \[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\], \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\])

### check 1 holds(?C3)

- check 1 holds(beetle)

### certain inspect(beetle)

No.

### cases:possible(inspect(beetle))

Yes.

### certain never inspect(beetle)

No.

### cases:possible(never inspect(beetle))

No.

### cases:relevant(never inspect(beetle), ?D3)

- cases:relevant(never inspect(beetle), "\[\]")

### cases:gather(\[never inspect(beetle)\], \[inspect(beetle)\], ?E3)

- cases:gather(\[never inspect(beetle)\], \[inspect(beetle)\], "\[\]")

### cases:helps(never inspect(beetle), ?F3)

No answers.

### cases:settled(never inspect(beetle))

No.

### cases:clause(never inspect(beetle), \[never inspect(beetle)\])

No.

### cases:clause(never inspect(beetle), ?G3)

No answers.

### cases:further("\[\]", \[inspect(beetle), never inspect(beetle)\], "\[\]", ?H3)

- cases:further("\[\]", \[inspect(beetle), never inspect(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[inspect(beetle)\]\], none)

No.

### cases:search(`set(c(struct('$md:inspect', 'beetle')))`, none)

No.

### cases:step(\[inspect(beetle)\], `set(c(struct('$md:inspect', 'beetle')))`, none)

No.

### cases:clash(\[inspect(beetle)\])

No.

### cases:branch(\[inspect(beetle)\], `set(c(struct('$md:inspect', 'beetle')))`, none)

No.

### cases:record(cases:open("\[\]"), \[inspect(beetle)\], none)

No.

### check 1 fails(?I3)

No answers.

### check 1 holds(beetle)

Yes.

### `open_case(struct('$md:inspect', 'beetle'), _87)`

- `open_case(struct('$md:inspect', 'beetle'), [struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:matte', 'beetle'))])`

### certain green(beetle)

No.

### cases:possible(green(beetle))

Yes.

### cases:relevant(green(beetle), ?K3)

- cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[green(beetle)\], \[never green(beetle)\], ?L3)

- cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?M3)

- cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], ?N3)

- cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], "\[\]")

### cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle)\], "\[\]", ?O3)

- cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:search(`set(c(struct('$md:blue', 'beetle')))`, ?P3)

- cases:search(`set(c(struct('$md:blue', 'beetle')))`, cases:open(\[blue(beetle)\]))

### cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, ?Q3)

- cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, cases:open(\[blue(beetle)\]))

### cases:clash(\[blue(beetle)\])

No.

### cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, ?R3)

- cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, cases:open(\[blue(beetle)\]))

### cases:record(cases:open("\[\]"), \[blue(beetle)\], ?S3)

- cases:record(cases:open("\[\]"), \[blue(beetle)\], cases:open(\[blue(beetle)\]))

### cases:record(cases:open(\[blue(beetle)\]), \[never green(beetle)\], none)

No.

### certain matte(beetle)

No.

### cases:relevant(matte(beetle), ?T3)

- cases:relevant(matte(beetle), \[\[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[matte(beetle)\], \[never matte(beetle)\], ?U3)

- cases:gather(\[matte(beetle)\], \[never matte(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

### cases:further(\[never glossy(beetle)\], \[never matte(beetle), matte(beetle)\], \[\[matte(beetle), glossy(beetle)\]\], ?V3)

- cases:further(\[never glossy(beetle)\], \[never matte(beetle), matte(beetle)\], \[\[matte(beetle), glossy(beetle)\]\], \[\[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[never glossy(beetle)\], \[never matte(beetle), matte(beetle)\], ?W3)

- cases:gather(\[never glossy(beetle)\], \[never matte(beetle), matte(beetle)\], "\[\]")

### cases:further("\[\]", \[never matte(beetle), matte(beetle), never glossy(beetle)\], "\[\]", ?X3)

- cases:further("\[\]", \[never matte(beetle), matte(beetle), never glossy(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

No.

### cases:step(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

No.

### cases:branch(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

No.

### cases:search(`set(c(struct('$md:glossy', 'beetle')))`, ?Y3)

- cases:search(`set(c(struct('$md:glossy', 'beetle')))`, cases:open(\[glossy(beetle)\]))

### cases:step(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, ?Z3)

- cases:step(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, cases:open(\[glossy(beetle)\]))

### cases:branch(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, ?A4)

- cases:branch(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, cases:open(\[glossy(beetle)\]))

### cases:record(cases:open("\[\]"), \[glossy(beetle)\], ?B4)

- cases:record(cases:open("\[\]"), \[glossy(beetle)\], cases:open(\[glossy(beetle)\]))

### cases:record(cases:open(\[glossy(beetle)\]), \[never matte(beetle)\], none)

No.
