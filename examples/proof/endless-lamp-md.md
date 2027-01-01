# Proof in Logic Markdown

## Answers

### lampAfter(?number, ?state)

- lampAfter(7, on)
- lampAfter(1000000000000000000000000000001, on)
- lampAfter(1000000, off)

### certain never endless(?task)

- certain never endless(pressing)
- certain never endless(running)

### open stops(?task)

- open stops(counting): endless(counting), never stops(counting)

## Check results

### lampAfter(?number, ?state)

- [x] lampAfter(7, on)
- [x] lampAfter(1000000000000000000000000000001, on)
- [x] lampAfter(1000000, off)

## Steps

### question 1(7, on)

Clause 21, line 99:

?number = 7, ?state = on

- lampAfter(7, on)

### lampAfter(7, on)

Clause 12, line 40:

?number = 7

- presses(7)
- ?number must be a number
- 2 \* floor(7 / 2) \!= 7

### question 1(1000000000000000000000000000001, on)

Clause 21, line 99:

?number = 1000000000000000000000000000001, ?state = on

- lampAfter(1000000000000000000000000000001, on)

### lampAfter(1000000000000000000000000000001, on)

Clause 12, line 40:

?number = 1000000000000000000000000000001

- presses(1000000000000000000000000000001)
- ?number must be a number
- 2 \* floor(1000000000000000000000000000001 / 2) \!= 1000000000000000000000000000001

### question 1(1000000, off)

Clause 21, line 99:

?number = 1000000, ?state = off

- lampAfter(1000000, off)

### lampAfter(1000000, off)

Clause 13, line 45:

?number = 1000000

- presses(1000000)
- ?number must be a number
- 2 \* floor(1000000 / 2) = 1000000

### question 2(pressing)

Clause 23, line 100:

?task = pressing

- certain never endless(pressing)

### certain never endless(pressing)

Clause 247:

`A` = endless(pressing), `Cs` = \[\[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\]

- cases:possible(endless(pressing))
- cases:relevant(never endless(pressing), \[\[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])
- cases:solve(\[\[endless(pressing)\], \[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\], none)

### cases:possible(endless(pressing))

Clause 14, line 52:

?task = pressing, ?state = on, ?next = off

- turns(pressing, on, off)

### cases:relevant(never endless(pressing), \[\[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

Clause 230:

`L` = never endless(pressing), `Cs` = \[\[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\], `M` = endless(pressing), `_#0` = ?A

- `once(or(unify(never(struct('$md:endless', 'pressing')), never(struct('$md:endless', 'pressing'))), and(not_unify(never(struct('$md:endless', 'pressing')), never(A)), unify(struct('$md:endless', 'pressing'), never(never(struct('$md:endless', 'pressing')))))))`
- cases:gather(\[never endless(pressing)\], \[endless(pressing)\], \[\[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

### cases:gather(\[never endless(pressing)\], \[endless(pressing)\], \[\[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

Clause 231:

`Ls` = \[never endless(pressing)\], `Seen` = \[endless(pressing)\], `Cs` = \[\[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\], `All` = `all(never(struct('$md:endless', 'pressing')))`, `Old` = `old(struct('$md:endless', 'pressing'))`, `C` = ?B, `_#0` = ?C, `Arity90` = ?D, `I` = ?E, `L` = ?F, `D` = ?G, `_#1` = ?H, `Arity91` = ?I, `J` = ?J, `K` = ?K, `_#2` = ?L, `Arity92` = ?M, `H` = ?N, `S` = ?O, `Cs0` = \[\[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\]\], `All93` = `all([never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))])`, `Item96` = ?P, `_#3` = ?Q, `Arity98` = ?R, `I94` = ?S, `H95` = ?T, `Before97` = ?U, `New` = \[\[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\]\], `Set` = `set([never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))])`, `_#4` = ?V, `Arity99` = ?W, `_#5` = ?X, `Arity100` = ?Y, `Next` = \[endless(pressing), never endless(pressing)\], `Met` = `met(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')))`, `M` = ?Z, `_#6` = ?A1, `Arity101` = ?B1, `_#7` = ?C1, `Arity102` = ?D1, `_#8` = ?E1, `_#9` = ?F1, `Arity104` = ?G1, `I103` = ?H1, `Item103` = ?I1, `Ms0` = \[stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], `All105` = `all(struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))`, `Item108` = ?J1, `_#10` = ?K1, `Arity110` = ?L1, `I106` = ?M1, `H107` = ?N1, `Before109` = ?O1, `Ms` = \[stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\]

- `univ(all(never(struct('$md:endless', 'pressing'))), ['all', never(struct('$md:endless', 'pressing'))])`
- `univ(old(struct('$md:endless', 'pressing')), ['old', struct('$md:endless', 'pressing')])`
- `findall_sorted(B, and(functor(all(never(struct('$md:endless', 'pressing'))), C, D), struct('amounts:upto', D, E), arg(E, all(never(struct('$md:endless', 'pressing'))), F), struct('cases:helps', F, B), univ(G, ['c', ...B]), findall(1, and(functor(G, H, I), struct('amounts:upto', I, J), arg(J, G, K), functor(old(struct('$md:endless', 'pressing')), L, M), struct('amounts:upto', M, N), arg(N, old(struct('$md:endless', 'pressing')), O), identical(K, O)), [])), [[never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))]])`
- `univ(all([never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))]), ['all', [never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))]])`
- `findall(P, and(functor(all([never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))]), Q, R), struct('amounts:upto', R, S), arg(S, all([never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))]), P), once(or(eq(S, 1), and(is(T, sub(S, 1)), arg(T, all([never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))]), U), not_identical(P, U))))), [[never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))]])`
- `univ(set([never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))]), ['set', [never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))]])`
- `findall(F, or(and(functor(old(struct('$md:endless', 'pressing')), V, W), struct('amounts:upto', W, E), arg(E, old(struct('$md:endless', 'pressing')), F)), and(functor(all(never(struct('$md:endless', 'pressing'))), X, Y), struct('amounts:upto', Y, E), arg(E, all(never(struct('$md:endless', 'pressing'))), F))), [struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing'))])`
- `univ(met(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing'))), ['met', struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing'))])`
- `findall_sorted(Z, and(functor(set([never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))]), A1, B1), struct('amounts:upto', B1, E), arg(E, set([never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))]), B), univ(G, ['c', ...B]), functor(G, C1, D1), struct('amounts:upto', D1, J), arg(J, G, K), once(or(unify(K, never(Z)), and(not_unify(K, never(E1)), unify(Z, never(K))))), findall(1, and(functor(met(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing'))), F1, G1), struct('amounts:upto', G1, H1), arg(H1, met(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing'))), I1), identical(I1, Z)), [])), [struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')])`
- `univ(all(struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), ['all', struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')])`
- `findall(J1, and(functor(all(struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), K1, L1), struct('amounts:upto', L1, M1), arg(M1, all(struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), J1), once(or(eq(M1, 1), and(is(N1, sub(M1, 1)), arg(N1, all(struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), O1), not_identical(J1, O1))))), [struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')])`
- cases:further(\[stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[endless(pressing), never endless(pressing)\], \[\[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\]\], \[\[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

### cases:further(\[stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[endless(pressing), never endless(pressing)\], \[\[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\]\], \[\[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

Clause 233:

`L` = stops(pressing), `Ls` = \[never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], `Seen` = \[endless(pressing), never endless(pressing)\], `New` = \[\[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\]\], `Cs` = \[\[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\], `Rest` = \[\[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\], `Set` = `set([never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))])`, `More` = `more([never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))], [struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')])`, `C` = ?P1, `_#0` = ?Q1, `Arity111` = ?R1, `I` = ?S1, `_#1` = ?T1, `Arity112` = ?U1

- cases:gather(\[stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[endless(pressing), never endless(pressing)\], \[\[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])
- `univ(set([never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))]), ['set', [never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))]])`
- `univ(more([never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))], [struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]), ['more', [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))], [struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]])`
- `findall(P1, or(and(functor(set([never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))]), P1)), and(functor(more([never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))], [struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))], [struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]), P1))), [[never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))], [struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]])`

### cases:gather(\[stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[endless(pressing), never endless(pressing)\], \[\[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

Clause 231:

`Ls` = \[stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], `Seen` = \[endless(pressing), never endless(pressing)\], `Cs` = \[\[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\], `All` = `all(struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))`, `Old` = `old(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')))`, `C` = ?V1, `_#0` = ?W1, `Arity90` = ?X1, `I` = ?Y1, `L` = ?Z1, `D` = ?A2, `_#1` = ?B2, `Arity91` = ?C2, `J` = ?D2, `K` = ?E2, `_#2` = ?F2, `Arity92` = ?G2, `H` = ?H2, `S` = ?I2, `Cs0` = \[\[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\]\], `All93` = `all([never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))])`, `Item96` = ?J2, `_#3` = ?K2, `Arity98` = ?L2, `I94` = ?M2, `H95` = ?N2, `Before97` = ?O2, `New` = \[\[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\]\], `Set` = `set([never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))])`, `_#4` = ?P2, `Arity99` = ?Q2, `_#5` = ?R2, `Arity100` = ?S2, `Next` = \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], `Met` = `met(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))`, `M` = ?T2, `_#6` = ?U2, `Arity101` = ?V2, `_#7` = ?W2, `Arity102` = ?X2, `_#8` = ?Y2, `_#9` = ?Z2, `Arity104` = ?A3, `I103` = ?B3, `Item103` = ?C3, `Ms0` = \[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], `All105` = `all(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))`, `Item108` = ?D3, `_#10` = ?E3, `Arity110` = ?F3, `I106` = ?G3, `H107` = ?H3, `Before109` = ?I3, `Ms` = \[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\]

- `univ(all(struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), ['all', struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')])`
- `univ(old(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing'))), ['old', struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing'))])`
- `findall_sorted(V1, and(functor(all(struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), W1, X1), struct('amounts:upto', X1, Y1), arg(Y1, all(struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), Z1), struct('cases:helps', Z1, V1), univ(A2, ['c', ...V1]), findall(1, and(functor(A2, B2, C2), struct('amounts:upto', C2, D2), arg(D2, A2, E2), functor(old(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing'))), F2, G2), struct('amounts:upto', G2, H2), arg(H2, old(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing'))), I2), identical(E2, I2)), [])), [[never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))]])`
- `univ(all([never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))]), ['all', [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))]])`
- `findall(J2, and(functor(all([never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))]), K2, L2), struct('amounts:upto', L2, M2), arg(M2, all([never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))]), J2), once(or(eq(M2, 1), and(is(N2, sub(M2, 1)), arg(N2, all([never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))]), O2), not_identical(J2, O2))))), [[never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))]])`
- `univ(set([never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))]), ['set', [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))]])`
- `findall(Z1, or(and(functor(old(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing'))), P2, Q2), struct('amounts:upto', Q2, Y1), arg(Y1, old(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing'))), Z1)), and(functor(all(struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), R2, S2), struct('amounts:upto', S2, Y1), arg(Y1, all(struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), Z1))), [struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')])`
- `univ(met(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), ['met', struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')])`
- `findall_sorted(T2, and(functor(set([never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))]), U2, V2), struct('amounts:upto', V2, Y1), arg(Y1, set([never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))]), V1), univ(A2, ['c', ...V1]), functor(A2, W2, X2), struct('amounts:upto', X2, D2), arg(D2, A2, E2), once(or(unify(E2, never(T2)), and(not_unify(E2, never(Y2)), unify(T2, never(E2))))), findall(1, and(functor(met(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), Z2, A3), struct('amounts:upto', A3, B3), arg(B3, met(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), C3), identical(C3, T2)), [])), [never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')])`
- `univ(all(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), ['all', never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')])`
- `findall(D3, and(functor(all(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), E3, F3), struct('amounts:upto', F3, G3), arg(G3, all(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), D3), once(or(eq(G3, 1), and(is(H3, sub(G3, 1)), arg(H3, all(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), I3), not_identical(D3, I3))))), [never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')])`
- cases:further(\[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[\[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\]\], \[\[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

### cases:further(\[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[\[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\]\], \[\[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

Clause 233:

`L` = never put(pressing, some step(pressing), off), `Ls` = \[never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], `Seen` = \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], `New` = \[\[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\]\], `Cs` = \[\[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\], `Rest` = \[\[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\], `Set` = `set([never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))])`, `More` = `more([struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')])`, `C` = ?J3, `_#0` = ?K3, `Arity111` = ?L3, `I` = ?M3, `_#1` = ?N3, `Arity112` = ?O3

- cases:gather(\[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[\[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])
- `univ(set([never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))]), ['set', [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))]])`
- `univ(more([struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]), ['more', [struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]])`
- `findall(J3, or(and(functor(set([never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))]), J3)), and(functor(more([struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]), N3, O3), struct('amounts:upto', O3, M3), arg(M3, more([struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]), J3))), [[never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))], [never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))], [struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))], [struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]])`

### cases:gather(\[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[\[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

Clause 231:

`Ls` = \[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], `Seen` = \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], `Cs` = \[\[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\], `All` = `all(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))`, `Old` = `old(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))`, `C` = ?P3, `_#0` = ?Q3, `Arity90` = ?R3, `I` = ?S3, `L` = ?T3, `D` = ?U3, `_#1` = ?V3, `Arity91` = ?W3, `J` = ?X3, `K` = ?Y3, `_#2` = ?Z3, `Arity92` = ?A4, `H` = ?B4, `S` = ?C4, `Cs0` = \[\[left(pressing, off), left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\], \[left(pressing, on), left(pressing, off)\]\], `All93` = `all([struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')])`, `Item96` = ?D4, `_#3` = ?E4, `Arity98` = ?F4, `I94` = ?G4, `H95` = ?H4, `Before97` = ?I4, `New` = \[\[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\], `Set` = `set([struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')])`, `_#4` = ?J4, `Arity99` = ?K4, `_#5` = ?L4, `Arity100` = ?M4, `Next` = \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], `Met` = `met(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))`, `M` = ?N4, `_#6` = ?O4, `Arity101` = ?P4, `_#7` = ?Q4, `Arity102` = ?R4, `_#8` = ?S4, `_#9` = ?T4, `Arity104` = ?U4, `I103` = ?V4, `Item103` = ?W4, `Ms0` = \[never left(pressing, off), never left(pressing, off), never left(pressing, on), never left(pressing, on)\], `All105` = `all(never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'on')), never(struct('$md:left', 'pressing', 'on')))`, `Item108` = ?X4, `_#10` = ?Y4, `Arity110` = ?Z4, `I106` = ?A5, `H107` = ?B5, `Before109` = ?C5, `Ms` = \[never left(pressing, off), never left(pressing, on)\]

- `univ(all(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), ['all', never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')])`
- `univ(old(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), ['old', struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')])`
- `findall_sorted(P3, and(functor(all(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), Q3, R3), struct('amounts:upto', R3, S3), arg(S3, all(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), T3), struct('cases:helps', T3, P3), univ(U3, ['c', ...P3]), findall(1, and(functor(U3, V3, W3), struct('amounts:upto', W3, X3), arg(X3, U3, Y3), functor(old(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), Z3, A4), struct('amounts:upto', A4, B4), arg(B4, old(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), C4), identical(Y3, C4)), [])), [[struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]])`
- `univ(all([struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]), ['all', [struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]])`
- `findall(D4, and(functor(all([struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]), E4, F4), struct('amounts:upto', F4, G4), arg(G4, all([struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]), D4), once(or(eq(G4, 1), and(is(H4, sub(G4, 1)), arg(H4, all([struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]), I4), not_identical(D4, I4))))), [[struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]])`
- `univ(set([struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]), ['set', [struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]])`
- `findall(T3, or(and(functor(old(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), J4, K4), struct('amounts:upto', K4, S3), arg(S3, old(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), T3)), and(functor(all(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), L4, M4), struct('amounts:upto', M4, S3), arg(S3, all(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), T3))), [struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')])`
- `univ(met(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), ['met', struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')])`
- `findall_sorted(N4, and(functor(set([struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]), O4, P4), struct('amounts:upto', P4, S3), arg(S3, set([struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]), P3), univ(U3, ['c', ...P3]), functor(U3, Q4, R4), struct('amounts:upto', R4, X3), arg(X3, U3, Y3), once(or(unify(Y3, never(N4)), and(not_unify(Y3, never(S4)), unify(N4, never(Y3))))), findall(1, and(functor(met(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), T4, U4), struct('amounts:upto', U4, V4), arg(V4, met(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), W4), identical(W4, N4)), [])), [never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'on')), never(struct('$md:left', 'pressing', 'on'))])`
- `univ(all(never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'on')), never(struct('$md:left', 'pressing', 'on'))), ['all', never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'on')), never(struct('$md:left', 'pressing', 'on'))])`
- `findall(X4, and(functor(all(never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'on')), never(struct('$md:left', 'pressing', 'on'))), Y4, Z4), struct('amounts:upto', Z4, A5), arg(A5, all(never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'on')), never(struct('$md:left', 'pressing', 'on'))), X4), once(or(eq(A5, 1), and(is(B5, sub(A5, 1)), arg(B5, all(never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'on')), never(struct('$md:left', 'pressing', 'on'))), C5), not_identical(X4, C5))))), [never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'on'))])`
- cases:further(\[never left(pressing, off), never left(pressing, on)\], \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], \[\[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\], \[\[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

### cases:further(\[never left(pressing, off), never left(pressing, on)\], \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], \[\[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\], \[\[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

Clause 233:

`L` = never left(pressing, off), `Ls` = \[never left(pressing, on)\], `Seen` = \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], `New` = \[\[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\], `Cs` = \[\[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')])`, `More` = more, `C` = ?D5, `_#0` = ?E5, `Arity111` = ?F5, `I` = ?G5, `_#1` = ?H5, `Arity112` = ?I5

- cases:gather(\[never left(pressing, off), never left(pressing, on)\], \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], "\[\]")
- `univ(set([struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]), ['set', [struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]])`
- `univ('more', ['more'])`
- `findall(D5, or(and(functor(set([struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]), E5, F5), struct('amounts:upto', F5, G5), arg(G5, set([struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]), D5)), and(functor('more', H5, I5), struct('amounts:upto', I5, G5), arg(G5, 'more', D5))), [[struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')], [struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')]])`

### cases:gather(\[never left(pressing, off), never left(pressing, on)\], \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], "\[\]")

Clause 231:

`Ls` = \[never left(pressing, off), never left(pressing, on)\], `Seen` = \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'on')))`, `Old` = `old(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))`, `C` = ?J5, `_#0` = ?K5, `Arity90` = ?L5, `I` = ?M5, `L` = ?N5, `D` = ?O5, `_#1` = ?P5, `Arity91` = ?Q5, `J` = ?R5, `K` = ?S5, `_#2` = ?T5, `Arity92` = ?U5, `H` = ?V5, `S` = ?W5, `Cs0` = "\[\]", `All93` = all, `Item96` = ?X5, `_#3` = ?Y5, `Arity98` = ?Z5, `I94` = ?A6, `H95` = ?B6, `Before97` = ?C6, `New` = "\[\]", `Set` = set, `_#4` = ?D6, `Arity99` = ?E6, `_#5` = ?F6, `Arity100` = ?G6, `Next` = \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on), never left(pressing, off), never left(pressing, on)\], `Met` = `met(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'on')))`, `M` = ?H6, `_#6` = ?I6, `Arity101` = ?J6, `_#7` = ?K6, `Arity102` = ?L6, `_#8` = ?M6, `_#9` = ?N6, `Arity104` = ?O6, `I103` = ?P6, `Item103` = ?Q6, `Ms0` = "\[\]", `All105` = all, `Item108` = ?R6, `_#10` = ?S6, `Arity110` = ?T6, `I106` = ?U6, `H107` = ?V6, `Before109` = ?W6, `Ms` = "\[\]"

- `univ(all(never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'on'))), ['all', never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'on'))])`
- `univ(old(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), ['old', struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')])`
- `findall_sorted(J5, and(functor(all(never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'on'))), K5, L5), struct('amounts:upto', L5, M5), arg(M5, all(never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'on'))), N5), struct('cases:helps', N5, J5), univ(O5, ['c', ...J5]), findall(1, and(functor(O5, P5, Q5), struct('amounts:upto', Q5, R5), arg(R5, O5, S5), functor(old(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), T5, U5), struct('amounts:upto', U5, V5), arg(V5, old(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), W5), identical(S5, W5)), [])), [])`
- `univ('all', ['all'])`
- `findall(X5, and(functor('all', Y5, Z5), struct('amounts:upto', Z5, A6), arg(A6, 'all', X5), once(or(eq(A6, 1), and(is(B6, sub(A6, 1)), arg(B6, 'all', C6), not_identical(X5, C6))))), [])`
- `univ('set', ['set'])`
- `findall(N5, or(and(functor(old(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), D6, E6), struct('amounts:upto', E6, M5), arg(M5, old(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), N5)), and(functor(all(never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'on'))), F6, G6), struct('amounts:upto', G6, M5), arg(M5, all(never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'on'))), N5))), [struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'on'))])`
- `univ(met(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'on'))), ['met', struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'on'))])`
- `findall_sorted(H6, and(functor('set', I6, J6), struct('amounts:upto', J6, M5), arg(M5, 'set', J5), univ(O5, ['c', ...J5]), functor(O5, K6, L6), struct('amounts:upto', L6, R5), arg(R5, O5, S5), once(or(unify(S5, never(H6)), and(not_unify(S5, never(M6)), unify(H6, never(S5))))), findall(1, and(functor(met(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'on'))), N6, O6), struct('amounts:upto', O6, P6), arg(P6, met(struct('$md:endless', 'pressing'), never(struct('$md:endless', 'pressing')), struct('$md:stops', 'pressing'), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on')), struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'off')), never(struct('$md:left', 'pressing', 'on'))), Q6), identical(Q6, H6)), [])), [])`
- `univ('all', ['all'])`
- `findall(R6, and(functor('all', S6, T6), struct('amounts:upto', T6, U6), arg(U6, 'all', R6), once(or(eq(U6, 1), and(is(V6, sub(U6, 1)), arg(V6, 'all', W6), not_identical(R6, W6))))), [])`
- cases:further("\[\]", \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on), never left(pressing, off), never left(pressing, on)\], "\[\]", "\[\]")

### question 2(running)

Clause 23, line 100:

?task = running

- certain never endless(running)

### certain never endless(running)

Clause 247:

`A` = endless(running), `Cs` = \[\[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\]

- cases:possible(endless(running))
- cases:relevant(never endless(running), \[\[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])
- cases:solve(\[\[endless(running)\], \[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\], none)

### cases:possible(endless(running))

Clause 14, line 52:

?task = running, ?state = left, ?next = right

- turns(running, left, right)

### cases:relevant(never endless(running), \[\[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

Clause 230:

`L` = never endless(running), `Cs` = \[\[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\], `M` = endless(running), `_#0` = ?X6

- `once(or(unify(never(struct('$md:endless', 'running')), never(struct('$md:endless', 'running'))), and(not_unify(never(struct('$md:endless', 'running')), never(X6)), unify(struct('$md:endless', 'running'), never(never(struct('$md:endless', 'running')))))))`
- cases:gather(\[never endless(running)\], \[endless(running)\], \[\[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

### cases:gather(\[never endless(running)\], \[endless(running)\], \[\[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

Clause 231:

`Ls` = \[never endless(running)\], `Seen` = \[endless(running)\], `Cs` = \[\[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\], `All` = `all(never(struct('$md:endless', 'running')))`, `Old` = `old(struct('$md:endless', 'running'))`, `C` = ?Y6, `_#0` = ?Z6, `Arity90` = ?A7, `I` = ?B7, `L` = ?C7, `D` = ?D7, `_#1` = ?E7, `Arity91` = ?F7, `J` = ?G7, `K` = ?H7, `_#2` = ?I7, `Arity92` = ?J7, `H` = ?K7, `S` = ?L7, `Cs0` = \[\[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\]\], `All93` = `all([never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))])`, `Item96` = ?M7, `_#3` = ?N7, `Arity98` = ?O7, `I94` = ?P7, `H95` = ?Q7, `Before97` = ?R7, `New` = \[\[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\]\], `Set` = `set([never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))])`, `_#4` = ?S7, `Arity99` = ?T7, `_#5` = ?U7, `Arity100` = ?V7, `Next` = \[endless(running), never endless(running)\], `Met` = `met(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')))`, `M` = ?W7, `_#6` = ?X7, `Arity101` = ?Y7, `_#7` = ?Z7, `Arity102` = ?A8, `_#8` = ?B8, `_#9` = ?C8, `Arity104` = ?D8, `I103` = ?E8, `Item103` = ?F8, `Ms0` = \[stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], `All105` = `all(struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))`, `Item108` = ?G8, `_#10` = ?H8, `Arity110` = ?I8, `I106` = ?J8, `H107` = ?K8, `Before109` = ?L8, `Ms` = \[stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\]

- `univ(all(never(struct('$md:endless', 'running'))), ['all', never(struct('$md:endless', 'running'))])`
- `univ(old(struct('$md:endless', 'running')), ['old', struct('$md:endless', 'running')])`
- `findall_sorted(Y6, and(functor(all(never(struct('$md:endless', 'running'))), Z6, A7), struct('amounts:upto', A7, B7), arg(B7, all(never(struct('$md:endless', 'running'))), C7), struct('cases:helps', C7, Y6), univ(D7, ['c', ...Y6]), findall(1, and(functor(D7, E7, F7), struct('amounts:upto', F7, G7), arg(G7, D7, H7), functor(old(struct('$md:endless', 'running')), I7, J7), struct('amounts:upto', J7, K7), arg(K7, old(struct('$md:endless', 'running')), L7), identical(H7, L7)), [])), [[never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))]])`
- `univ(all([never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))]), ['all', [never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))]])`
- `findall(M7, and(functor(all([never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))]), N7, O7), struct('amounts:upto', O7, P7), arg(P7, all([never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))]), M7), once(or(eq(P7, 1), and(is(Q7, sub(P7, 1)), arg(Q7, all([never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))]), R7), not_identical(M7, R7))))), [[never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))]])`
- `univ(set([never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))]), ['set', [never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))]])`
- `findall(C7, or(and(functor(old(struct('$md:endless', 'running')), S7, T7), struct('amounts:upto', T7, B7), arg(B7, old(struct('$md:endless', 'running')), C7)), and(functor(all(never(struct('$md:endless', 'running'))), U7, V7), struct('amounts:upto', V7, B7), arg(B7, all(never(struct('$md:endless', 'running'))), C7))), [struct('$md:endless', 'running'), never(struct('$md:endless', 'running'))])`
- `univ(met(struct('$md:endless', 'running'), never(struct('$md:endless', 'running'))), ['met', struct('$md:endless', 'running'), never(struct('$md:endless', 'running'))])`
- `findall_sorted(W7, and(functor(set([never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))]), X7, Y7), struct('amounts:upto', Y7, B7), arg(B7, set([never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))]), Y6), univ(D7, ['c', ...Y6]), functor(D7, Z7, A8), struct('amounts:upto', A8, G7), arg(G7, D7, H7), once(or(unify(H7, never(W7)), and(not_unify(H7, never(B8)), unify(W7, never(H7))))), findall(1, and(functor(met(struct('$md:endless', 'running'), never(struct('$md:endless', 'running'))), C8, D8), struct('amounts:upto', D8, E8), arg(E8, met(struct('$md:endless', 'running'), never(struct('$md:endless', 'running'))), F8), identical(F8, W7)), [])), [struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')])`
- `univ(all(struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), ['all', struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')])`
- `findall(G8, and(functor(all(struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), H8, I8), struct('amounts:upto', I8, J8), arg(J8, all(struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), G8), once(or(eq(J8, 1), and(is(K8, sub(J8, 1)), arg(K8, all(struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), L8), not_identical(G8, L8))))), [struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')])`
- cases:further(\[stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[endless(running), never endless(running)\], \[\[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\]\], \[\[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

### cases:further(\[stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[endless(running), never endless(running)\], \[\[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\]\], \[\[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

Clause 233:

`L` = stops(running), `Ls` = \[never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], `Seen` = \[endless(running), never endless(running)\], `New` = \[\[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\]\], `Cs` = \[\[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\], `Rest` = \[\[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\], `Set` = `set([never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))])`, `More` = `more([never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))], [struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')])`, `C` = ?M8, `_#0` = ?N8, `Arity111` = ?O8, `I` = ?P8, `_#1` = ?Q8, `Arity112` = ?R8

- cases:gather(\[stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[endless(running), never endless(running)\], \[\[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])
- `univ(set([never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))]), ['set', [never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))]])`
- `univ(more([never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))], [struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]), ['more', [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))], [struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]])`
- `findall(M8, or(and(functor(set([never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))]), N8, O8), struct('amounts:upto', O8, P8), arg(P8, set([never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))]), M8)), and(functor(more([never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))], [struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]), Q8, R8), struct('amounts:upto', R8, P8), arg(P8, more([never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))], [struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]), M8))), [[never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))], [struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]])`

### cases:gather(\[stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[endless(running), never endless(running)\], \[\[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

Clause 231:

`Ls` = \[stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], `Seen` = \[endless(running), never endless(running)\], `Cs` = \[\[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\], `All` = `all(struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))`, `Old` = `old(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')))`, `C` = ?S8, `_#0` = ?T8, `Arity90` = ?U8, `I` = ?V8, `L` = ?W8, `D` = ?X8, `_#1` = ?Y8, `Arity91` = ?Z8, `J` = ?A9, `K` = ?B9, `_#2` = ?C9, `Arity92` = ?D9, `H` = ?E9, `S` = ?F9, `Cs0` = \[\[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\]\], `All93` = `all([never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))])`, `Item96` = ?G9, `_#3` = ?H9, `Arity98` = ?I9, `I94` = ?J9, `H95` = ?K9, `Before97` = ?L9, `New` = \[\[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\]\], `Set` = `set([never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))])`, `_#4` = ?M9, `Arity99` = ?N9, `_#5` = ?O9, `Arity100` = ?P9, `Next` = \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], `Met` = `met(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))`, `M` = ?Q9, `_#6` = ?R9, `Arity101` = ?S9, `_#7` = ?T9, `Arity102` = ?U9, `_#8` = ?V9, `_#9` = ?W9, `Arity104` = ?X9, `I103` = ?Y9, `Item103` = ?Z9, `Ms0` = \[never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], `All105` = `all(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))`, `Item108` = ?A10, `_#10` = ?B10, `Arity110` = ?C10, `I106` = ?D10, `H107` = ?E10, `Before109` = ?F10, `Ms` = \[never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\]

- `univ(all(struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), ['all', struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')])`
- `univ(old(struct('$md:endless', 'running'), never(struct('$md:endless', 'running'))), ['old', struct('$md:endless', 'running'), never(struct('$md:endless', 'running'))])`
- `findall_sorted(S8, and(functor(all(struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), T8, U8), struct('amounts:upto', U8, V8), arg(V8, all(struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), W8), struct('cases:helps', W8, S8), univ(X8, ['c', ...S8]), findall(1, and(functor(X8, Y8, Z8), struct('amounts:upto', Z8, A9), arg(A9, X8, B9), functor(old(struct('$md:endless', 'running'), never(struct('$md:endless', 'running'))), C9, D9), struct('amounts:upto', D9, E9), arg(E9, old(struct('$md:endless', 'running'), never(struct('$md:endless', 'running'))), F9), identical(B9, F9)), [])), [[never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))]])`
- `univ(all([never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))]), ['all', [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))]])`
- `findall(G9, and(functor(all([never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))]), H9, I9), struct('amounts:upto', I9, J9), arg(J9, all([never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))]), G9), once(or(eq(J9, 1), and(is(K9, sub(J9, 1)), arg(K9, all([never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))]), L9), not_identical(G9, L9))))), [[never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))]])`
- `univ(set([never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))]), ['set', [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))]])`
- `findall(W8, or(and(functor(old(struct('$md:endless', 'running'), never(struct('$md:endless', 'running'))), M9, N9), struct('amounts:upto', N9, V8), arg(V8, old(struct('$md:endless', 'running'), never(struct('$md:endless', 'running'))), W8)), and(functor(all(struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), O9, P9), struct('amounts:upto', P9, V8), arg(V8, all(struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), W8))), [struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')])`
- `univ(met(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), ['met', struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')])`
- `findall_sorted(Q9, and(functor(set([never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))]), R9, S9), struct('amounts:upto', S9, V8), arg(V8, set([never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))]), S8), univ(X8, ['c', ...S8]), functor(X8, T9, U9), struct('amounts:upto', U9, A9), arg(A9, X8, B9), once(or(unify(B9, never(Q9)), and(not_unify(B9, never(V9)), unify(Q9, never(B9))))), findall(1, and(functor(met(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), W9, X9), struct('amounts:upto', X9, Y9), arg(Y9, met(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), Z9), identical(Z9, Q9)), [])), [never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')])`
- `univ(all(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), ['all', never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')])`
- `findall(A10, and(functor(all(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), B10, C10), struct('amounts:upto', C10, D10), arg(D10, all(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), A10), once(or(eq(D10, 1), and(is(E10, sub(D10, 1)), arg(E10, all(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), F10), not_identical(A10, F10))))), [never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')])`
- cases:further(\[never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[\[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\]\], \[\[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

### cases:further(\[never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[\[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\]\], \[\[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

Clause 233:

`L` = never put(running, some step(running), left), `Ls` = \[never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], `Seen` = \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], `New` = \[\[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\]\], `Cs` = \[\[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\], `Rest` = \[\[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\], `Set` = `set([never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))])`, `More` = `more([struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')])`, `C` = ?G10, `_#0` = ?H10, `Arity111` = ?I10, `I` = ?J10, `_#1` = ?K10, `Arity112` = ?L10

- cases:gather(\[never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[\[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])
- `univ(set([never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))]), ['set', [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))]])`
- `univ(more([struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]), ['more', [struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]])`
- `findall(G10, or(and(functor(set([never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))]), H10, I10), struct('amounts:upto', I10, J10), arg(J10, set([never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))]), G10)), and(functor(more([struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]), K10, L10), struct('amounts:upto', L10, J10), arg(J10, more([struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]), G10))), [[never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))], [never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))], [struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))], [struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]])`

### cases:gather(\[never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[\[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

Clause 231:

`Ls` = \[never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], `Seen` = \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], `Cs` = \[\[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\], `All` = `all(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))`, `Old` = `old(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))`, `C` = ?M10, `_#0` = ?N10, `Arity90` = ?O10, `I` = ?P10, `L` = ?Q10, `D` = ?R10, `_#1` = ?S10, `Arity91` = ?T10, `J` = ?U10, `K` = ?V10, `_#2` = ?W10, `Arity92` = ?X10, `H` = ?Y10, `S` = ?Z10, `Cs0` = \[\[left(running, left), left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\], \[left(running, right), left(running, left)\]\], `All93` = `all([struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')])`, `Item96` = ?A11, `_#3` = ?B11, `Arity98` = ?C11, `I94` = ?D11, `H95` = ?E11, `Before97` = ?F11, `New` = \[\[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\], `Set` = `set([struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')])`, `_#4` = ?G11, `Arity99` = ?H11, `_#5` = ?I11, `Arity100` = ?J11, `Next` = \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right), never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], `Met` = `met(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))`, `M` = ?K11, `_#6` = ?L11, `Arity101` = ?M11, `_#7` = ?N11, `Arity102` = ?O11, `_#8` = ?P11, `_#9` = ?Q11, `Arity104` = ?R11, `I103` = ?S11, `Item103` = ?T11, `Ms0` = \[never left(running, left), never left(running, left), never left(running, right), never left(running, right)\], `All105` = `all(never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'right')), never(struct('$md:left', 'running', 'right')))`, `Item108` = ?U11, `_#10` = ?V11, `Arity110` = ?W11, `I106` = ?X11, `H107` = ?Y11, `Before109` = ?Z11, `Ms` = \[never left(running, left), never left(running, right)\]

- `univ(all(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), ['all', never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')])`
- `univ(old(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), ['old', struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')])`
- `findall_sorted(M10, and(functor(all(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), N10, O10), struct('amounts:upto', O10, P10), arg(P10, all(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), Q10), struct('cases:helps', Q10, M10), univ(R10, ['c', ...M10]), findall(1, and(functor(R10, S10, T10), struct('amounts:upto', T10, U10), arg(U10, R10, V10), functor(old(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), W10, X10), struct('amounts:upto', X10, Y10), arg(Y10, old(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), Z10), identical(V10, Z10)), [])), [[struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]])`
- `univ(all([struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]), ['all', [struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]])`
- `findall(A11, and(functor(all([struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]), B11, C11), struct('amounts:upto', C11, D11), arg(D11, all([struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]), A11), once(or(eq(D11, 1), and(is(E11, sub(D11, 1)), arg(E11, all([struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]), F11), not_identical(A11, F11))))), [[struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]])`
- `univ(set([struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]), ['set', [struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]])`
- `findall(Q10, or(and(functor(old(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), G11, H11), struct('amounts:upto', H11, P10), arg(P10, old(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), Q10)), and(functor(all(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), I11, J11), struct('amounts:upto', J11, P10), arg(P10, all(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), Q10))), [struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')])`
- `univ(met(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), ['met', struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')])`
- `findall_sorted(K11, and(functor(set([struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]), L11, M11), struct('amounts:upto', M11, P10), arg(P10, set([struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]), M10), univ(R10, ['c', ...M10]), functor(R10, N11, O11), struct('amounts:upto', O11, U10), arg(U10, R10, V10), once(or(unify(V10, never(K11)), and(not_unify(V10, never(P11)), unify(K11, never(V10))))), findall(1, and(functor(met(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), Q11, R11), struct('amounts:upto', R11, S11), arg(S11, met(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), T11), identical(T11, K11)), [])), [never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'right')), never(struct('$md:left', 'running', 'right'))])`
- `univ(all(never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'right')), never(struct('$md:left', 'running', 'right'))), ['all', never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'right')), never(struct('$md:left', 'running', 'right'))])`
- `findall(U11, and(functor(all(never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'right')), never(struct('$md:left', 'running', 'right'))), V11, W11), struct('amounts:upto', W11, X11), arg(X11, all(never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'right')), never(struct('$md:left', 'running', 'right'))), U11), once(or(eq(X11, 1), and(is(Y11, sub(X11, 1)), arg(Y11, all(never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'right')), never(struct('$md:left', 'running', 'right'))), Z11), not_identical(U11, Z11))))), [never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'right'))])`
- cases:further(\[never left(running, left), never left(running, right)\], \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right), never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], \[\[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\], \[\[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

### cases:further(\[never left(running, left), never left(running, right)\], \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right), never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], \[\[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\], \[\[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

Clause 233:

`L` = never left(running, left), `Ls` = \[never left(running, right)\], `Seen` = \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right), never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], `New` = \[\[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\], `Cs` = \[\[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')])`, `More` = more, `C` = ?A12, `_#0` = ?B12, `Arity111` = ?C12, `I` = ?D12, `_#1` = ?E12, `Arity112` = ?F12

- cases:gather(\[never left(running, left), never left(running, right)\], \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right), never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], "\[\]")
- `univ(set([struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]), ['set', [struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]])`
- `univ('more', ['more'])`
- `findall(A12, or(and(functor(set([struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]), B12, C12), struct('amounts:upto', C12, D12), arg(D12, set([struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]), A12)), and(functor('more', E12, F12), struct('amounts:upto', F12, D12), arg(D12, 'more', A12))), [[struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')], [struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')]])`

### cases:gather(\[never left(running, left), never left(running, right)\], \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right), never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], "\[\]")

Clause 231:

`Ls` = \[never left(running, left), never left(running, right)\], `Seen` = \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right), never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'right')))`, `Old` = `old(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))`, `C` = ?G12, `_#0` = ?H12, `Arity90` = ?I12, `I` = ?J12, `L` = ?K12, `D` = ?L12, `_#1` = ?M12, `Arity91` = ?N12, `J` = ?O12, `K` = ?P12, `_#2` = ?Q12, `Arity92` = ?R12, `H` = ?S12, `S` = ?T12, `Cs0` = "\[\]", `All93` = all, `Item96` = ?U12, `_#3` = ?V12, `Arity98` = ?W12, `I94` = ?X12, `H95` = ?Y12, `Before97` = ?Z12, `New` = "\[\]", `Set` = set, `_#4` = ?A13, `Arity99` = ?B13, `_#5` = ?C13, `Arity100` = ?D13, `Next` = \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right), never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right), never left(running, left), never left(running, right)\], `Met` = `met(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'right')))`, `M` = ?E13, `_#6` = ?F13, `Arity101` = ?G13, `_#7` = ?H13, `Arity102` = ?I13, `_#8` = ?J13, `_#9` = ?K13, `Arity104` = ?L13, `I103` = ?M13, `Item103` = ?N13, `Ms0` = "\[\]", `All105` = all, `Item108` = ?O13, `_#10` = ?P13, `Arity110` = ?Q13, `I106` = ?R13, `H107` = ?S13, `Before109` = ?T13, `Ms` = "\[\]"

- `univ(all(never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'right'))), ['all', never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'right'))])`
- `univ(old(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), ['old', struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')])`
- `findall_sorted(G12, and(functor(all(never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'right'))), H12, I12), struct('amounts:upto', I12, J12), arg(J12, all(never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'right'))), K12), struct('cases:helps', K12, G12), univ(L12, ['c', ...G12]), findall(1, and(functor(L12, M12, N12), struct('amounts:upto', N12, O12), arg(O12, L12, P12), functor(old(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), Q12, R12), struct('amounts:upto', R12, S12), arg(S12, old(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), T12), identical(P12, T12)), [])), [])`
- `univ('all', ['all'])`
- `findall(U12, and(functor('all', V12, W12), struct('amounts:upto', W12, X12), arg(X12, 'all', U12), once(or(eq(X12, 1), and(is(Y12, sub(X12, 1)), arg(Y12, 'all', Z12), not_identical(U12, Z12))))), [])`
- `univ('set', ['set'])`
- `findall(K12, or(and(functor(old(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), A13, B13), struct('amounts:upto', B13, J12), arg(J12, old(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), K12)), and(functor(all(never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'right'))), C13, D13), struct('amounts:upto', D13, J12), arg(J12, all(never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'right'))), K12))), [struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'right'))])`
- `univ(met(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'right'))), ['met', struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'right'))])`
- `findall_sorted(E13, and(functor('set', F13, G13), struct('amounts:upto', G13, J12), arg(J12, 'set', G12), univ(L12, ['c', ...G12]), functor(L12, H13, I13), struct('amounts:upto', I13, O12), arg(O12, L12, P12), once(or(unify(P12, never(E13)), and(not_unify(P12, never(J13)), unify(E13, never(P12))))), findall(1, and(functor(met(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'right'))), K13, L13), struct('amounts:upto', L13, M13), arg(M13, met(struct('$md:endless', 'running'), never(struct('$md:endless', 'running')), struct('$md:stops', 'running'), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right')), struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'left')), never(struct('$md:left', 'running', 'right'))), N13), identical(N13, E13)), [])), [])`
- `univ('all', ['all'])`
- `findall(O13, and(functor('all', P13, Q13), struct('amounts:upto', Q13, R13), arg(R13, 'all', O13), once(or(eq(R13, 1), and(is(S13, sub(R13, 1)), arg(S13, 'all', T13), not_identical(O13, T13))))), [])`
- cases:further("\[\]", \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right), never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right), never left(running, left), never left(running, right)\], "\[\]", "\[\]")

### cases:possible(stops(pressing))

Clause 14, line 52:

?task = pressing, ?state = on, ?next = off

- turns(pressing, on, off)

### cases:possible(stops(running))

Clause 14, line 52:

?task = running, ?state = left, ?next = right

- turns(running, left, right)

### cases:possible(endless(counting))

Clause 14, line 52:

?task = counting, ?state = even, ?next = odd

- turns(counting, even, odd)

### cases:possible(stops(counting))

Clause 14, line 52:

?task = counting, ?state = even, ?next = odd

- turns(counting, even, odd)

### cases:possible(left(pressing, on))

Clause 16, line 63:

?task = pressing, ?state = on, ?next = off

- finished(pressing)
- turns(pressing, on, off)

### cases:possible(left(pressing, off))

Clause 16, line 63:

?task = pressing, ?state = on, ?next = off

- finished(pressing)
- turns(pressing, on, off)

### cases:possible(left(running, left))

Clause 16, line 63:

?task = running, ?state = left, ?next = right

- finished(running)
- turns(running, left, right)

### cases:possible(left(running, right))

Clause 16, line 63:

?task = running, ?state = left, ?next = right

- finished(running)
- turns(running, left, right)

### cases:possible(put(pressing, some step(pressing), on))

Clause 210, line 75:

?task = pressing, ?step = some step(pressing), ?state = on

- deciding(pressing, some step(pressing))
- cases:possible(left(pressing, on))

### deciding(pressing, some step(pressing))

Clause 17, line 70:

?task = pressing, ?step = some step(pressing)

- finished(pressing)

### cases:possible(put(pressing, some step(pressing), off))

Clause 210, line 75:

?task = pressing, ?step = some step(pressing), ?state = off

- deciding(pressing, some step(pressing))
- cases:possible(left(pressing, off))

### cases:possible(put(running, some step(running), left))

Clause 210, line 75:

?task = running, ?step = some step(running), ?state = left

- deciding(running, some step(running))
- cases:possible(left(running, left))

### deciding(running, some step(running))

Clause 17, line 70:

?task = running, ?step = some step(running)

- finished(running)

### cases:possible(put(running, some step(running), right))

Clause 210, line 75:

?task = running, ?step = some step(running), ?state = right

- deciding(running, some step(running))
- cases:possible(left(running, right))

### cases:possible(turnedAfter(pressing, some step(pressing), off))

Clause 211, line 82:

?task = pressing, ?step = some step(pressing), ?state = on, ?next = off

- cases:possible(endless(pressing))
- cases:possible(put(pressing, some step(pressing), on))
- turns(pressing, on, off)

### cases:possible(turnedAfter(pressing, some step(pressing), on))

Clause 211, line 82:

?task = pressing, ?step = some step(pressing), ?state = off, ?next = on

- cases:possible(endless(pressing))
- cases:possible(put(pressing, some step(pressing), off))
- turns(pressing, off, on)

### cases:possible(turnedAfter(running, some step(running), right))

Clause 211, line 82:

?task = running, ?step = some step(running), ?state = left, ?next = right

- cases:possible(endless(running))
- cases:possible(put(running, some step(running), left))
- turns(running, left, right)

### cases:possible(turnedAfter(running, some step(running), left))

Clause 211, line 82:

?task = running, ?step = some step(running), ?state = right, ?next = left

- cases:possible(endless(running))
- cases:possible(put(running, some step(running), right))
- turns(running, right, left)

### cases:clause(endless(pressing), \[endless(pressing), stops(pressing)\])

Clause 14, line 52:

?task = pressing, ?state = on, ?next = off

- turns(pressing, on, off)

### cases:clause(stops(pressing), \[endless(pressing), stops(pressing)\])

Clause 14, line 52:

?task = pressing, ?state = on, ?next = off

- turns(pressing, on, off)

### cases:clause(endless(running), \[endless(running), stops(running)\])

Clause 14, line 52:

?task = running, ?state = left, ?next = right

- turns(running, left, right)

### cases:clause(stops(running), \[endless(running), stops(running)\])

Clause 14, line 52:

?task = running, ?state = left, ?next = right

- turns(running, left, right)

### cases:clause(endless(counting), \[endless(counting), stops(counting)\])

Clause 14, line 52:

?task = counting, ?state = even, ?next = odd

- turns(counting, even, odd)

### cases:clause(stops(counting), \[endless(counting), stops(counting)\])

Clause 14, line 52:

?task = counting, ?state = even, ?next = odd

- turns(counting, even, odd)

### cases:clause(left(pressing, on), \[left(pressing, on), left(pressing, off)\])

Clause 16, line 63:

?task = pressing, ?state = on, ?next = off

- finished(pressing)
- turns(pressing, on, off)

### cases:clause(left(pressing, off), \[left(pressing, on), left(pressing, off)\])

Clause 16, line 63:

?task = pressing, ?state = on, ?next = off

- finished(pressing)
- turns(pressing, on, off)

### cases:clause(left(pressing, off), \[left(pressing, off), left(pressing, on)\])

Clause 16, line 63:

?task = pressing, ?state = off, ?next = on

- finished(pressing)
- turns(pressing, off, on)

### cases:clause(left(pressing, on), \[left(pressing, off), left(pressing, on)\])

Clause 16, line 63:

?task = pressing, ?state = off, ?next = on

- finished(pressing)
- turns(pressing, off, on)

### cases:clause(left(running, left), \[left(running, left), left(running, right)\])

Clause 16, line 63:

?task = running, ?state = left, ?next = right

- finished(running)
- turns(running, left, right)

### cases:clause(left(running, right), \[left(running, left), left(running, right)\])

Clause 16, line 63:

?task = running, ?state = left, ?next = right

- finished(running)
- turns(running, left, right)

### cases:clause(left(running, right), \[left(running, right), left(running, left)\])

Clause 16, line 63:

?task = running, ?state = right, ?next = left

- finished(running)
- turns(running, right, left)

### cases:clause(left(running, left), \[left(running, right), left(running, left)\])

Clause 16, line 63:

?task = running, ?state = right, ?next = left

- finished(running)
- turns(running, right, left)

### cases:clause(never endless(pressing), \[never endless(pressing), never stops(pressing)\])

Clause 209, line 56:

?task = pressing

- cases:possible(endless(pressing))
- cases:possible(stops(pressing))

### cases:clause(never stops(pressing), \[never endless(pressing), never stops(pressing)\])

Clause 209, line 56:

?task = pressing

- cases:possible(endless(pressing))
- cases:possible(stops(pressing))

### cases:clause(never endless(running), \[never endless(running), never stops(running)\])

Clause 209, line 56:

?task = running

- cases:possible(endless(running))
- cases:possible(stops(running))

### cases:clause(never stops(running), \[never endless(running), never stops(running)\])

Clause 209, line 56:

?task = running

- cases:possible(endless(running))
- cases:possible(stops(running))

### cases:clause(never endless(counting), \[never endless(counting), never stops(counting)\])

Clause 209, line 56:

?task = counting

- cases:possible(endless(counting))
- cases:possible(stops(counting))

### cases:clause(never stops(counting), \[never endless(counting), never stops(counting)\])

Clause 209, line 56:

?task = counting

- cases:possible(endless(counting))
- cases:possible(stops(counting))

### cases:clause(put(pressing, some step(pressing), on), \[put(pressing, some step(pressing), on), never left(pressing, on)\])

Clause 210, line 75:

?task = pressing, ?step = some step(pressing), ?state = on

- deciding(pressing, some step(pressing))
- cases:possible(left(pressing, on))

### cases:clause(never left(pressing, on), \[put(pressing, some step(pressing), on), never left(pressing, on)\])

Clause 210, line 75:

?task = pressing, ?step = some step(pressing), ?state = on

- deciding(pressing, some step(pressing))
- cases:possible(left(pressing, on))

### cases:clause(put(pressing, some step(pressing), off), \[put(pressing, some step(pressing), off), never left(pressing, off)\])

Clause 210, line 75:

?task = pressing, ?step = some step(pressing), ?state = off

- deciding(pressing, some step(pressing))
- cases:possible(left(pressing, off))

### cases:clause(never left(pressing, off), \[put(pressing, some step(pressing), off), never left(pressing, off)\])

Clause 210, line 75:

?task = pressing, ?step = some step(pressing), ?state = off

- deciding(pressing, some step(pressing))
- cases:possible(left(pressing, off))

### cases:clause(put(running, some step(running), left), \[put(running, some step(running), left), never left(running, left)\])

Clause 210, line 75:

?task = running, ?step = some step(running), ?state = left

- deciding(running, some step(running))
- cases:possible(left(running, left))

### cases:clause(never left(running, left), \[put(running, some step(running), left), never left(running, left)\])

Clause 210, line 75:

?task = running, ?step = some step(running), ?state = left

- deciding(running, some step(running))
- cases:possible(left(running, left))

### cases:clause(put(running, some step(running), right), \[put(running, some step(running), right), never left(running, right)\])

Clause 210, line 75:

?task = running, ?step = some step(running), ?state = right

- deciding(running, some step(running))
- cases:possible(left(running, right))

### cases:clause(never left(running, right), \[put(running, some step(running), right), never left(running, right)\])

Clause 210, line 75:

?task = running, ?step = some step(running), ?state = right

- deciding(running, some step(running))
- cases:possible(left(running, right))

### cases:clause(turnedAfter(pressing, some step(pressing), off), \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\])

Clause 211, line 82:

?task = pressing, ?step = some step(pressing), ?state = on, ?next = off

- cases:possible(endless(pressing))
- cases:possible(put(pressing, some step(pressing), on))
- turns(pressing, on, off)

### cases:clause(never endless(pressing), \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\])

Clause 211, line 82:

?task = pressing, ?step = some step(pressing), ?state = on, ?next = off

- cases:possible(endless(pressing))
- cases:possible(put(pressing, some step(pressing), on))
- turns(pressing, on, off)

### cases:clause(never put(pressing, some step(pressing), on), \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\])

Clause 211, line 82:

?task = pressing, ?step = some step(pressing), ?state = on, ?next = off

- cases:possible(endless(pressing))
- cases:possible(put(pressing, some step(pressing), on))
- turns(pressing, on, off)

### cases:clause(turnedAfter(pressing, some step(pressing), on), \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\])

Clause 211, line 82:

?task = pressing, ?step = some step(pressing), ?state = off, ?next = on

- cases:possible(endless(pressing))
- cases:possible(put(pressing, some step(pressing), off))
- turns(pressing, off, on)

### cases:clause(never endless(pressing), \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\])

Clause 211, line 82:

?task = pressing, ?step = some step(pressing), ?state = off, ?next = on

- cases:possible(endless(pressing))
- cases:possible(put(pressing, some step(pressing), off))
- turns(pressing, off, on)

### cases:clause(never put(pressing, some step(pressing), off), \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\])

Clause 211, line 82:

?task = pressing, ?step = some step(pressing), ?state = off, ?next = on

- cases:possible(endless(pressing))
- cases:possible(put(pressing, some step(pressing), off))
- turns(pressing, off, on)

### cases:clause(turnedAfter(running, some step(running), right), \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\])

Clause 211, line 82:

?task = running, ?step = some step(running), ?state = left, ?next = right

- cases:possible(endless(running))
- cases:possible(put(running, some step(running), left))
- turns(running, left, right)

### cases:clause(never endless(running), \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\])

Clause 211, line 82:

?task = running, ?step = some step(running), ?state = left, ?next = right

- cases:possible(endless(running))
- cases:possible(put(running, some step(running), left))
- turns(running, left, right)

### cases:clause(never put(running, some step(running), left), \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\])

Clause 211, line 82:

?task = running, ?step = some step(running), ?state = left, ?next = right

- cases:possible(endless(running))
- cases:possible(put(running, some step(running), left))
- turns(running, left, right)

### cases:clause(turnedAfter(running, some step(running), left), \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\])

Clause 211, line 82:

?task = running, ?step = some step(running), ?state = right, ?next = left

- cases:possible(endless(running))
- cases:possible(put(running, some step(running), right))
- turns(running, right, left)

### cases:clause(never endless(running), \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\])

Clause 211, line 82:

?task = running, ?step = some step(running), ?state = right, ?next = left

- cases:possible(endless(running))
- cases:possible(put(running, some step(running), right))
- turns(running, right, left)

### cases:clause(never put(running, some step(running), right), \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\])

Clause 211, line 82:

?task = running, ?step = some step(running), ?state = right, ?next = left

- cases:possible(endless(running))
- cases:possible(put(running, some step(running), right))
- turns(running, right, left)

### never turnedAfter(pressing, some step(pressing), off)

Clause 212, line 90:

?task = pressing, ?step = some step(pressing), ?next = off

- deciding(pressing, some step(pressing))
- cases:possible(turnedAfter(pressing, some step(pressing), off))

### never turnedAfter(pressing, some step(pressing), on)

Clause 212, line 90:

?task = pressing, ?step = some step(pressing), ?next = on

- deciding(pressing, some step(pressing))
- cases:possible(turnedAfter(pressing, some step(pressing), on))

### never turnedAfter(running, some step(running), right)

Clause 212, line 90:

?task = running, ?step = some step(running), ?next = right

- deciding(running, some step(running))
- cases:possible(turnedAfter(running, some step(running), right))

### never turnedAfter(running, some step(running), left)

Clause 212, line 90:

?task = running, ?step = some step(running), ?next = left

- deciding(running, some step(running))
- cases:possible(turnedAfter(running, some step(running), left))

### cases:denial(endless(pressing))

Clause 209, line 56:

?task = pressing

- cases:possible(endless(pressing))
- cases:possible(stops(pressing))

### cases:denial(endless(running))

Clause 209, line 56:

?task = running

- cases:possible(endless(running))
- cases:possible(stops(running))

### cases:denial(endless(counting))

Clause 209, line 56:

?task = counting

- cases:possible(endless(counting))
- cases:possible(stops(counting))

### cases:denial(turnedAfter(pressing, some step(pressing), off))

Clause 212, line 90:

?task = pressing, ?step = some step(pressing), ?next = off

- deciding(pressing, some step(pressing))
- cases:possible(turnedAfter(pressing, some step(pressing), off))

### cases:denial(turnedAfter(pressing, some step(pressing), on))

Clause 212, line 90:

?task = pressing, ?step = some step(pressing), ?next = on

- deciding(pressing, some step(pressing))
- cases:possible(turnedAfter(pressing, some step(pressing), on))

### cases:denial(turnedAfter(running, some step(running), right))

Clause 212, line 90:

?task = running, ?step = some step(running), ?next = right

- deciding(running, some step(running))
- cases:possible(turnedAfter(running, some step(running), right))

### cases:denial(turnedAfter(running, some step(running), left))

Clause 212, line 90:

?task = running, ?step = some step(running), ?next = left

- deciding(running, some step(running))
- cases:possible(turnedAfter(running, some step(running), left))

### question 3(counting, \[endless(counting), never stops(counting)\])

Clause 25, line 101:

?task = counting, `V1` = \[endless(counting), never stops(counting)\]

- open stops(counting)

### open stops(counting)

Clause 248:

`A` = stops(counting), `Case` = \[endless(counting), never stops(counting)\], `Cs` = \[\[endless(counting), stops(counting)\]\], `Ls` = \[never stops(counting), endless(counting)\]

- cases:possible(stops(counting))
- cases:relevant(stops(counting), \[\[endless(counting), stops(counting)\]\])
- cases:solve(\[\[never stops(counting)\], \[endless(counting), stops(counting)\]\], cases:open(\[never stops(counting), endless(counting)\]))
- cases:shown(\[never stops(counting), endless(counting)\], \[endless(counting), never stops(counting)\])

### cases:relevant(stops(counting), \[\[endless(counting), stops(counting)\]\])

Clause 230:

`L` = stops(counting), `Cs` = \[\[endless(counting), stops(counting)\]\], `M` = never stops(counting), `_#0` = ?U13

- `once(or(unify(struct('$md:stops', 'counting'), never(never(struct('$md:stops', 'counting')))), and(not_unify(struct('$md:stops', 'counting'), never(U13)), unify(never(struct('$md:stops', 'counting')), never(struct('$md:stops', 'counting'))))))`
- cases:gather(\[stops(counting)\], \[never stops(counting)\], \[\[endless(counting), stops(counting)\]\])

### cases:gather(\[stops(counting)\], \[never stops(counting)\], \[\[endless(counting), stops(counting)\]\])

Clause 231:

`Ls` = \[stops(counting)\], `Seen` = \[never stops(counting)\], `Cs` = \[\[endless(counting), stops(counting)\]\], `All` = `all(struct('$md:stops', 'counting'))`, `Old` = `old(never(struct('$md:stops', 'counting')))`, `C` = ?V13, `_#0` = ?W13, `Arity90` = ?X13, `I` = ?Y13, `L` = ?Z13, `D` = ?A14, `_#1` = ?B14, `Arity91` = ?C14, `J` = ?D14, `K` = ?E14, `_#2` = ?F14, `Arity92` = ?G14, `H` = ?H14, `S` = ?I14, `Cs0` = \[\[endless(counting), stops(counting)\]\], `All93` = `all([struct('$md:endless', 'counting'), struct('$md:stops', 'counting')])`, `Item96` = ?J14, `_#3` = ?K14, `Arity98` = ?L14, `I94` = ?M14, `H95` = ?N14, `Before97` = ?O14, `New` = \[\[endless(counting), stops(counting)\]\], `Set` = `set([struct('$md:endless', 'counting'), struct('$md:stops', 'counting')])`, `_#4` = ?P14, `Arity99` = ?Q14, `_#5` = ?R14, `Arity100` = ?S14, `Next` = \[never stops(counting), stops(counting)\], `Met` = `met(never(struct('$md:stops', 'counting')), struct('$md:stops', 'counting'))`, `M` = ?T14, `_#6` = ?U14, `Arity101` = ?V14, `_#7` = ?W14, `Arity102` = ?X14, `_#8` = ?Y14, `_#9` = ?Z14, `Arity104` = ?A15, `I103` = ?B15, `Item103` = ?C15, `Ms0` = \[never endless(counting)\], `All105` = `all(never(struct('$md:endless', 'counting')))`, `Item108` = ?D15, `_#10` = ?E15, `Arity110` = ?F15, `I106` = ?G15, `H107` = ?H15, `Before109` = ?I15, `Ms` = \[never endless(counting)\]

- `univ(all(struct('$md:stops', 'counting')), ['all', struct('$md:stops', 'counting')])`
- `univ(old(never(struct('$md:stops', 'counting'))), ['old', never(struct('$md:stops', 'counting'))])`
- `findall_sorted(V13, and(functor(all(struct('$md:stops', 'counting')), W13, X13), struct('amounts:upto', X13, Y13), arg(Y13, all(struct('$md:stops', 'counting')), Z13), struct('cases:helps', Z13, V13), univ(A14, ['c', ...V13]), findall(1, and(functor(A14, B14, C14), struct('amounts:upto', C14, D14), arg(D14, A14, E14), functor(old(never(struct('$md:stops', 'counting'))), F14, G14), struct('amounts:upto', G14, H14), arg(H14, old(never(struct('$md:stops', 'counting'))), I14), identical(E14, I14)), [])), [[struct('$md:endless', 'counting'), struct('$md:stops', 'counting')]])`
- `univ(all([struct('$md:endless', 'counting'), struct('$md:stops', 'counting')]), ['all', [struct('$md:endless', 'counting'), struct('$md:stops', 'counting')]])`
- `findall(J14, and(functor(all([struct('$md:endless', 'counting'), struct('$md:stops', 'counting')]), K14, L14), struct('amounts:upto', L14, M14), arg(M14, all([struct('$md:endless', 'counting'), struct('$md:stops', 'counting')]), J14), once(or(eq(M14, 1), and(is(N14, sub(M14, 1)), arg(N14, all([struct('$md:endless', 'counting'), struct('$md:stops', 'counting')]), O14), not_identical(J14, O14))))), [[struct('$md:endless', 'counting'), struct('$md:stops', 'counting')]])`
- `univ(set([struct('$md:endless', 'counting'), struct('$md:stops', 'counting')]), ['set', [struct('$md:endless', 'counting'), struct('$md:stops', 'counting')]])`
- `findall(Z13, or(and(functor(old(never(struct('$md:stops', 'counting'))), P14, Q14), struct('amounts:upto', Q14, Y13), arg(Y13, old(never(struct('$md:stops', 'counting'))), Z13)), and(functor(all(struct('$md:stops', 'counting')), R14, S14), struct('amounts:upto', S14, Y13), arg(Y13, all(struct('$md:stops', 'counting')), Z13))), [never(struct('$md:stops', 'counting')), struct('$md:stops', 'counting')])`
- `univ(met(never(struct('$md:stops', 'counting')), struct('$md:stops', 'counting')), ['met', never(struct('$md:stops', 'counting')), struct('$md:stops', 'counting')])`
- `findall_sorted(T14, and(functor(set([struct('$md:endless', 'counting'), struct('$md:stops', 'counting')]), U14, V14), struct('amounts:upto', V14, Y13), arg(Y13, set([struct('$md:endless', 'counting'), struct('$md:stops', 'counting')]), V13), univ(A14, ['c', ...V13]), functor(A14, W14, X14), struct('amounts:upto', X14, D14), arg(D14, A14, E14), once(or(unify(E14, never(T14)), and(not_unify(E14, never(Y14)), unify(T14, never(E14))))), findall(1, and(functor(met(never(struct('$md:stops', 'counting')), struct('$md:stops', 'counting')), Z14, A15), struct('amounts:upto', A15, B15), arg(B15, met(never(struct('$md:stops', 'counting')), struct('$md:stops', 'counting')), C15), identical(C15, T14)), [])), [never(struct('$md:endless', 'counting'))])`
- `univ(all(never(struct('$md:endless', 'counting'))), ['all', never(struct('$md:endless', 'counting'))])`
- `findall(D15, and(functor(all(never(struct('$md:endless', 'counting'))), E15, F15), struct('amounts:upto', F15, G15), arg(G15, all(never(struct('$md:endless', 'counting'))), D15), once(or(eq(G15, 1), and(is(H15, sub(G15, 1)), arg(H15, all(never(struct('$md:endless', 'counting'))), I15), not_identical(D15, I15))))), [never(struct('$md:endless', 'counting'))])`
- cases:further(\[never endless(counting)\], \[never stops(counting), stops(counting)\], \[\[endless(counting), stops(counting)\]\], \[\[endless(counting), stops(counting)\]\])

### cases:further(\[never endless(counting)\], \[never stops(counting), stops(counting)\], \[\[endless(counting), stops(counting)\]\], \[\[endless(counting), stops(counting)\]\])

Clause 233:

`L` = never endless(counting), `Ls` = "\[\]", `Seen` = \[never stops(counting), stops(counting)\], `New` = \[\[endless(counting), stops(counting)\]\], `Cs` = \[\[endless(counting), stops(counting)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:endless', 'counting'), struct('$md:stops', 'counting')])`, `More` = more, `C` = ?J15, `_#0` = ?K15, `Arity111` = ?L15, `I` = ?M15, `_#1` = ?N15, `Arity112` = ?O15

- cases:gather(\[never endless(counting)\], \[never stops(counting), stops(counting)\], "\[\]")
- `univ(set([struct('$md:endless', 'counting'), struct('$md:stops', 'counting')]), ['set', [struct('$md:endless', 'counting'), struct('$md:stops', 'counting')]])`
- `univ('more', ['more'])`
- `findall(J15, or(and(functor(set([struct('$md:endless', 'counting'), struct('$md:stops', 'counting')]), K15, L15), struct('amounts:upto', L15, M15), arg(M15, set([struct('$md:endless', 'counting'), struct('$md:stops', 'counting')]), J15)), and(functor('more', N15, O15), struct('amounts:upto', O15, M15), arg(M15, 'more', J15))), [[struct('$md:endless', 'counting'), struct('$md:stops', 'counting')]])`

### cases:gather(\[never endless(counting)\], \[never stops(counting), stops(counting)\], "\[\]")

Clause 231:

`Ls` = \[never endless(counting)\], `Seen` = \[never stops(counting), stops(counting)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:endless', 'counting')))`, `Old` = `old(never(struct('$md:stops', 'counting')), struct('$md:stops', 'counting'))`, `C` = ?P15, `_#0` = ?Q15, `Arity90` = ?R15, `I` = ?S15, `L` = ?T15, `D` = ?U15, `_#1` = ?V15, `Arity91` = ?W15, `J` = ?X15, `K` = ?Y15, `_#2` = ?Z15, `Arity92` = ?A16, `H` = ?B16, `S` = ?C16, `Cs0` = "\[\]", `All93` = all, `Item96` = ?D16, `_#3` = ?E16, `Arity98` = ?F16, `I94` = ?G16, `H95` = ?H16, `Before97` = ?I16, `New` = "\[\]", `Set` = set, `_#4` = ?J16, `Arity99` = ?K16, `_#5` = ?L16, `Arity100` = ?M16, `Next` = \[never stops(counting), stops(counting), never endless(counting)\], `Met` = `met(never(struct('$md:stops', 'counting')), struct('$md:stops', 'counting'), never(struct('$md:endless', 'counting')))`, `M` = ?N16, `_#6` = ?O16, `Arity101` = ?P16, `_#7` = ?Q16, `Arity102` = ?R16, `_#8` = ?S16, `_#9` = ?T16, `Arity104` = ?U16, `I103` = ?V16, `Item103` = ?W16, `Ms0` = "\[\]", `All105` = all, `Item108` = ?X16, `_#10` = ?Y16, `Arity110` = ?Z16, `I106` = ?A17, `H107` = ?B17, `Before109` = ?C17, `Ms` = "\[\]"

- `univ(all(never(struct('$md:endless', 'counting'))), ['all', never(struct('$md:endless', 'counting'))])`
- `univ(old(never(struct('$md:stops', 'counting')), struct('$md:stops', 'counting')), ['old', never(struct('$md:stops', 'counting')), struct('$md:stops', 'counting')])`
- `findall_sorted(P15, and(functor(all(never(struct('$md:endless', 'counting'))), Q15, R15), struct('amounts:upto', R15, S15), arg(S15, all(never(struct('$md:endless', 'counting'))), T15), struct('cases:helps', T15, P15), univ(U15, ['c', ...P15]), findall(1, and(functor(U15, V15, W15), struct('amounts:upto', W15, X15), arg(X15, U15, Y15), functor(old(never(struct('$md:stops', 'counting')), struct('$md:stops', 'counting')), Z15, A16), struct('amounts:upto', A16, B16), arg(B16, old(never(struct('$md:stops', 'counting')), struct('$md:stops', 'counting')), C16), identical(Y15, C16)), [])), [])`
- `univ('all', ['all'])`
- `findall(D16, and(functor('all', E16, F16), struct('amounts:upto', F16, G16), arg(G16, 'all', D16), once(or(eq(G16, 1), and(is(H16, sub(G16, 1)), arg(H16, 'all', I16), not_identical(D16, I16))))), [])`
- `univ('set', ['set'])`
- `findall(T15, or(and(functor(old(never(struct('$md:stops', 'counting')), struct('$md:stops', 'counting')), J16, K16), struct('amounts:upto', K16, S15), arg(S15, old(never(struct('$md:stops', 'counting')), struct('$md:stops', 'counting')), T15)), and(functor(all(never(struct('$md:endless', 'counting'))), L16, M16), struct('amounts:upto', M16, S15), arg(S15, all(never(struct('$md:endless', 'counting'))), T15))), [never(struct('$md:stops', 'counting')), struct('$md:stops', 'counting'), never(struct('$md:endless', 'counting'))])`
- `univ(met(never(struct('$md:stops', 'counting')), struct('$md:stops', 'counting'), never(struct('$md:endless', 'counting'))), ['met', never(struct('$md:stops', 'counting')), struct('$md:stops', 'counting'), never(struct('$md:endless', 'counting'))])`
- `findall_sorted(N16, and(functor('set', O16, P16), struct('amounts:upto', P16, S15), arg(S15, 'set', P15), univ(U15, ['c', ...P15]), functor(U15, Q16, R16), struct('amounts:upto', R16, X15), arg(X15, U15, Y15), once(or(unify(Y15, never(N16)), and(not_unify(Y15, never(S16)), unify(N16, never(Y15))))), findall(1, and(functor(met(never(struct('$md:stops', 'counting')), struct('$md:stops', 'counting'), never(struct('$md:endless', 'counting'))), T16, U16), struct('amounts:upto', U16, V16), arg(V16, met(never(struct('$md:stops', 'counting')), struct('$md:stops', 'counting'), never(struct('$md:endless', 'counting'))), W16), identical(W16, N16)), [])), [])`
- `univ('all', ['all'])`
- `findall(X16, and(functor('all', Y16, Z16), struct('amounts:upto', Z16, A17), arg(A17, 'all', X16), once(or(eq(A17, 1), and(is(B17, sub(A17, 1)), arg(B17, 'all', C17), not_identical(X16, C17))))), [])`
- cases:further("\[\]", \[never stops(counting), stops(counting), never endless(counting)\], "\[\]", "\[\]")

### cases:shown(\[never stops(counting), endless(counting)\], \[endless(counting), never stops(counting)\])

Clause 250:

`Ls` = \[never stops(counting), endless(counting)\], `Case` = \[endless(counting), never stops(counting)\], `Old` = `old(never(struct('$md:stops', 'counting')), struct('$md:endless', 'counting'))`, `K` = ?D17, `_#0` = ?E17, `Arity136` = ?F17, `I` = ?G17, `L` = ?H17, `M` = ?I17, `_#1` = ?J17, `C` = ?K17, `D` = ?L17, `_#2` = ?M17, `Arity137` = ?N17, `J` = ?O17, `_#3` = ?P17, `Arity139` = ?Q17, `I138` = ?R17, `Item138` = ?S17, `_#4` = ?T17, `Arity140` = ?U17, `H` = ?V17, `N` = ?W17, `P` = ?X17, `_#5` = ?Y17, `_#6` = ?Z17, `Arity142` = ?A18, `I141` = ?B18, `Item141` = ?C18, `Ks0` = "\[\]", `All143` = all, `Item146` = ?D18, `_#7` = ?E18, `Arity148` = ?F18, `I144` = ?G18, `H145` = ?H18, `Before147` = ?I18, `Ks` = "\[\]"

- `univ(old(never(struct('$md:stops', 'counting')), struct('$md:endless', 'counting')), ['old', never(struct('$md:stops', 'counting')), struct('$md:endless', 'counting')])`
- `findall_sorted(D17, and(functor(old(never(struct('$md:stops', 'counting')), struct('$md:endless', 'counting')), E17, F17), struct('amounts:upto', F17, G17), arg(G17, old(never(struct('$md:stops', 'counting')), struct('$md:endless', 'counting')), H17), once(or(unify(H17, never(I17)), and(not_unify(H17, never(J17)), unify(I17, never(H17))))), struct('cases:clause', I17, K17), univ(L17, ['c', ...K17]), functor(L17, M17, N17), struct('amounts:upto', N17, O17), arg(O17, L17, D17), findall(1, and(functor(old(never(struct('$md:stops', 'counting')), struct('$md:endless', 'counting')), P17, Q17), struct('amounts:upto', Q17, R17), arg(R17, old(never(struct('$md:stops', 'counting')), struct('$md:endless', 'counting')), S17), identical(S17, D17)), []), findall(1, and(functor(L17, T17, U17), struct('amounts:upto', U17, V17), arg(V17, L17, W17), not_identical(W17, D17), once(or(unify(W17, never(X17)), and(not_unify(W17, never(Y17)), unify(X17, never(W17))))), findall(1, and(functor(old(never(struct('$md:stops', 'counting')), struct('$md:endless', 'counting')), Z17, A18), struct('amounts:upto', A18, B18), arg(B18, old(never(struct('$md:stops', 'counting')), struct('$md:endless', 'counting')), C18), identical(C18, X17)), []), not(struct('cases:settled', X17))), [])), [])`
- `univ('all', ['all'])`
- `findall(D18, and(functor('all', E18, F18), struct('amounts:upto', F18, G18), arg(G18, 'all', D18), once(or(eq(G18, 1), and(is(H18, sub(G18, 1)), arg(H18, 'all', I18), not_identical(D18, I18))))), [])`
- cases:completed("\[\]", \[never stops(counting), endless(counting)\], \[endless(counting), never stops(counting)\])

### check 1 holds(7, on)

Clause 27, line 107:

?number = 7, ?state = on, ?any = ?J18, `List0` = \[on\], `Total0` = 1

- lampAfter(7, on)
- every ?J18 for lampAfter(7, ?J18): \[on\]
- 1 = count(\[on\])
- 1 = 1

### check 1 holds(1000000000000000000000000000001, on)

Clause 27, line 107:

?number = 1000000000000000000000000000001, ?state = on, ?any = ?J18, `List0` = \[on\], `Total0` = 1

- lampAfter(1000000000000000000000000000001, on)
- every ?J18 for lampAfter(1000000000000000000000000000001, ?J18): \[on\]
- 1 = count(\[on\])
- 1 = 1

### check 1 holds(1000000, off)

Clause 27, line 107:

?number = 1000000, ?state = off, ?any = ?J18, `List0` = \[off\], `Total0` = 1

- lampAfter(1000000, off)
- every ?J18 for lampAfter(1000000, ?J18): \[off\]
- 1 = count(\[off\])
- 1 = 1

## Derived facts

### question 1(?K18, ?L18)

- question 1(7, on)
- question 1(1000000000000000000000000000001, on)
- question 1(1000000, off)

### lampAfter(?K18, ?L18)

- lampAfter(7, on)
- lampAfter(1000000000000000000000000000001, on)
- lampAfter(1000000, off)

### question 2(?K18)

- question 2(pressing)
- question 2(running)

### cases:possible(?K18)

- cases:possible(endless(pressing))
- cases:possible(stops(pressing))
- cases:possible(endless(running))
- cases:possible(stops(running))
- cases:possible(endless(counting))
- cases:possible(stops(counting))
- cases:possible(left(pressing, on))
- cases:possible(left(pressing, off))
- cases:possible(left(running, left))
- cases:possible(left(running, right))
- cases:possible(put(pressing, some step(pressing), on))
- cases:possible(put(pressing, some step(pressing), off))
- cases:possible(put(running, some step(running), left))
- cases:possible(put(running, some step(running), right))
- cases:possible(turnedAfter(pressing, some step(pressing), off))
- cases:possible(turnedAfter(pressing, some step(pressing), on))
- cases:possible(turnedAfter(running, some step(running), right))
- cases:possible(turnedAfter(running, some step(running), left))

### cases:clause(?K18, ?L18)

- cases:clause(endless(pressing), \[endless(pressing), stops(pressing)\])
- cases:clause(stops(pressing), \[endless(pressing), stops(pressing)\])
- cases:clause(endless(running), \[endless(running), stops(running)\])
- cases:clause(stops(running), \[endless(running), stops(running)\])
- cases:clause(endless(counting), \[endless(counting), stops(counting)\])
- cases:clause(stops(counting), \[endless(counting), stops(counting)\])
- cases:clause(left(pressing, on), \[left(pressing, on), left(pressing, off)\])
- cases:clause(left(pressing, off), \[left(pressing, on), left(pressing, off)\])
- cases:clause(left(pressing, off), \[left(pressing, off), left(pressing, on)\])
- cases:clause(left(pressing, on), \[left(pressing, off), left(pressing, on)\])
- cases:clause(left(running, left), \[left(running, left), left(running, right)\])
- cases:clause(left(running, right), \[left(running, left), left(running, right)\])
- cases:clause(left(running, right), \[left(running, right), left(running, left)\])
- cases:clause(left(running, left), \[left(running, right), left(running, left)\])
- cases:clause(never endless(pressing), \[never endless(pressing), never stops(pressing)\])
- cases:clause(never stops(pressing), \[never endless(pressing), never stops(pressing)\])
- cases:clause(never endless(running), \[never endless(running), never stops(running)\])
- cases:clause(never stops(running), \[never endless(running), never stops(running)\])
- cases:clause(never endless(counting), \[never endless(counting), never stops(counting)\])
- cases:clause(never stops(counting), \[never endless(counting), never stops(counting)\])
- cases:clause(put(pressing, some step(pressing), on), \[put(pressing, some step(pressing), on), never left(pressing, on)\])
- cases:clause(never left(pressing, on), \[put(pressing, some step(pressing), on), never left(pressing, on)\])
- cases:clause(put(pressing, some step(pressing), off), \[put(pressing, some step(pressing), off), never left(pressing, off)\])
- cases:clause(never left(pressing, off), \[put(pressing, some step(pressing), off), never left(pressing, off)\])
- cases:clause(put(running, some step(running), left), \[put(running, some step(running), left), never left(running, left)\])
- cases:clause(never left(running, left), \[put(running, some step(running), left), never left(running, left)\])
- cases:clause(put(running, some step(running), right), \[put(running, some step(running), right), never left(running, right)\])
- cases:clause(never left(running, right), \[put(running, some step(running), right), never left(running, right)\])
- cases:clause(turnedAfter(pressing, some step(pressing), off), \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\])
- cases:clause(never endless(pressing), \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\])
- cases:clause(never put(pressing, some step(pressing), on), \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\])
- cases:clause(turnedAfter(pressing, some step(pressing), on), \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\])
- cases:clause(never endless(pressing), \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\])
- cases:clause(never put(pressing, some step(pressing), off), \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\])
- cases:clause(turnedAfter(running, some step(running), right), \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\])
- cases:clause(never endless(running), \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\])
- cases:clause(never put(running, some step(running), left), \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\])
- cases:clause(turnedAfter(running, some step(running), left), \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\])
- cases:clause(never endless(running), \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\])
- cases:clause(never put(running, some step(running), right), \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\])
- cases:clause(never turnedAfter(pressing, some step(pressing), off), \[never turnedAfter(pressing, some step(pressing), off)\])
- cases:clause(never turnedAfter(pressing, some step(pressing), on), \[never turnedAfter(pressing, some step(pressing), on)\])
- cases:clause(never turnedAfter(running, some step(running), right), \[never turnedAfter(running, some step(running), right)\])
- cases:clause(never turnedAfter(running, some step(running), left), \[never turnedAfter(running, some step(running), left)\])

### deciding(?K18, ?L18)

- deciding(pressing, some step(pressing))
- deciding(running, some step(running))

### put(?K18, ?L18, ?M18)

No answers.

### turnedAfter(?K18, ?L18, ?M18)

No answers.

### cases:denial(?K18)

- cases:denial(endless(pressing))
- cases:denial(endless(running))
- cases:denial(endless(counting))
- cases:denial(turnedAfter(pressing, some step(pressing), off))
- cases:denial(turnedAfter(pressing, some step(pressing), on))
- cases:denial(turnedAfter(running, some step(running), right))
- cases:denial(turnedAfter(running, some step(running), left))

### question 3(?K18, ?L18)

- question 3(counting, \[endless(counting), never stops(counting)\])

### check 1 holds(?K18, ?L18)

- check 1 holds(7, on)
- check 1 holds(1000000000000000000000000000001, on)
- check 1 holds(1000000, off)

### check 1 fails(?K18, ?L18)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(7, on)
- question 1(1000000000000000000000000000001, on)
- question 1(1000000, off)

### lampAfter(?C, ?D)

- lampAfter(7, on)
- lampAfter(1000000000000000000000000000001, on)
- lampAfter(1000000, off)

### md:number(7)

Yes.

### md:compare(ne, `mul(2, floor(div(7, 2)))`, 7)

Yes.

### md:eval(`mul(2, floor(div(7, 2)))`, ?E)

- md:eval(`mul(2, floor(div(7, 2)))`, 6)

### md:eval\_args(\[2, `floor(div(7, 2))`\], ?F)

- md:eval\_args(\[2, `floor(div(7, 2))`\], \[2, 3\])

### md:eval(`floor(div(7, 2))`, ?G)

- md:eval(`floor(div(7, 2))`, 3)

### md:eval\_args(\[`div(7, 2)`\], ?H)

- md:eval\_args(\[`div(7, 2)`\], \[3.5\])

### md:eval(`div(7, 2)`, ?I)

- md:eval(`div(7, 2)`, 3.5)

### md:eval\_args(\[7, 2\], ?J)

- md:eval\_args(\[7, 2\], \[7, 2\])

### md:apply(div, \[7, 2\], ?K)

- md:apply(div, \[7, 2\], 3.5)

### md:calculate(div, \[7, 2\], ?L)

- md:calculate(div, \[7, 2\], 3.5)

### md:srl\_calculate(div, `decimal(7, 0)`, `decimal(2, 0)`, `decimal(M, N)`)

- md:srl\_calculate(div, `decimal(7, 0)`, `decimal(2, 0)`, 3.5)

### md:srl\_decimal\_places(2, 7, ?O)

- md:srl\_decimal\_places(2, 7, 1)

### md:srl\_decimal\_factors(2, 2, 0, ?P, ?Q)

- md:srl\_decimal\_factors(2, 2, 0, 1, 1)

### md:srl\_decimal\_factors\_(2, 2, 0, ?R, ?S)

- md:srl\_decimal\_factors\_(2, 2, 0, 1, 1)

### md:srl\_decimal\_factors\_(1, 2, 1, ?T, ?U)

- md:srl\_decimal\_factors\_(1, 2, 1, 1, 1)

### md:srl\_decimal\_factors(1, 5, 0, ?V, ?W)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?X, ?Y)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 7, 2, 1, 0, ?Z)

- md:srl\_decimal\_precision(1, 7, 2, 1, 0, 1)

### md:srl\_decimal\_round(35, 0, 2, ?A1)

- md:srl\_decimal\_round(35, 0, 2, 35)

### md:srl\_decimal\_round\_(-2, 35, ?B1)

- md:srl\_decimal\_round\_(-2, 35, 35)

### md:srl\_decimal\_quotient\_sign(7, 2, 35, ?C1)

- md:srl\_decimal\_quotient\_sign(7, 2, 35, 35)

### md:srl\_float\_operand(`decimal(7, 0)`)

No.

### md:shortest(35, 1, ?D1)

- md:shortest(35, 1, 3.5)

### md:apply(floor, \[3.5\], ?E1)

- md:apply(floor, \[3.5\], 3)

### md:calculate(floor, \[3.5\], ?F1)

- md:calculate(floor, \[3.5\], 3)

### md:srl\_unary(floor, 3.5, ?G1)

- md:srl\_unary(floor, 3.5, 3)

### md:srl\_float\_operand(3.5)

No.

### md:apply(mul, \[2, 3\], ?H1)

- md:apply(mul, \[2, 3\], 6)

### md:calculate(mul, \[2, 3\], ?I1)

- md:calculate(mul, \[2, 3\], 6)

### md:shortest(6, 0, ?J1)

- md:shortest(6, 0, 6)

### md:order(6, 7, ?K1)

- md:order(6, 7, "\<")

### md:srl\_compare(6, 7, ?L1)

- md:srl\_compare(6, 7, "\<")

### md:number(1000000)

Yes.

### md:compare(ne, `mul(2, floor(div(1000000, 2)))`, 1000000)

No.

### md:eval(`mul(2, floor(div(1000000, 2)))`, ?M1)

- md:eval(`mul(2, floor(div(1000000, 2)))`, 1000000)

### md:eval\_args(\[2, `floor(div(1000000, 2))`\], ?N1)

- md:eval\_args(\[2, `floor(div(1000000, 2))`\], \[2, 500000\])

### md:eval(`floor(div(1000000, 2))`, ?O1)

- md:eval(`floor(div(1000000, 2))`, 500000)

### md:eval\_args(\[`div(1000000, 2)`\], ?P1)

- md:eval\_args(\[`div(1000000, 2)`\], \[500000\])

### md:eval(`div(1000000, 2)`, ?Q1)

- md:eval(`div(1000000, 2)`, 500000)

### md:eval\_args(\[1000000, 2\], ?R1)

- md:eval\_args(\[1000000, 2\], \[1000000, 2\])

### md:apply(div, \[1000000, 2\], ?S1)

- md:apply(div, \[1000000, 2\], 500000)

### md:calculate(div, \[1000000, 2\], ?T1)

- md:calculate(div, \[1000000, 2\], 500000)

### md:srl\_calculate(div, `decimal(1000000, 0)`, `decimal(2, 0)`, `decimal(U1, V1)`)

- md:srl\_calculate(div, `decimal(1000000, 0)`, `decimal(2, 0)`, `decimal(500000, 0)`)

### md:srl\_decimal\_places(1, 500000, ?W1)

- md:srl\_decimal\_places(1, 500000, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?X1, ?Y1)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?Z1, ?A2)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_precision(1, 500000, 1, 0, 0, ?B2)

- md:srl\_decimal\_precision(1, 500000, 1, 0, 0, 0)

### md:srl\_decimal\_round(500000, 0, 1, ?C2)

- md:srl\_decimal\_round(500000, 0, 1, 500000)

### md:srl\_decimal\_round\_(-1, 500000, ?D2)

- md:srl\_decimal\_round\_(-1, 500000, 500000)

### md:srl\_decimal\_quotient\_sign(1000000, 2, 500000, ?E2)

- md:srl\_decimal\_quotient\_sign(1000000, 2, 500000, 500000)

### md:srl\_float\_operand(`decimal(1000000, 0)`)

No.

### md:shortest(500000, 0, ?F2)

- md:shortest(500000, 0, 500000)

### md:apply(floor, \[500000\], ?G2)

- md:apply(floor, \[500000\], 500000)

### md:calculate(floor, \[500000\], ?H2)

- md:calculate(floor, \[500000\], 500000)

### md:srl\_unary(floor, 500000, ?I2)

- md:srl\_unary(floor, 500000, 500000)

### md:srl\_float\_operand(500000)

Yes.

### md:apply(mul, \[2, 500000\], ?J2)

- md:apply(mul, \[2, 500000\], 1000000)

### md:calculate(mul, \[2, 500000\], ?K2)

- md:calculate(mul, \[2, 500000\], 1000000)

### md:shortest(1000000, 0, ?L2)

- md:shortest(1000000, 0, 1000000)

### md:order(1000000, 1000000, ?M2)

- md:order(1000000, 1000000, "=")

### md:srl\_compare(1000000, 1000000, ?N2)

- md:srl\_compare(1000000, 1000000, "=")

### md:number(1000000000000000000000000000001)

Yes.

### md:compare(ne, `mul(2, floor(div(1000000000000000000000000000001, 2)))`, 1000000000000000000000000000001)

Yes.

### md:eval(`mul(2, floor(div(1000000000000000000000000000001, 2)))`, ?O2)

- md:eval(`mul(2, floor(div(1000000000000000000000000000001, 2)))`, 1000000000000000000000000000000)

### md:eval\_args(\[2, `floor(div(1000000000000000000000000000001, 2))`\], ?P2)

- md:eval\_args(\[2, `floor(div(1000000000000000000000000000001, 2))`\], \[2, 500000000000000000000000000000\])

### md:eval(`floor(div(1000000000000000000000000000001, 2))`, ?Q2)

- md:eval(`floor(div(1000000000000000000000000000001, 2))`, 500000000000000000000000000000)

### md:eval\_args(\[`div(1000000000000000000000000000001, 2)`\], ?R2)

- md:eval\_args(\[`div(1000000000000000000000000000001, 2)`\], \[500000000000000000000000000000.5\])

### md:eval(`div(1000000000000000000000000000001, 2)`, ?S2)

- md:eval(`div(1000000000000000000000000000001, 2)`, 500000000000000000000000000000.5)

### md:eval\_args(\[1000000000000000000000000000001, 2\], ?T2)

- md:eval\_args(\[1000000000000000000000000000001, 2\], \[1000000000000000000000000000001, 2\])

### md:apply(div, \[1000000000000000000000000000001, 2\], ?U2)

- md:apply(div, \[1000000000000000000000000000001, 2\], 500000000000000000000000000000.5)

### md:calculate(div, \[1000000000000000000000000000001, 2\], ?V2)

- md:calculate(div, \[1000000000000000000000000000001, 2\], 500000000000000000000000000000.5)

### md:srl\_calculate(div, `decimal(1000000000000000000000000000001, 0)`, `decimal(2, 0)`, `decimal(W2, X2)`)

- md:srl\_calculate(div, `decimal(1000000000000000000000000000001, 0)`, `decimal(2, 0)`, 500000000000000000000000000000.5)

### md:srl\_decimal\_places(2, 1000000000000000000000000000001, ?Y2)

- md:srl\_decimal\_places(2, 1000000000000000000000000000001, 1)

### md:srl\_decimal\_precision(1, 1000000000000000000000000000001, 2, 1, 0, ?Z2)

- md:srl\_decimal\_precision(1, 1000000000000000000000000000001, 2, 1, 0, 1)

### md:srl\_decimal\_round(5000000000000000000000000000005, 0, 2, ?A3)

- md:srl\_decimal\_round(5000000000000000000000000000005, 0, 2, 5000000000000000000000000000005)

### md:srl\_decimal\_round\_(-2, 5000000000000000000000000000005, ?B3)

- md:srl\_decimal\_round\_(-2, 5000000000000000000000000000005, 5000000000000000000000000000005)

### md:srl\_decimal\_quotient\_sign(1000000000000000000000000000001, 2, 5000000000000000000000000000005, ?C3)

- md:srl\_decimal\_quotient\_sign(1000000000000000000000000000001, 2, 5000000000000000000000000000005, 5000000000000000000000000000005)

### md:srl\_float\_operand(`decimal(1000000000000000000000000000001, 0)`)

No.

### md:shortest(5000000000000000000000000000005, 1, ?D3)

- md:shortest(5000000000000000000000000000005, 1, 500000000000000000000000000000.5)

### md:apply(floor, \[500000000000000000000000000000.5\], ?E3)

- md:apply(floor, \[500000000000000000000000000000.5\], 500000000000000000000000000000)

### md:calculate(floor, \[500000000000000000000000000000.5\], ?F3)

- md:calculate(floor, \[500000000000000000000000000000.5\], 500000000000000000000000000000)

### md:srl\_unary(floor, 500000000000000000000000000000.5, ?G3)

- md:srl\_unary(floor, 500000000000000000000000000000.5, 500000000000000000000000000000)

### md:srl\_float\_operand(500000000000000000000000000000.5)

No.

### md:apply(mul, \[2, 500000000000000000000000000000\], ?H3)

- md:apply(mul, \[2, 500000000000000000000000000000\], 1000000000000000000000000000000)

### md:calculate(mul, \[2, 500000000000000000000000000000\], ?I3)

- md:calculate(mul, \[2, 500000000000000000000000000000\], 1000000000000000000000000000000)

### md:shortest(1000000000000000000000000000000, 0, ?J3)

- md:shortest(1000000000000000000000000000000, 0, 1000000000000000000000000000000)

### md:order(1000000000000000000000000000000, 1000000000000000000000000000001, ?K3)

- md:order(1000000000000000000000000000000, 1000000000000000000000000000001, "\<")

### md:srl\_compare(1000000000000000000000000000000, 1000000000000000000000000000001, ?L3)

- md:srl\_compare(1000000000000000000000000000000, 1000000000000000000000000000001, "\<")

### md:compare(eq, `mul(2, floor(div(7, 2)))`, 7)

No.

### md:compare(eq, `mul(2, floor(div(1000000, 2)))`, 1000000)

Yes.

### md:compare(eq, `mul(2, floor(div(1000000000000000000000000000001, 2)))`, 1000000000000000000000000000001)

No.

### question 2(?M3)

- question 2(pressing)
- question 2(running)

### certain never endless(?N3)

- certain never endless(pressing)
- certain never endless(running)

### cases:possible(never endless(?O3))

No answers.

### cases:possible(endless(?O3))

- cases:possible(endless(pressing))
- cases:possible(endless(running))
- cases:possible(endless(counting))

### cases:relevant(never endless(pressing), ?P3)

- cases:relevant(never endless(pressing), \[\[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

### cases:gather(\[never endless(pressing)\], \[endless(pressing)\], ?Q3)

- cases:gather(\[never endless(pressing)\], \[endless(pressing)\], \[\[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

### amounts:upto(1, ?R3)

- amounts:upto(1, 1)

### cases:helps(never endless(pressing), ?S3)

- cases:helps(never endless(pressing), \[never endless(pressing), never stops(pressing)\])
- cases:helps(never endless(pressing), \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\])
- cases:helps(never endless(pressing), \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\])

### cases:settled(never endless(pressing))

No.

### cases:clause(never endless(pressing), \[never endless(pressing)\])

No.

### cases:clause(never endless(pressing), ?T3)

- cases:clause(never endless(pressing), \[never endless(pressing), never stops(pressing)\])
- cases:clause(never endless(pressing), \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\])
- cases:clause(never endless(pressing), \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\])

### amounts:upto(2, ?U3)

- amounts:upto(2, 1)
- amounts:upto(2, 2)

### cases:settled(never stops(pressing))

No.

### cases:clause(never stops(pressing), \[never stops(pressing)\])

No.

### cases:clause(stops(pressing), ?_99)

- cases:clause(stops(pressing), \[endless(pressing), stops(pressing)\])

### amounts:upto(3, ?U3)

- amounts:upto(3, 1)
- amounts:upto(3, 2)
- amounts:upto(3, 3)

### cases:settled(turnedAfter(pressing, some step(pressing), off))

No.

### cases:clause(turnedAfter(pressing, some step(pressing), off), \[turnedAfter(pressing, some step(pressing), off)\])

No.

### cases:clause(never turnedAfter(pressing, some step(pressing), off), ?_99)

- cases:clause(never turnedAfter(pressing, some step(pressing), off), \[never turnedAfter(pressing, some step(pressing), off)\])

### cases:settled(never put(pressing, some step(pressing), on))

No.

### cases:clause(never put(pressing, some step(pressing), on), \[never put(pressing, some step(pressing), on)\])

No.

### cases:clause(put(pressing, some step(pressing), on), ?_99)

- cases:clause(put(pressing, some step(pressing), on), \[put(pressing, some step(pressing), on), never left(pressing, on)\])

### cases:settled(turnedAfter(pressing, some step(pressing), on))

No.

### cases:clause(turnedAfter(pressing, some step(pressing), on), \[turnedAfter(pressing, some step(pressing), on)\])

No.

### cases:clause(never turnedAfter(pressing, some step(pressing), on), ?_99)

- cases:clause(never turnedAfter(pressing, some step(pressing), on), \[never turnedAfter(pressing, some step(pressing), on)\])

### cases:settled(never put(pressing, some step(pressing), off))

No.

### cases:clause(never put(pressing, some step(pressing), off), \[never put(pressing, some step(pressing), off)\])

No.

### cases:clause(put(pressing, some step(pressing), off), ?_99)

- cases:clause(put(pressing, some step(pressing), off), \[put(pressing, some step(pressing), off), never left(pressing, off)\])

### amounts:upto(5, ?W3)

- amounts:upto(5, 1)
- amounts:upto(5, 2)
- amounts:upto(5, 3)
- amounts:upto(5, 4)
- amounts:upto(5, 5)

### amounts:upto(4, ?X3)

- amounts:upto(4, 1)
- amounts:upto(4, 2)
- amounts:upto(4, 3)
- amounts:upto(4, 4)

### cases:further(\[stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[endless(pressing), never endless(pressing)\], \[\[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\]\], ?Y3)

- cases:further(\[stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[endless(pressing), never endless(pressing)\], \[\[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\]\], \[\[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

### cases:gather(\[stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[endless(pressing), never endless(pressing)\], ?Z3)

- cases:gather(\[stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[endless(pressing), never endless(pressing)\], \[\[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

### cases:helps(stops(pressing), ?A4)

- cases:helps(stops(pressing), \[endless(pressing), stops(pressing)\])

### cases:settled(stops(pressing))

No.

### cases:clause(stops(pressing), \[stops(pressing)\])

No.

### cases:clause(stops(pressing), ?B4)

- cases:clause(stops(pressing), \[endless(pressing), stops(pressing)\])

### cases:settled(endless(pressing))

No.

### cases:clause(endless(pressing), \[endless(pressing)\])

No.

### cases:clause(never endless(pressing), ?_106)

- cases:clause(never endless(pressing), \[never endless(pressing), never stops(pressing)\])
- cases:clause(never endless(pressing), \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\])
- cases:clause(never endless(pressing), \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\])

### cases:helps(never turnedAfter(pressing, some step(pressing), off), ?A4)

- cases:helps(never turnedAfter(pressing, some step(pressing), off), \[never turnedAfter(pressing, some step(pressing), off)\])

### cases:settled(never turnedAfter(pressing, some step(pressing), off))

Yes.

### cases:clause(never turnedAfter(pressing, some step(pressing), off), \[never turnedAfter(pressing, some step(pressing), off)\])

Yes.

### cases:helps(never turnedAfter(pressing, some step(pressing), on), ?A4)

- cases:helps(never turnedAfter(pressing, some step(pressing), on), \[never turnedAfter(pressing, some step(pressing), on)\])

### cases:settled(never turnedAfter(pressing, some step(pressing), on))

Yes.

### cases:clause(never turnedAfter(pressing, some step(pressing), on), \[never turnedAfter(pressing, some step(pressing), on)\])

Yes.

### cases:helps(put(pressing, some step(pressing), off), ?A4)

- cases:helps(put(pressing, some step(pressing), off), \[put(pressing, some step(pressing), off), never left(pressing, off)\])

### cases:settled(put(pressing, some step(pressing), off))

No.

### cases:clause(put(pressing, some step(pressing), off), \[put(pressing, some step(pressing), off)\])

No.

### cases:clause(put(pressing, some step(pressing), off), ?D4)

- cases:clause(put(pressing, some step(pressing), off), \[put(pressing, some step(pressing), off), never left(pressing, off)\])

### cases:settled(never left(pressing, off))

No.

### cases:clause(never left(pressing, off), \[never left(pressing, off)\])

No.

### cases:clause(left(pressing, off), ?_108)

- cases:clause(left(pressing, off), \[left(pressing, on), left(pressing, off)\])
- cases:clause(left(pressing, off), \[left(pressing, off), left(pressing, on)\])

### cases:helps(put(pressing, some step(pressing), on), ?A4)

- cases:helps(put(pressing, some step(pressing), on), \[put(pressing, some step(pressing), on), never left(pressing, on)\])

### cases:settled(put(pressing, some step(pressing), on))

No.

### cases:clause(put(pressing, some step(pressing), on), \[put(pressing, some step(pressing), on)\])

No.

### cases:clause(put(pressing, some step(pressing), on), ?F4)

- cases:clause(put(pressing, some step(pressing), on), \[put(pressing, some step(pressing), on), never left(pressing, on)\])

### cases:settled(never left(pressing, on))

No.

### cases:clause(never left(pressing, on), \[never left(pressing, on)\])

No.

### cases:clause(left(pressing, on), ?_110)

- cases:clause(left(pressing, on), \[left(pressing, on), left(pressing, off)\])
- cases:clause(left(pressing, on), \[left(pressing, off), left(pressing, on)\])

### amounts:upto(7, ?H4)

- amounts:upto(7, 1)
- amounts:upto(7, 2)
- amounts:upto(7, 3)
- amounts:upto(7, 4)
- amounts:upto(7, 5)
- amounts:upto(7, 6)
- amounts:upto(7, 7)

### amounts:upto(6, ?I4)

- amounts:upto(6, 1)
- amounts:upto(6, 2)
- amounts:upto(6, 3)
- amounts:upto(6, 4)
- amounts:upto(6, 5)
- amounts:upto(6, 6)

### cases:further(\[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[\[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\]\], ?J4)

- cases:further(\[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[\[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\]\], \[\[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

### cases:gather(\[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], ?K4)

- cases:gather(\[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[\[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

### cases:helps(never put(pressing, some step(pressing), off), ?L4)

- cases:helps(never put(pressing, some step(pressing), off), \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\])

### cases:clause(never put(pressing, some step(pressing), off), ?M4)

- cases:clause(never put(pressing, some step(pressing), off), \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\])

### cases:clause(endless(pressing), ?_117)

- cases:clause(endless(pressing), \[endless(pressing), stops(pressing)\])

### cases:helps(never put(pressing, some step(pressing), on), ?L4)

- cases:helps(never put(pressing, some step(pressing), on), \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\])

### cases:clause(never put(pressing, some step(pressing), on), ?O4)

- cases:clause(never put(pressing, some step(pressing), on), \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\])

### cases:helps(left(pressing, off), ?L4)

- cases:helps(left(pressing, off), \[left(pressing, on), left(pressing, off)\])
- cases:helps(left(pressing, off), \[left(pressing, off), left(pressing, on)\])

### cases:settled(left(pressing, off))

No.

### cases:clause(left(pressing, off), \[left(pressing, off)\])

No.

### cases:clause(left(pressing, off), ?P4)

- cases:clause(left(pressing, off), \[left(pressing, on), left(pressing, off)\])
- cases:clause(left(pressing, off), \[left(pressing, off), left(pressing, on)\])

### cases:settled(left(pressing, on))

No.

### cases:clause(left(pressing, on), \[left(pressing, on)\])

No.

### cases:clause(never left(pressing, on), ?_120)

- cases:clause(never left(pressing, on), \[put(pressing, some step(pressing), on), never left(pressing, on)\])

### cases:helps(left(pressing, on), ?L4)

- cases:helps(left(pressing, on), \[left(pressing, on), left(pressing, off)\])
- cases:helps(left(pressing, on), \[left(pressing, off), left(pressing, on)\])

### cases:clause(left(pressing, on), ?R4)

- cases:clause(left(pressing, on), \[left(pressing, on), left(pressing, off)\])
- cases:clause(left(pressing, on), \[left(pressing, off), left(pressing, on)\])

### cases:clause(never left(pressing, off), ?_122)

- cases:clause(never left(pressing, off), \[put(pressing, some step(pressing), off), never left(pressing, off)\])

### cases:helps(turnedAfter(pressing, some step(pressing), off), ?L4)

- cases:helps(turnedAfter(pressing, some step(pressing), off), \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\])

### cases:clause(turnedAfter(pressing, some step(pressing), off), ?T4)

- cases:clause(turnedAfter(pressing, some step(pressing), off), \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\])

### cases:helps(turnedAfter(pressing, some step(pressing), on), ?L4)

- cases:helps(turnedAfter(pressing, some step(pressing), on), \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\])

### cases:clause(turnedAfter(pressing, some step(pressing), on), ?U4)

- cases:clause(turnedAfter(pressing, some step(pressing), on), \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\])

### amounts:upto(13, ?V4)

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

### amounts:upto(12, ?W4)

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

### amounts:upto(11, ?X4)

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

### amounts:upto(10, ?Y4)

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

### amounts:upto(9, ?Z4)

- amounts:upto(9, 1)
- amounts:upto(9, 2)
- amounts:upto(9, 3)
- amounts:upto(9, 4)
- amounts:upto(9, 5)
- amounts:upto(9, 6)
- amounts:upto(9, 7)
- amounts:upto(9, 8)
- amounts:upto(9, 9)

### amounts:upto(8, ?A5)

- amounts:upto(8, 1)
- amounts:upto(8, 2)
- amounts:upto(8, 3)
- amounts:upto(8, 4)
- amounts:upto(8, 5)
- amounts:upto(8, 6)
- amounts:upto(8, 7)
- amounts:upto(8, 8)

### cases:further(\[never left(pressing, off), never left(pressing, on)\], \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], \[\[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\], ?B5)

- cases:further(\[never left(pressing, off), never left(pressing, on)\], \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], \[\[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\], \[\[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

### cases:gather(\[never left(pressing, off), never left(pressing, on)\], \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], ?C5)

- cases:gather(\[never left(pressing, off), never left(pressing, on)\], \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], "\[\]")

### cases:helps(never left(pressing, off), ?D5)

- cases:helps(never left(pressing, off), \[put(pressing, some step(pressing), off), never left(pressing, off)\])

### cases:clause(never left(pressing, off), ?E5)

- cases:clause(never left(pressing, off), \[put(pressing, some step(pressing), off), never left(pressing, off)\])

### cases:clause(never put(pressing, some step(pressing), off), ?_135)

- cases:clause(never put(pressing, some step(pressing), off), \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\])

### cases:helps(never left(pressing, on), ?D5)

- cases:helps(never left(pressing, on), \[put(pressing, some step(pressing), on), never left(pressing, on)\])

### cases:clause(never left(pressing, on), ?G5)

- cases:clause(never left(pressing, on), \[put(pressing, some step(pressing), on), never left(pressing, on)\])

### cases:clause(never put(pressing, some step(pressing), on), ?_137)

- cases:clause(never put(pressing, some step(pressing), on), \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\])

### amounts:upto(0, ?I5)

No answers.

### cases:further("\[\]", \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on), never left(pressing, off), never left(pressing, on)\], "\[\]", ?J5)

- cases:further("\[\]", \[endless(pressing), never endless(pressing), stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on), never left(pressing, off), never left(pressing, on)\], "\[\]", "\[\]")

### cases:solve(\[\[endless(pressing)\], \[never endless(pressing), never stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\], none)

Yes.

### cases:search(`set(c(struct('$md:endless', 'pressing')), c(never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))), c(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, none)

Yes.

### cases:step(\[endless(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on)\], `set(c(struct('$md:endless', 'pressing')), c(never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))), c(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, none)

Yes.

### cases:clash(\[endless(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on)\])

No.

### cases:branch(\[endless(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on)\], `set(c(struct('$md:endless', 'pressing')), c(never(struct('$md:endless', 'pressing')), never(struct('$md:stops', 'pressing'))), c(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, none)

Yes.

### cases:search(`set(c(never(struct('$md:stops', 'pressing'))), c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, ?K5)

- cases:search(`set(c(never(struct('$md:stops', 'pressing'))), c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, none)

### cases:step(\[never stops(pressing), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on)\], `set(c(never(struct('$md:stops', 'pressing'))), c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, ?L5)

- cases:step(\[never stops(pressing), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on)\], `set(c(never(struct('$md:stops', 'pressing'))), c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, none)

### cases:clash(\[never stops(pressing), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on)\])

No.

### cases:branch(\[never stops(pressing), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on)\], `set(c(never(struct('$md:stops', 'pressing'))), c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, ?M5)

- cases:branch(\[never stops(pressing), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on)\], `set(c(never(struct('$md:stops', 'pressing'))), c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, none)

### cases:search(`set(c(never(struct('$md:left', 'pressing', 'off'))), c(never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, ?N5)

- cases:search(`set(c(never(struct('$md:left', 'pressing', 'off'))), c(never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, none)

### cases:step(\[never left(pressing, off), never left(pressing, on)\], `set(c(never(struct('$md:left', 'pressing', 'off'))), c(never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, ?O5)

- cases:step(\[never left(pressing, off), never left(pressing, on)\], `set(c(never(struct('$md:left', 'pressing', 'off'))), c(never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, none)

### cases:clash(\[never left(pressing, off), never left(pressing, on)\])

No.

### cases:branch(\[never left(pressing, off), never left(pressing, on)\], `set(c(never(struct('$md:left', 'pressing', 'off'))), c(never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, ?P5)

- cases:branch(\[never left(pressing, off), never left(pressing, on)\], `set(c(never(struct('$md:left', 'pressing', 'off'))), c(never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, none)

### cases:search(`set('c', 'c')`, ?Q5)

- cases:search(`set('c', 'c')`, none)

### cases:step("\[\]", `set('c', 'c')`, ?R5)

- cases:step("\[\]", `set('c', 'c')`, none)

### cases:record(none, \[never left(pressing, off), never left(pressing, on)\], ?S5)

- cases:record(none, \[never left(pressing, off), never left(pressing, on)\], none)

### cases:record(none, \[never stops(pressing), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on)\], ?T5)

- cases:record(none, \[never stops(pressing), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on)\], none)

### cases:record(none, \[endless(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on)\], none)

Yes.

### cases:relevant(never endless(running), ?P3)

- cases:relevant(never endless(running), \[\[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

### cases:gather(\[never endless(running)\], \[endless(running)\], ?U5)

- cases:gather(\[never endless(running)\], \[endless(running)\], \[\[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

### cases:helps(never endless(running), ?V5)

- cases:helps(never endless(running), \[never endless(running), never stops(running)\])
- cases:helps(never endless(running), \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\])
- cases:helps(never endless(running), \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\])

### cases:settled(never endless(running))

No.

### cases:clause(never endless(running), \[never endless(running)\])

No.

### cases:clause(never endless(running), ?W5)

- cases:clause(never endless(running), \[never endless(running), never stops(running)\])
- cases:clause(never endless(running), \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\])
- cases:clause(never endless(running), \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\])

### cases:settled(never stops(running))

No.

### cases:clause(never stops(running), \[never stops(running)\])

No.

### cases:clause(stops(running), ?_153)

- cases:clause(stops(running), \[endless(running), stops(running)\])

### cases:settled(turnedAfter(running, some step(running), right))

No.

### cases:clause(turnedAfter(running, some step(running), right), \[turnedAfter(running, some step(running), right)\])

No.

### cases:clause(never turnedAfter(running, some step(running), right), ?_153)

- cases:clause(never turnedAfter(running, some step(running), right), \[never turnedAfter(running, some step(running), right)\])

### cases:settled(never put(running, some step(running), left))

No.

### cases:clause(never put(running, some step(running), left), \[never put(running, some step(running), left)\])

No.

### cases:clause(put(running, some step(running), left), ?_153)

- cases:clause(put(running, some step(running), left), \[put(running, some step(running), left), never left(running, left)\])

### cases:settled(turnedAfter(running, some step(running), left))

No.

### cases:clause(turnedAfter(running, some step(running), left), \[turnedAfter(running, some step(running), left)\])

No.

### cases:clause(never turnedAfter(running, some step(running), left), ?_153)

- cases:clause(never turnedAfter(running, some step(running), left), \[never turnedAfter(running, some step(running), left)\])

### cases:settled(never put(running, some step(running), right))

No.

### cases:clause(never put(running, some step(running), right), \[never put(running, some step(running), right)\])

No.

### cases:clause(put(running, some step(running), right), ?_153)

- cases:clause(put(running, some step(running), right), \[put(running, some step(running), right), never left(running, right)\])

### cases:further(\[stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[endless(running), never endless(running)\], \[\[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\]\], ?Y5)

- cases:further(\[stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[endless(running), never endless(running)\], \[\[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\]\], \[\[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

### cases:gather(\[stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[endless(running), never endless(running)\], ?Z5)

- cases:gather(\[stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[endless(running), never endless(running)\], \[\[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

### cases:helps(stops(running), ?A6)

- cases:helps(stops(running), \[endless(running), stops(running)\])

### cases:settled(stops(running))

No.

### cases:clause(stops(running), \[stops(running)\])

No.

### cases:clause(stops(running), ?B6)

- cases:clause(stops(running), \[endless(running), stops(running)\])

### cases:settled(endless(running))

No.

### cases:clause(endless(running), \[endless(running)\])

No.

### cases:clause(never endless(running), ?_158)

- cases:clause(never endless(running), \[never endless(running), never stops(running)\])
- cases:clause(never endless(running), \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\])
- cases:clause(never endless(running), \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\])

### cases:helps(never turnedAfter(running, some step(running), left), ?A6)

- cases:helps(never turnedAfter(running, some step(running), left), \[never turnedAfter(running, some step(running), left)\])

### cases:settled(never turnedAfter(running, some step(running), left))

Yes.

### cases:clause(never turnedAfter(running, some step(running), left), \[never turnedAfter(running, some step(running), left)\])

Yes.

### cases:helps(never turnedAfter(running, some step(running), right), ?A6)

- cases:helps(never turnedAfter(running, some step(running), right), \[never turnedAfter(running, some step(running), right)\])

### cases:settled(never turnedAfter(running, some step(running), right))

Yes.

### cases:clause(never turnedAfter(running, some step(running), right), \[never turnedAfter(running, some step(running), right)\])

Yes.

### cases:helps(put(running, some step(running), left), ?A6)

- cases:helps(put(running, some step(running), left), \[put(running, some step(running), left), never left(running, left)\])

### cases:settled(put(running, some step(running), left))

No.

### cases:clause(put(running, some step(running), left), \[put(running, some step(running), left)\])

No.

### cases:clause(put(running, some step(running), left), ?D6)

- cases:clause(put(running, some step(running), left), \[put(running, some step(running), left), never left(running, left)\])

### cases:settled(never left(running, left))

No.

### cases:clause(never left(running, left), \[never left(running, left)\])

No.

### cases:clause(left(running, left), ?_160)

- cases:clause(left(running, left), \[left(running, left), left(running, right)\])
- cases:clause(left(running, left), \[left(running, right), left(running, left)\])

### cases:helps(put(running, some step(running), right), ?A6)

- cases:helps(put(running, some step(running), right), \[put(running, some step(running), right), never left(running, right)\])

### cases:settled(put(running, some step(running), right))

No.

### cases:clause(put(running, some step(running), right), \[put(running, some step(running), right)\])

No.

### cases:clause(put(running, some step(running), right), ?F6)

- cases:clause(put(running, some step(running), right), \[put(running, some step(running), right), never left(running, right)\])

### cases:settled(never left(running, right))

No.

### cases:clause(never left(running, right), \[never left(running, right)\])

No.

### cases:clause(left(running, right), ?_162)

- cases:clause(left(running, right), \[left(running, left), left(running, right)\])
- cases:clause(left(running, right), \[left(running, right), left(running, left)\])

### cases:further(\[never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[\[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\]\], ?H6)

- cases:further(\[never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[\[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\]\], \[\[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

### cases:gather(\[never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], ?I6)

- cases:gather(\[never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[\[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

### cases:helps(never put(running, some step(running), left), ?J6)

- cases:helps(never put(running, some step(running), left), \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\])

### cases:clause(never put(running, some step(running), left), ?K6)

- cases:clause(never put(running, some step(running), left), \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\])

### cases:clause(endless(running), ?_167)

- cases:clause(endless(running), \[endless(running), stops(running)\])

### cases:helps(never put(running, some step(running), right), ?J6)

- cases:helps(never put(running, some step(running), right), \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\])

### cases:clause(never put(running, some step(running), right), ?M6)

- cases:clause(never put(running, some step(running), right), \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\])

### cases:helps(left(running, left), ?J6)

- cases:helps(left(running, left), \[left(running, left), left(running, right)\])
- cases:helps(left(running, left), \[left(running, right), left(running, left)\])

### cases:settled(left(running, left))

No.

### cases:clause(left(running, left), \[left(running, left)\])

No.

### cases:clause(left(running, left), ?N6)

- cases:clause(left(running, left), \[left(running, left), left(running, right)\])
- cases:clause(left(running, left), \[left(running, right), left(running, left)\])

### cases:settled(left(running, right))

No.

### cases:clause(left(running, right), \[left(running, right)\])

No.

### cases:clause(never left(running, right), ?_170)

- cases:clause(never left(running, right), \[put(running, some step(running), right), never left(running, right)\])

### cases:helps(left(running, right), ?J6)

- cases:helps(left(running, right), \[left(running, left), left(running, right)\])
- cases:helps(left(running, right), \[left(running, right), left(running, left)\])

### cases:clause(left(running, right), ?P6)

- cases:clause(left(running, right), \[left(running, left), left(running, right)\])
- cases:clause(left(running, right), \[left(running, right), left(running, left)\])

### cases:clause(never left(running, left), ?_172)

- cases:clause(never left(running, left), \[put(running, some step(running), left), never left(running, left)\])

### cases:helps(turnedAfter(running, some step(running), left), ?J6)

- cases:helps(turnedAfter(running, some step(running), left), \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\])

### cases:clause(turnedAfter(running, some step(running), left), ?R6)

- cases:clause(turnedAfter(running, some step(running), left), \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\])

### cases:helps(turnedAfter(running, some step(running), right), ?J6)

- cases:helps(turnedAfter(running, some step(running), right), \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\])

### cases:clause(turnedAfter(running, some step(running), right), ?S6)

- cases:clause(turnedAfter(running, some step(running), right), \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\])

### cases:further(\[never left(running, left), never left(running, right)\], \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right), never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], \[\[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\], ?T6)

- cases:further(\[never left(running, left), never left(running, right)\], \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right), never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], \[\[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\], \[\[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

### cases:gather(\[never left(running, left), never left(running, right)\], \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right), never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], ?U6)

- cases:gather(\[never left(running, left), never left(running, right)\], \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right), never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], "\[\]")

### cases:helps(never left(running, left), ?V6)

- cases:helps(never left(running, left), \[put(running, some step(running), left), never left(running, left)\])

### cases:clause(never left(running, left), ?W6)

- cases:clause(never left(running, left), \[put(running, some step(running), left), never left(running, left)\])

### cases:clause(never put(running, some step(running), left), ?_179)

- cases:clause(never put(running, some step(running), left), \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\])

### cases:helps(never left(running, right), ?V6)

- cases:helps(never left(running, right), \[put(running, some step(running), right), never left(running, right)\])

### cases:clause(never left(running, right), ?Y6)

- cases:clause(never left(running, right), \[put(running, some step(running), right), never left(running, right)\])

### cases:clause(never put(running, some step(running), right), ?_181)

- cases:clause(never put(running, some step(running), right), \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\])

### cases:further("\[\]", \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right), never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right), never left(running, left), never left(running, right)\], "\[\]", ?A7)

- cases:further("\[\]", \[endless(running), never endless(running), stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right), never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right), never left(running, left), never left(running, right)\], "\[\]", "\[\]")

### cases:solve(\[\[endless(running)\], \[never endless(running), never stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\], none)

Yes.

### cases:search(`set(c(struct('$md:endless', 'running')), c(never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))), c(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))), c(never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, none)

Yes.

### cases:step(\[endless(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right)\], `set(c(struct('$md:endless', 'running')), c(never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))), c(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))), c(never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, none)

Yes.

### cases:clash(\[endless(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right)\])

No.

### cases:branch(\[endless(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right)\], `set(c(struct('$md:endless', 'running')), c(never(struct('$md:endless', 'running')), never(struct('$md:stops', 'running'))), c(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))), c(never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, none)

Yes.

### cases:search(`set(c(never(struct('$md:stops', 'running'))), c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, ?B7)

- cases:search(`set(c(never(struct('$md:stops', 'running'))), c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, none)

### cases:step(\[never stops(running), never put(running, some step(running), left), never put(running, some step(running), right)\], `set(c(never(struct('$md:stops', 'running'))), c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, ?C7)

- cases:step(\[never stops(running), never put(running, some step(running), left), never put(running, some step(running), right)\], `set(c(never(struct('$md:stops', 'running'))), c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, none)

### cases:clash(\[never stops(running), never put(running, some step(running), left), never put(running, some step(running), right)\])

No.

### cases:branch(\[never stops(running), never put(running, some step(running), left), never put(running, some step(running), right)\], `set(c(never(struct('$md:stops', 'running'))), c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, ?D7)

- cases:branch(\[never stops(running), never put(running, some step(running), left), never put(running, some step(running), right)\], `set(c(never(struct('$md:stops', 'running'))), c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, none)

### cases:search(`set(c(never(struct('$md:left', 'running', 'left'))), c(never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, ?E7)

- cases:search(`set(c(never(struct('$md:left', 'running', 'left'))), c(never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, none)

### cases:step(\[never left(running, left), never left(running, right)\], `set(c(never(struct('$md:left', 'running', 'left'))), c(never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, ?F7)

- cases:step(\[never left(running, left), never left(running, right)\], `set(c(never(struct('$md:left', 'running', 'left'))), c(never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, none)

### cases:clash(\[never left(running, left), never left(running, right)\])

No.

### cases:branch(\[never left(running, left), never left(running, right)\], `set(c(never(struct('$md:left', 'running', 'left'))), c(never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, ?G7)

- cases:branch(\[never left(running, left), never left(running, right)\], `set(c(never(struct('$md:left', 'running', 'left'))), c(never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, none)

### cases:record(none, \[never left(running, left), never left(running, right)\], ?H7)

- cases:record(none, \[never left(running, left), never left(running, right)\], none)

### cases:record(none, \[never stops(running), never put(running, some step(running), left), never put(running, some step(running), right)\], ?I7)

- cases:record(none, \[never stops(running), never put(running, some step(running), left), never put(running, some step(running), right)\], none)

### cases:record(none, \[endless(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right)\], none)

Yes.

### cases:relevant(never endless(counting), ?P3)

- cases:relevant(never endless(counting), \[\[never endless(counting), never stops(counting)\]\])

### cases:gather(\[never endless(counting)\], \[endless(counting)\], ?J7)

- cases:gather(\[never endless(counting)\], \[endless(counting)\], \[\[never endless(counting), never stops(counting)\]\])

### cases:helps(never endless(counting), ?K7)

- cases:helps(never endless(counting), \[never endless(counting), never stops(counting)\])

### cases:settled(never endless(counting))

No.

### cases:clause(never endless(counting), \[never endless(counting)\])

No.

### cases:clause(never endless(counting), ?L7)

- cases:clause(never endless(counting), \[never endless(counting), never stops(counting)\])

### cases:settled(never stops(counting))

No.

### cases:clause(never stops(counting), \[never stops(counting)\])

No.

### cases:clause(stops(counting), ?_194)

- cases:clause(stops(counting), \[endless(counting), stops(counting)\])

### cases:further(\[stops(counting)\], \[endless(counting), never endless(counting)\], \[\[never endless(counting), never stops(counting)\]\], ?N7)

- cases:further(\[stops(counting)\], \[endless(counting), never endless(counting)\], \[\[never endless(counting), never stops(counting)\]\], \[\[never endless(counting), never stops(counting)\]\])

### cases:gather(\[stops(counting)\], \[endless(counting), never endless(counting)\], ?O7)

- cases:gather(\[stops(counting)\], \[endless(counting), never endless(counting)\], "\[\]")

### cases:helps(stops(counting), ?P7)

- cases:helps(stops(counting), \[endless(counting), stops(counting)\])

### cases:settled(stops(counting))

No.

### cases:clause(stops(counting), \[stops(counting)\])

No.

### cases:clause(stops(counting), ?Q7)

- cases:clause(stops(counting), \[endless(counting), stops(counting)\])

### cases:settled(endless(counting))

No.

### cases:clause(endless(counting), \[endless(counting)\])

No.

### cases:clause(never endless(counting), ?_199)

- cases:clause(never endless(counting), \[never endless(counting), never stops(counting)\])

### cases:further("\[\]", \[endless(counting), never endless(counting), stops(counting)\], "\[\]", ?S7)

- cases:further("\[\]", \[endless(counting), never endless(counting), stops(counting)\], "\[\]", "\[\]")

### cases:solve(\[\[endless(counting)\], \[never endless(counting), never stops(counting)\]\], none)

No.

### cases:search(`set(c(struct('$md:endless', 'counting')), c(never(struct('$md:endless', 'counting')), never(struct('$md:stops', 'counting'))))`, none)

No.

### cases:step(\[endless(counting)\], `set(c(struct('$md:endless', 'counting')), c(never(struct('$md:endless', 'counting')), never(struct('$md:stops', 'counting'))))`, none)

No.

### cases:clash(\[endless(counting)\])

No.

### cases:branch(\[endless(counting)\], `set(c(struct('$md:endless', 'counting')), c(never(struct('$md:endless', 'counting')), never(struct('$md:stops', 'counting'))))`, none)

No.

### cases:search(`set(c(never(struct('$md:stops', 'counting'))))`, ?T7)

- cases:search(`set(c(never(struct('$md:stops', 'counting'))))`, cases:open(\[never stops(counting)\]))

### cases:step(\[never stops(counting)\], `set(c(never(struct('$md:stops', 'counting'))))`, ?U7)

- cases:step(\[never stops(counting)\], `set(c(never(struct('$md:stops', 'counting'))))`, cases:open(\[never stops(counting)\]))

### cases:clash(\[never stops(counting)\])

No.

### cases:branch(\[never stops(counting)\], `set(c(never(struct('$md:stops', 'counting'))))`, ?V7)

- cases:branch(\[never stops(counting)\], `set(c(never(struct('$md:stops', 'counting'))))`, cases:open(\[never stops(counting)\]))

### cases:search(set, ?W7)

- cases:search(set, cases:open("\[\]"))

### cases:step("\[\]", set, ?X7)

- cases:step("\[\]", set, cases:open("\[\]"))

### cases:record(cases:open("\[\]"), \[never stops(counting)\], ?Y7)

- cases:record(cases:open("\[\]"), \[never stops(counting)\], cases:open(\[never stops(counting)\]))

### cases:record(cases:open(\[never stops(counting)\]), \[endless(counting)\], none)

No.

### cases:possible(stops(pressing))

Yes.

### cases:possible(stops(running))

Yes.

### cases:possible(stops(counting))

Yes.

### deciding(?Z7, ?A8)

- deciding(pressing, some step(pressing))
- deciding(running, some step(running))

### cases:possible(left(pressing, ?B8))

- cases:possible(left(pressing, on))
- cases:possible(left(pressing, off))

### cases:possible(left(running, ?B8))

- cases:possible(left(running, left))
- cases:possible(left(running, right))

### cases:possible(put(pressing, ?C8, ?D8))

- cases:possible(put(pressing, some step(pressing), on))
- cases:possible(put(pressing, some step(pressing), off))

### cases:possible(put(running, ?C8, ?D8))

- cases:possible(put(running, some step(running), left))
- cases:possible(put(running, some step(running), right))

### cases:possible(put(counting, ?C8, ?D8))

No answers.

### cases:possible(turnedAfter(pressing, some step(pressing), ?E8))

- cases:possible(turnedAfter(pressing, some step(pressing), off))
- cases:possible(turnedAfter(pressing, some step(pressing), on))

### cases:possible(turnedAfter(running, some step(running), ?E8))

- cases:possible(turnedAfter(running, some step(running), right))
- cases:possible(turnedAfter(running, some step(running), left))

### put(?F8, ?G8, ?H8)

No answers.

### turnedAfter(?I8, ?J8, ?K8)

No answers.

### question 3(?L8, ?M8)

- question 3(counting, \[endless(counting), never stops(counting)\])

### `open_case(struct('$md:stops', N8), O8)`

- `open_case(struct('$md:stops', 'counting'), [struct('$md:endless', 'counting'), never(struct('$md:stops', 'counting'))])`

### cases:possible(stops(?P8))

- cases:possible(stops(pressing))
- cases:possible(stops(running))
- cases:possible(stops(counting))

### cases:relevant(stops(pressing), ?Q8)

- cases:relevant(stops(pressing), \[\[endless(pressing), stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

### cases:gather(\[stops(pressing)\], \[never stops(pressing)\], ?R8)

- cases:gather(\[stops(pressing)\], \[never stops(pressing)\], \[\[endless(pressing), stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

### cases:further(\[never endless(pressing)\], \[never stops(pressing), stops(pressing)\], \[\[endless(pressing), stops(pressing)\]\], ?S8)

- cases:further(\[never endless(pressing)\], \[never stops(pressing), stops(pressing)\], \[\[endless(pressing), stops(pressing)\]\], \[\[endless(pressing), stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

### cases:gather(\[never endless(pressing)\], \[never stops(pressing), stops(pressing)\], ?T8)

- cases:gather(\[never endless(pressing)\], \[never stops(pressing), stops(pressing)\], \[\[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

### cases:further(\[endless(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[never stops(pressing), stops(pressing), never endless(pressing)\], \[\[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\]\], ?U8)

- cases:further(\[endless(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[never stops(pressing), stops(pressing), never endless(pressing)\], \[\[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\]\], \[\[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

### cases:gather(\[endless(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[never stops(pressing), stops(pressing), never endless(pressing)\], ?V8)

- cases:gather(\[endless(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[never stops(pressing), stops(pressing), never endless(pressing)\], \[\[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

### cases:helps(endless(pressing), ?W8)

- cases:helps(endless(pressing), \[endless(pressing), stops(pressing)\])

### cases:clause(endless(pressing), ?X8)

- cases:clause(endless(pressing), \[endless(pressing), stops(pressing)\])

### cases:clause(never stops(pressing), ?_232)

- cases:clause(never stops(pressing), \[never endless(pressing), never stops(pressing)\])

### cases:further(\[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], \[never stops(pressing), stops(pressing), never endless(pressing), endless(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[\[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\]\], ?Z8)

- cases:further(\[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], \[never stops(pressing), stops(pressing), never endless(pressing), endless(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[\[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\]\], \[\[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

### cases:gather(\[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], \[never stops(pressing), stops(pressing), never endless(pressing), endless(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], ?A9)

- cases:gather(\[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], \[never stops(pressing), stops(pressing), never endless(pressing), endless(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on)\], \[\[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

### amounts:upto(14, ?B9)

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

### cases:further(\[never left(pressing, off), never left(pressing, on)\], \[never stops(pressing), stops(pressing), never endless(pressing), endless(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], \[\[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\], ?C9)

- cases:further(\[never left(pressing, off), never left(pressing, on)\], \[never stops(pressing), stops(pressing), never endless(pressing), endless(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], \[\[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\], \[\[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\])

### cases:gather(\[never left(pressing, off), never left(pressing, on)\], \[never stops(pressing), stops(pressing), never endless(pressing), endless(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], ?D9)

- cases:gather(\[never left(pressing, off), never left(pressing, on)\], \[never stops(pressing), stops(pressing), never endless(pressing), endless(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on)\], "\[\]")

### cases:further("\[\]", \[never stops(pressing), stops(pressing), never endless(pressing), endless(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on), never left(pressing, off), never left(pressing, on)\], "\[\]", ?E9)

- cases:further("\[\]", \[never stops(pressing), stops(pressing), never endless(pressing), endless(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on), put(pressing, some step(pressing), off), put(pressing, some step(pressing), on), never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on), left(pressing, off), left(pressing, on), turnedAfter(pressing, some step(pressing), off), turnedAfter(pressing, some step(pressing), on), never left(pressing, off), never left(pressing, on)\], "\[\]", "\[\]")

### cases:solve(\[\[never stops(pressing)\], \[endless(pressing), stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\], cases:open(?F9))

No answers.

### cases:search(`set(c(never(struct('$md:stops', 'pressing'))), c(struct('$md:endless', 'pressing'), struct('$md:stops', 'pressing')), c(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, cases:open(?G9))

No answers.

### cases:step(\[never stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on)\], `set(c(never(struct('$md:stops', 'pressing'))), c(struct('$md:endless', 'pressing'), struct('$md:stops', 'pressing')), c(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, cases:open(?H9))

No answers.

### cases:clash(\[never stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on)\])

No.

### cases:branch(\[never stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on)\], `set(c(never(struct('$md:stops', 'pressing'))), c(struct('$md:endless', 'pressing'), struct('$md:stops', 'pressing')), c(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, cases:open(?I9))

No answers.

### cases:search(`set(c(struct('$md:endless', 'pressing')), c(never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, ?J9)

- cases:search(`set(c(struct('$md:endless', 'pressing')), c(never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, none)

### cases:step(\[endless(pressing)\], `set(c(struct('$md:endless', 'pressing')), c(never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, ?K9)

- cases:step(\[endless(pressing)\], `set(c(struct('$md:endless', 'pressing')), c(never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, none)

### cases:clash(\[endless(pressing)\])

No.

### cases:branch(\[endless(pressing)\], `set(c(struct('$md:endless', 'pressing')), c(never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, ?L9)

- cases:branch(\[endless(pressing)\], `set(c(struct('$md:endless', 'pressing')), c(never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, none)

### cases:search(`set(c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, ?M9)

- cases:search(`set(c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, none)

### cases:step(\[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on)\], `set(c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, ?N9)

- cases:step(\[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on)\], `set(c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, none)

### cases:clash(\[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on)\])

No.

### cases:branch(\[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on)\], `set(c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, ?O9)

- cases:branch(\[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on)\], `set(c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, none)

### cases:record(none, \[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on)\], ?P9)

- cases:record(none, \[never put(pressing, some step(pressing), off), never put(pressing, some step(pressing), on)\], none)

### cases:record(none, \[endless(pressing)\], ?Q9)

- cases:record(none, \[endless(pressing)\], none)

### cases:record(none, \[never stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on)\], cases:open(?R9))

No answers.

### cases:relevant(stops(running), ?Q8)

- cases:relevant(stops(running), \[\[endless(running), stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

### cases:gather(\[stops(running)\], \[never stops(running)\], ?S9)

- cases:gather(\[stops(running)\], \[never stops(running)\], \[\[endless(running), stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

### cases:further(\[never endless(running)\], \[never stops(running), stops(running)\], \[\[endless(running), stops(running)\]\], ?T9)

- cases:further(\[never endless(running)\], \[never stops(running), stops(running)\], \[\[endless(running), stops(running)\]\], \[\[endless(running), stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

### cases:gather(\[never endless(running)\], \[never stops(running), stops(running)\], ?U9)

- cases:gather(\[never endless(running)\], \[never stops(running), stops(running)\], \[\[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

### cases:further(\[endless(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[never stops(running), stops(running), never endless(running)\], \[\[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\]\], ?V9)

- cases:further(\[endless(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[never stops(running), stops(running), never endless(running)\], \[\[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\]\], \[\[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

### cases:gather(\[endless(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[never stops(running), stops(running), never endless(running)\], ?W9)

- cases:gather(\[endless(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[never stops(running), stops(running), never endless(running)\], \[\[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

### cases:helps(endless(running), ?X9)

- cases:helps(endless(running), \[endless(running), stops(running)\])

### cases:clause(endless(running), ?Y9)

- cases:clause(endless(running), \[endless(running), stops(running)\])

### cases:clause(never stops(running), ?_259)

- cases:clause(never stops(running), \[never endless(running), never stops(running)\])

### cases:further(\[never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], \[never stops(running), stops(running), never endless(running), endless(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[\[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\]\], ?A10)

- cases:further(\[never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], \[never stops(running), stops(running), never endless(running), endless(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[\[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\]\], \[\[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

### cases:gather(\[never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], \[never stops(running), stops(running), never endless(running), endless(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], ?B10)

- cases:gather(\[never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], \[never stops(running), stops(running), never endless(running), endless(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right)\], \[\[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

### cases:further(\[never left(running, left), never left(running, right)\], \[never stops(running), stops(running), never endless(running), endless(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right), never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], \[\[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\], ?C10)

- cases:further(\[never left(running, left), never left(running, right)\], \[never stops(running), stops(running), never endless(running), endless(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right), never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], \[\[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\], \[\[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\])

### cases:gather(\[never left(running, left), never left(running, right)\], \[never stops(running), stops(running), never endless(running), endless(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right), never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], ?D10)

- cases:gather(\[never left(running, left), never left(running, right)\], \[never stops(running), stops(running), never endless(running), endless(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right), never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right)\], "\[\]")

### cases:further("\[\]", \[never stops(running), stops(running), never endless(running), endless(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right), never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right), never left(running, left), never left(running, right)\], "\[\]", ?E10)

- cases:further("\[\]", \[never stops(running), stops(running), never endless(running), endless(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right), put(running, some step(running), left), put(running, some step(running), right), never put(running, some step(running), left), never put(running, some step(running), right), left(running, left), left(running, right), turnedAfter(running, some step(running), left), turnedAfter(running, some step(running), right), never left(running, left), never left(running, right)\], "\[\]", "\[\]")

### cases:solve(\[\[never stops(running)\], \[endless(running), stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\], cases:open(?F9))

No answers.

### cases:search(`set(c(never(struct('$md:stops', 'running'))), c(struct('$md:endless', 'running'), struct('$md:stops', 'running')), c(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))), c(never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, cases:open(?F10))

No answers.

### cases:step(\[never stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right)\], `set(c(never(struct('$md:stops', 'running'))), c(struct('$md:endless', 'running'), struct('$md:stops', 'running')), c(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))), c(never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, cases:open(?G10))

No answers.

### cases:clash(\[never stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right)\])

No.

### cases:branch(\[never stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right)\], `set(c(never(struct('$md:stops', 'running'))), c(struct('$md:endless', 'running'), struct('$md:stops', 'running')), c(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))), c(never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, cases:open(?H10))

No answers.

### cases:search(`set(c(struct('$md:endless', 'running')), c(never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, ?I10)

- cases:search(`set(c(struct('$md:endless', 'running')), c(never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, none)

### cases:step(\[endless(running)\], `set(c(struct('$md:endless', 'running')), c(never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, ?J10)

- cases:step(\[endless(running)\], `set(c(struct('$md:endless', 'running')), c(never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, none)

### cases:clash(\[endless(running)\])

No.

### cases:branch(\[endless(running)\], `set(c(struct('$md:endless', 'running')), c(never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, ?K10)

- cases:branch(\[endless(running)\], `set(c(struct('$md:endless', 'running')), c(never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, none)

### cases:search(`set(c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, ?L10)

- cases:search(`set(c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, none)

### cases:step(\[never put(running, some step(running), left), never put(running, some step(running), right)\], `set(c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, ?M10)

- cases:step(\[never put(running, some step(running), left), never put(running, some step(running), right)\], `set(c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, none)

### cases:clash(\[never put(running, some step(running), left), never put(running, some step(running), right)\])

No.

### cases:branch(\[never put(running, some step(running), left), never put(running, some step(running), right)\], `set(c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, ?N10)

- cases:branch(\[never put(running, some step(running), left), never put(running, some step(running), right)\], `set(c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, none)

### cases:record(none, \[never put(running, some step(running), left), never put(running, some step(running), right)\], ?O10)

- cases:record(none, \[never put(running, some step(running), left), never put(running, some step(running), right)\], none)

### cases:record(none, \[endless(running)\], ?P10)

- cases:record(none, \[endless(running)\], none)

### cases:record(none, \[never stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right)\], cases:open(?Q10))

No answers.

### cases:relevant(stops(counting), ?Q8)

- cases:relevant(stops(counting), \[\[endless(counting), stops(counting)\]\])

### cases:gather(\[stops(counting)\], \[never stops(counting)\], ?R10)

- cases:gather(\[stops(counting)\], \[never stops(counting)\], \[\[endless(counting), stops(counting)\]\])

### cases:further(\[never endless(counting)\], \[never stops(counting), stops(counting)\], \[\[endless(counting), stops(counting)\]\], ?S10)

- cases:further(\[never endless(counting)\], \[never stops(counting), stops(counting)\], \[\[endless(counting), stops(counting)\]\], \[\[endless(counting), stops(counting)\]\])

### cases:gather(\[never endless(counting)\], \[never stops(counting), stops(counting)\], ?T10)

- cases:gather(\[never endless(counting)\], \[never stops(counting), stops(counting)\], "\[\]")

### cases:further("\[\]", \[never stops(counting), stops(counting), never endless(counting)\], "\[\]", ?U10)

- cases:further("\[\]", \[never stops(counting), stops(counting), never endless(counting)\], "\[\]", "\[\]")

### cases:solve(\[\[never stops(counting)\], \[endless(counting), stops(counting)\]\], cases:open(?F9))

- cases:solve(\[\[never stops(counting)\], \[endless(counting), stops(counting)\]\], cases:open(\[never stops(counting), endless(counting)\]))

### cases:search(`set(c(never(struct('$md:stops', 'counting'))), c(struct('$md:endless', 'counting'), struct('$md:stops', 'counting')))`, cases:open(?V10))

- cases:search(`set(c(never(struct('$md:stops', 'counting'))), c(struct('$md:endless', 'counting'), struct('$md:stops', 'counting')))`, cases:open(\[never stops(counting), endless(counting)\]))

### cases:step(\[never stops(counting)\], `set(c(never(struct('$md:stops', 'counting'))), c(struct('$md:endless', 'counting'), struct('$md:stops', 'counting')))`, cases:open(?W10))

- cases:step(\[never stops(counting)\], `set(c(never(struct('$md:stops', 'counting'))), c(struct('$md:endless', 'counting'), struct('$md:stops', 'counting')))`, cases:open(\[never stops(counting), endless(counting)\]))

### cases:branch(\[never stops(counting)\], `set(c(never(struct('$md:stops', 'counting'))), c(struct('$md:endless', 'counting'), struct('$md:stops', 'counting')))`, cases:open(?X10))

- cases:branch(\[never stops(counting)\], `set(c(never(struct('$md:stops', 'counting'))), c(struct('$md:endless', 'counting'), struct('$md:stops', 'counting')))`, cases:open(\[never stops(counting), endless(counting)\]))

### cases:search(`set(c(struct('$md:endless', 'counting')))`, ?Y10)

- cases:search(`set(c(struct('$md:endless', 'counting')))`, cases:open(\[endless(counting)\]))

### cases:step(\[endless(counting)\], `set(c(struct('$md:endless', 'counting')))`, ?Z10)

- cases:step(\[endless(counting)\], `set(c(struct('$md:endless', 'counting')))`, cases:open(\[endless(counting)\]))

### cases:branch(\[endless(counting)\], `set(c(struct('$md:endless', 'counting')))`, ?A11)

- cases:branch(\[endless(counting)\], `set(c(struct('$md:endless', 'counting')))`, cases:open(\[endless(counting)\]))

### cases:record(cases:open("\[\]"), \[endless(counting)\], ?B11)

- cases:record(cases:open("\[\]"), \[endless(counting)\], cases:open(\[endless(counting)\]))

### cases:record(cases:open(\[endless(counting)\]), \[never stops(counting)\], cases:open(?C11))

- cases:record(cases:open(\[endless(counting)\]), \[never stops(counting)\], cases:open(\[never stops(counting), endless(counting)\]))

### cases:shown(\[never stops(counting), endless(counting)\], ?D11)

- cases:shown(\[never stops(counting), endless(counting)\], \[endless(counting), never stops(counting)\])

### cases:completed("\[\]", \[never stops(counting), endless(counting)\], ?E11)

- cases:completed("\[\]", \[never stops(counting), endless(counting)\], \[endless(counting), never stops(counting)\])

### check 1 holds(?F11, ?G11)

- check 1 holds(7, on)
- check 1 holds(1000000000000000000000000000001, on)
- check 1 holds(1000000, off)

### lampAfter(7, ?H11)

- lampAfter(7, on)

### md:count(\[on\], ?I11)

- md:count(\[on\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?J11)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?K11)

- md:srl\_compare(1, 1, "=")

### lampAfter(1000000000000000000000000000001, ?H11)

- lampAfter(1000000000000000000000000000001, on)

### lampAfter(1000000, ?H11)

- lampAfter(1000000, off)

### md:count(\[off\], ?I11)

- md:count(\[off\], 1)

### check 1 fails(?L11, ?M11)

No answers.

### check 1 holds(7, on)

Yes.

### check 1 holds(1000000000000000000000000000001, on)

Yes.

### check 1 holds(1000000, off)

Yes.

### lampAfter(7, on)

Yes.

### lampAfter(1000000, off)

Yes.

### certain stops(pressing)

Yes.

### cases:solve(\[\[never stops(pressing)\], \[endless(pressing), stops(pressing)\], \[turnedAfter(pressing, some step(pressing), off), never endless(pressing), never put(pressing, some step(pressing), on)\], \[turnedAfter(pressing, some step(pressing), on), never endless(pressing), never put(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), off)\], \[never turnedAfter(pressing, some step(pressing), on)\], \[put(pressing, some step(pressing), off), never left(pressing, off)\], \[put(pressing, some step(pressing), on), never left(pressing, on)\], \[left(pressing, off), left(pressing, on)\], \[left(pressing, on), left(pressing, off)\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:stops', 'pressing'))), c(struct('$md:endless', 'pressing'), struct('$md:stops', 'pressing')), c(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, none)

Yes.

### cases:step(\[never stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on)\], `set(c(never(struct('$md:stops', 'pressing'))), c(struct('$md:endless', 'pressing'), struct('$md:stops', 'pressing')), c(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, none)

Yes.

### cases:branch(\[never stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on)\], `set(c(never(struct('$md:stops', 'pressing'))), c(struct('$md:endless', 'pressing'), struct('$md:stops', 'pressing')), c(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:endless', 'pressing')), never(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'off'))), c(never(struct('$md:turnedAfter', 'pressing', skolem(17, 'V1', ['pressing']), 'on'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'off'), never(struct('$md:left', 'pressing', 'off'))), c(struct('$md:put', 'pressing', skolem(17, 'V1', ['pressing']), 'on'), never(struct('$md:left', 'pressing', 'on'))), c(struct('$md:left', 'pressing', 'off'), struct('$md:left', 'pressing', 'on')), c(struct('$md:left', 'pressing', 'on'), struct('$md:left', 'pressing', 'off')))`, none)

Yes.

### cases:record(none, \[never stops(pressing), never turnedAfter(pressing, some step(pressing), off), never turnedAfter(pressing, some step(pressing), on)\], none)

Yes.

### certain stops(running)

Yes.

### cases:solve(\[\[never stops(running)\], \[endless(running), stops(running)\], \[turnedAfter(running, some step(running), left), never endless(running), never put(running, some step(running), right)\], \[turnedAfter(running, some step(running), right), never endless(running), never put(running, some step(running), left)\], \[never turnedAfter(running, some step(running), left)\], \[never turnedAfter(running, some step(running), right)\], \[put(running, some step(running), left), never left(running, left)\], \[put(running, some step(running), right), never left(running, right)\], \[left(running, left), left(running, right)\], \[left(running, right), left(running, left)\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:stops', 'running'))), c(struct('$md:endless', 'running'), struct('$md:stops', 'running')), c(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))), c(never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, none)

Yes.

### cases:step(\[never stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right)\], `set(c(never(struct('$md:stops', 'running'))), c(struct('$md:endless', 'running'), struct('$md:stops', 'running')), c(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))), c(never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, none)

Yes.

### cases:branch(\[never stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right)\], `set(c(never(struct('$md:stops', 'running'))), c(struct('$md:endless', 'running'), struct('$md:stops', 'running')), c(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'))), c(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:endless', 'running')), never(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'))), c(never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'left'))), c(never(struct('$md:turnedAfter', 'running', skolem(17, 'V1', ['running']), 'right'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'left'), never(struct('$md:left', 'running', 'left'))), c(struct('$md:put', 'running', skolem(17, 'V1', ['running']), 'right'), never(struct('$md:left', 'running', 'right'))), c(struct('$md:left', 'running', 'left'), struct('$md:left', 'running', 'right')), c(struct('$md:left', 'running', 'right'), struct('$md:left', 'running', 'left')))`, none)

Yes.

### cases:record(none, \[never stops(running), never turnedAfter(running, some step(running), left), never turnedAfter(running, some step(running), right)\], none)

Yes.

### certain stops(counting)

No.

### cases:solve(\[\[never stops(counting)\], \[endless(counting), stops(counting)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:stops', 'counting'))), c(struct('$md:endless', 'counting'), struct('$md:stops', 'counting')))`, none)

No.

### cases:step(\[never stops(counting)\], `set(c(never(struct('$md:stops', 'counting'))), c(struct('$md:endless', 'counting'), struct('$md:stops', 'counting')))`, none)

No.

### cases:branch(\[never stops(counting)\], `set(c(never(struct('$md:stops', 'counting'))), c(struct('$md:endless', 'counting'), struct('$md:stops', 'counting')))`, none)

No.

### cases:record(cases:open(\[endless(counting)\]), \[never stops(counting)\], none)

No.
