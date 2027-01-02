# Proof in Logic Markdown

## Answers

### certain sees(Alex, ?day, exhibit)

- certain sees(Alex, Monday, exhibit)

### open sees(Alex, ?day, exhibit)

- open sees(Alex, Tuesday, exhibit): never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard), enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery)

### open enters(Alex, Monday, ?hall)

- open enters(Alex, Monday, east hall): never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)
- open enters(Alex, Monday, west hall): never enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)
- open enters(Alex, Monday, atrium): never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)

## Check results

### pass(?who, Monday)

- [x] pass(Alex, Monday)

### pass(?who, Tuesday)

- [x] pass(Alex, Tuesday)

## Steps

### question 1(Monday)

Clause 12, line 45:

?day = Monday

- certain sees(Alex, Monday, exhibit)

### certain sees(Alex, Monday, exhibit)

Clause 60:

`A` = sees(Alex, Monday, exhibit), `Cs` = \[\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\]

- cases:possible(sees(Alex, Monday, exhibit))
- cases:relevant(sees(Alex, Monday, exhibit), \[\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])
- cases:solve(\[\[never sees(Alex, Monday, exhibit)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], none)

### cases:possible(sees(Alex, Monday, exhibit))

Clause 30, line 38:

?who = Alex, ?day = Monday, ?hall = east hall

- cases:possible(enters(Alex, Monday, east hall))
- door(Monday, east hall)

### cases:possible(enters(Alex, Monday, east hall))

Clause 9, line 30:

?who = Alex, ?day = Monday

- cases:possible(visits(Alex, Monday, courtyard))

### cases:possible(visits(Alex, Monday, courtyard))

Clause 8, line 26:

?who = Alex, ?day = Monday

- pass(Alex, Monday)

### cases:relevant(sees(Alex, Monday, exhibit), \[\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

Clause 44:

`L` = sees(Alex, Monday, exhibit), `Cs` = \[\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `M` = never sees(Alex, Monday, exhibit), `_#0` = ?A

- `once(or(unify(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')))), and(not_unify(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(A)), unify(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), never(struct('$md:sees', 'Alex', 'Monday', 'exhibit'))))))`
- cases:gather(\[sees(Alex, Monday, exhibit)\], \[never sees(Alex, Monday, exhibit)\], \[\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

### cases:gather(\[sees(Alex, Monday, exhibit)\], \[never sees(Alex, Monday, exhibit)\], \[\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

Clause 45:

`Ls` = \[sees(Alex, Monday, exhibit)\], `Seen` = \[never sees(Alex, Monday, exhibit)\], `Cs` = \[\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `All` = `all(struct('$md:sees', 'Alex', 'Monday', 'exhibit'))`, `Old` = `old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')))`, `C` = ?B, `_#0` = ?C, `Arity90` = ?D, `I` = ?E, `L` = ?F, `D` = ?G, `_#1` = ?H, `Arity91` = ?I, `J` = ?J, `K` = ?K, `_#2` = ?L, `Arity92` = ?M, `H` = ?N, `S` = ?O, `Cs0` = \[\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\]\], `All93` = `all([struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))])`, `Item96` = ?P, `_#3` = ?Q, `Arity98` = ?R, `I94` = ?S, `H95` = ?T, `Before97` = ?U, `New` = \[\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\]\], `Set` = `set([struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))])`, `_#4` = ?V, `Arity99` = ?W, `_#5` = ?X, `Arity100` = ?Y, `Next` = \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit)\], `Met` = `met(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'))`, `M` = ?Z, `_#6` = ?A1, `Arity101` = ?B1, `_#7` = ?C1, `Arity102` = ?D1, `_#8` = ?E1, `_#9` = ?F1, `Arity104` = ?G1, `I103` = ?H1, `Item103` = ?I1, `Ms0` = \[enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], `All105` = `all(struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'))`, `Item108` = ?J1, `_#10` = ?K1, `Arity110` = ?L1, `I106` = ?M1, `H107` = ?N1, `Before109` = ?O1, `Ms` = \[enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\]

- `univ(all(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), ['all', struct('$md:sees', 'Alex', 'Monday', 'exhibit')])`
- `univ(old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit'))), ['old', never(struct('$md:sees', 'Alex', 'Monday', 'exhibit'))])`
- `findall_sorted(B, and(functor(all(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), C, D), struct('amounts:upto', D, E), arg(E, all(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), F), struct('cases:helps', F, B), univ(G, ['c', ...B]), findall(1, and(functor(G, H, I), struct('amounts:upto', I, J), arg(J, G, K), functor(old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit'))), L, M), struct('amounts:upto', M, N), arg(N, old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit'))), O), identical(K, O)), [])), [[struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))]])`
- `univ(all([struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))]), ['all', [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))]])`
- `findall(P, and(functor(all([struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))]), Q, R), struct('amounts:upto', R, S), arg(S, all([struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))]), P), once(or(eq(S, 1), and(is(T, sub(S, 1)), arg(T, all([struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))]), U), not_identical(P, U))))), [[struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))]])`
- `univ(set([struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))]), ['set', [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))]])`
- `findall(F, or(and(functor(old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit'))), V, W), struct('amounts:upto', W, E), arg(E, old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit'))), F)), and(functor(all(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), X, Y), struct('amounts:upto', Y, E), arg(E, all(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), F))), [never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit')])`
- `univ(met(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit')), ['met', never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit')])`
- `findall_sorted(Z, and(functor(set([struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))]), A1, B1), struct('amounts:upto', B1, E), arg(E, set([struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))]), B), univ(G, ['c', ...B]), functor(G, C1, D1), struct('amounts:upto', D1, J), arg(J, G, K), once(or(unify(K, never(Z)), and(not_unify(K, never(E1)), unify(Z, never(K))))), findall(1, and(functor(met(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit')), F1, G1), struct('amounts:upto', G1, H1), arg(H1, met(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit')), I1), identical(I1, Z)), [])), [struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')])`
- `univ(all(struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')), ['all', struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')])`
- `findall(J1, and(functor(all(struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')), K1, L1), struct('amounts:upto', L1, M1), arg(M1, all(struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')), J1), once(or(eq(M1, 1), and(is(N1, sub(M1, 1)), arg(N1, all(struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')), O1), not_identical(J1, O1))))), [struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')])`
- cases:further(\[enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit)\], \[\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\]\], \[\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

### cases:further(\[enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit)\], \[\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\]\], \[\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

Clause 47:

`L` = enters(Alex, Monday, atrium), `Ls` = \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], `Seen` = \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit)\], `New` = \[\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\]\], `Cs` = \[\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `Rest` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `Set` = `set([struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))])`, `More` = `more([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`, `C` = ?P1, `_#0` = ?Q1, `Arity111` = ?R1, `I` = ?S1, `_#1` = ?T1, `Arity112` = ?U1

- cases:gather(\[enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])
- `univ(set([struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))]), ['set', [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))]])`
- `univ(more([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), ['more', [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `findall(P1, or(and(functor(set([struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))]), P1)), and(functor(more([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), P1))), [[struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))], [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))], [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`

### cases:gather(\[enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

Clause 45:

`Ls` = \[enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], `Seen` = \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit)\], `Cs` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `All` = `all(struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'))`, `Old` = `old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'))`, `C` = ?V1, `_#0` = ?W1, `Arity90` = ?X1, `I` = ?Y1, `L` = ?Z1, `D` = ?A2, `_#1` = ?B2, `Arity91` = ?C2, `J` = ?D2, `K` = ?E2, `_#2` = ?F2, `Arity92` = ?G2, `H` = ?H2, `S` = ?I2, `Cs0` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `All93` = `all([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`, `Item96` = ?J2, `_#3` = ?K2, `Arity98` = ?L2, `I94` = ?M2, `H95` = ?N2, `Before97` = ?O2, `New` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `Set` = `set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`, `_#4` = ?P2, `Arity99` = ?Q2, `_#5` = ?R2, `Arity100` = ?S2, `Next` = \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], `Met` = `met(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'))`, `M` = ?T2, `_#6` = ?U2, `Arity101` = ?V2, `_#7` = ?W2, `Arity102` = ?X2, `_#8` = ?Y2, `_#9` = ?Z2, `Arity104` = ?A3, `I103` = ?B3, `Item103` = ?C3, `Ms0` = \[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], `All105` = `all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery'))`, `Item108` = ?D3, `_#10` = ?E3, `Arity110` = ?F3, `I106` = ?G3, `H107` = ?H3, `Before109` = ?I3, `Ms` = \[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]

- `univ(all(struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')), ['all', struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')])`
- `univ(old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit')), ['old', never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit')])`
- `findall_sorted(V1, and(functor(all(struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')), W1, X1), struct('amounts:upto', X1, Y1), arg(Y1, all(struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')), Z1), struct('cases:helps', Z1, V1), univ(A2, ['c', ...V1]), findall(1, and(functor(A2, B2, C2), struct('amounts:upto', C2, D2), arg(D2, A2, E2), functor(old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit')), F2, G2), struct('amounts:upto', G2, H2), arg(H2, old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit')), I2), identical(E2, I2)), [])), [[struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `univ(all([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), ['all', [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `findall(J2, and(functor(all([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), K2, L2), struct('amounts:upto', L2, M2), arg(M2, all([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), J2), once(or(eq(M2, 1), and(is(N2, sub(M2, 1)), arg(N2, all([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), O2), not_identical(J2, O2))))), [[struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `univ(set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), ['set', [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `findall(Z1, or(and(functor(old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit')), P2, Q2), struct('amounts:upto', Q2, Y1), arg(Y1, old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit')), Z1)), and(functor(all(struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')), R2, S2), struct('amounts:upto', S2, Y1), arg(Y1, all(struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')), Z1))), [never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')])`
- `univ(met(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')), ['met', never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')])`
- `findall_sorted(T2, and(functor(set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), U2, V2), struct('amounts:upto', V2, Y1), arg(Y1, set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), V1), univ(A2, ['c', ...V1]), functor(A2, W2, X2), struct('amounts:upto', X2, D2), arg(D2, A2, E2), once(or(unify(E2, never(T2)), and(not_unify(E2, never(Y2)), unify(T2, never(E2))))), findall(1, and(functor(met(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')), Z2, A3), struct('amounts:upto', A3, B3), arg(B3, met(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')), C3), identical(C3, T2)), [])), [never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `univ(all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), ['all', never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `findall(D3, and(functor(all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), E3, F3), struct('amounts:upto', F3, G3), arg(G3, all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), D3), once(or(eq(G3, 1), and(is(H3, sub(G3, 1)), arg(H3, all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), I3), not_identical(D3, I3))))), [never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- cases:further(\[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

### cases:further(\[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

Clause 47:

`L` = never enters(Alex, Monday, atrium), `Ls` = \[never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], `Seen` = \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], `New` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `Cs` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `Rest` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `Set` = `set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`, `More` = `more([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`, `C` = ?J3, `_#0` = ?K3, `Arity111` = ?L3, `I` = ?M3, `_#1` = ?N3, `Arity112` = ?O3

- cases:gather(\[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])
- `univ(set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), ['set', [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `univ(more([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), ['more', [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `findall(J3, or(and(functor(set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), J3)), and(functor(more([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), N3, O3), struct('amounts:upto', O3, M3), arg(M3, more([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), J3))), [[struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`

### cases:gather(\[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

Clause 45:

`Ls` = \[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], `Seen` = \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], `Cs` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `All` = `all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery'))`, `Old` = `old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'))`, `C` = ?P3, `_#0` = ?Q3, `Arity90` = ?R3, `I` = ?S3, `L` = ?T3, `D` = ?U3, `_#1` = ?V3, `Arity91` = ?W3, `J` = ?X3, `K` = ?Y3, `_#2` = ?Z3, `Arity92` = ?A4, `H` = ?B4, `S` = ?C4, `Cs0` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `All93` = `all([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`, `Item96` = ?D4, `_#3` = ?E4, `Arity98` = ?F4, `I94` = ?G4, `H95` = ?H4, `Before97` = ?I4, `New` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `Set` = `set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`, `_#4` = ?J4, `Arity99` = ?K4, `_#5` = ?L4, `Arity100` = ?M4, `Next` = \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], `Met` = `met(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery'))`, `M` = ?N4, `_#6` = ?O4, `Arity101` = ?P4, `_#7` = ?Q4, `Arity102` = ?R4, `_#8` = ?S4, `_#9` = ?T4, `Arity104` = ?U4, `I103` = ?V4, `Item103` = ?W4, `Ms0` = \[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], `All105` = `all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, `Item108` = ?X4, `_#10` = ?Y4, `Arity110` = ?Z4, `I106` = ?A5, `H107` = ?B5, `Before109` = ?C5, `Ms` = \[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\]

- `univ(all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), ['all', never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `univ(old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')), ['old', never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')])`
- `findall_sorted(P3, and(functor(all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), Q3, R3), struct('amounts:upto', R3, S3), arg(S3, all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), T3), struct('cases:helps', T3, P3), univ(U3, ['c', ...P3]), findall(1, and(functor(U3, V3, W3), struct('amounts:upto', W3, X3), arg(X3, U3, Y3), functor(old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')), Z3, A4), struct('amounts:upto', A4, B4), arg(B4, old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')), C4), identical(Y3, C4)), [])), [[struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `univ(all([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), ['all', [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `findall(D4, and(functor(all([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), E4, F4), struct('amounts:upto', F4, G4), arg(G4, all([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), D4), once(or(eq(G4, 1), and(is(H4, sub(G4, 1)), arg(H4, all([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), I4), not_identical(D4, I4))))), [[struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `univ(set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), ['set', [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `findall(T3, or(and(functor(old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')), J4, K4), struct('amounts:upto', K4, S3), arg(S3, old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')), T3)), and(functor(all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), L4, M4), struct('amounts:upto', M4, S3), arg(S3, all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), T3))), [never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `univ(met(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), ['met', never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `findall_sorted(N4, and(functor(set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), O4, P4), struct('amounts:upto', P4, S3), arg(S3, set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), P3), univ(U3, ['c', ...P3]), functor(U3, Q4, R4), struct('amounts:upto', R4, X3), arg(X3, U3, Y3), once(or(unify(Y3, never(N4)), and(not_unify(Y3, never(S4)), unify(N4, never(Y3))))), findall(1, and(functor(met(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), T4, U4), struct('amounts:upto', U4, V4), arg(V4, met(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), W4), identical(W4, N4)), [])), [never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `univ(all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), ['all', never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `findall(X4, and(functor(all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), Y4, Z4), struct('amounts:upto', Z4, A5), arg(A5, all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), X4), once(or(eq(A5, 1), and(is(B5, sub(A5, 1)), arg(B5, all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), C5), not_identical(X4, C5))))), [never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- cases:further(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

### cases:further(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

Clause 47:

`L` = never visits(Alex, Monday, courtyard), `Ls` = \[never visits(Alex, Monday, gallery)\], `Seen` = \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], `New` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `Cs` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`, `More` = more, `C` = ?D5, `_#0` = ?E5, `Arity111` = ?F5, `I` = ?G5, `_#1` = ?H5, `Arity112` = ?I5

- cases:gather(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], "\[\]")
- `univ(set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), ['set', [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `univ('more', ['more'])`
- `findall(D5, or(and(functor(set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), E5, F5), struct('amounts:upto', F5, G5), arg(G5, set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), D5)), and(functor('more', H5, I5), struct('amounts:upto', I5, G5), arg(G5, 'more', D5))), [[struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`

### cases:gather(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], "\[\]")

Clause 45:

`Ls` = \[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], `Seen` = \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, `Old` = `old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery'))`, `C` = ?J5, `_#0` = ?K5, `Arity90` = ?L5, `I` = ?M5, `L` = ?N5, `D` = ?O5, `_#1` = ?P5, `Arity91` = ?Q5, `J` = ?R5, `K` = ?S5, `_#2` = ?T5, `Arity92` = ?U5, `H` = ?V5, `S` = ?W5, `Cs0` = "\[\]", `All93` = all, `Item96` = ?X5, `_#3` = ?Y5, `Arity98` = ?Z5, `I94` = ?A6, `H95` = ?B6, `Before97` = ?C6, `New` = "\[\]", `Set` = set, `_#4` = ?D6, `Arity99` = ?E6, `_#5` = ?F6, `Arity100` = ?G6, `Next` = \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], `Met` = `met(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, `M` = ?H6, `_#6` = ?I6, `Arity101` = ?J6, `_#7` = ?K6, `Arity102` = ?L6, `_#8` = ?M6, `_#9` = ?N6, `Arity104` = ?O6, `I103` = ?P6, `Item103` = ?Q6, `Ms0` = "\[\]", `All105` = all, `Item108` = ?R6, `_#10` = ?S6, `Arity110` = ?T6, `I106` = ?U6, `H107` = ?V6, `Before109` = ?W6, `Ms` = "\[\]"

- `univ(all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), ['all', never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `univ(old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), ['old', never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `findall_sorted(J5, and(functor(all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), K5, L5), struct('amounts:upto', L5, M5), arg(M5, all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), N5), struct('cases:helps', N5, J5), univ(O5, ['c', ...J5]), findall(1, and(functor(O5, P5, Q5), struct('amounts:upto', Q5, R5), arg(R5, O5, S5), functor(old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), T5, U5), struct('amounts:upto', U5, V5), arg(V5, old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), W5), identical(S5, W5)), [])), [])`
- `univ('all', ['all'])`
- `findall(X5, and(functor('all', Y5, Z5), struct('amounts:upto', Z5, A6), arg(A6, 'all', X5), once(or(eq(A6, 1), and(is(B6, sub(A6, 1)), arg(B6, 'all', C6), not_identical(X5, C6))))), [])`
- `univ('set', ['set'])`
- `findall(N5, or(and(functor(old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), D6, E6), struct('amounts:upto', E6, M5), arg(M5, old(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), N5)), and(functor(all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), F6, G6), struct('amounts:upto', G6, M5), arg(M5, all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), N5))), [never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `univ(met(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), ['met', never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `findall_sorted(H6, and(functor('set', I6, J6), struct('amounts:upto', J6, M5), arg(M5, 'set', J5), univ(O5, ['c', ...J5]), functor(O5, K6, L6), struct('amounts:upto', L6, R5), arg(R5, O5, S5), once(or(unify(S5, never(H6)), and(not_unify(S5, never(M6)), unify(H6, never(S5))))), findall(1, and(functor(met(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), N6, O6), struct('amounts:upto', O6, P6), arg(P6, met(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), Q6), identical(Q6, H6)), [])), [])`
- `univ('all', ['all'])`
- `findall(R6, and(functor('all', S6, T6), struct('amounts:upto', T6, U6), arg(U6, 'all', R6), once(or(eq(U6, 1), and(is(V6, sub(U6, 1)), arg(V6, 'all', W6), not_identical(R6, W6))))), [])`
- cases:further("\[\]", \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], "\[\]", "\[\]")

### cases:possible(visits(Alex, Monday, gallery))

Clause 8, line 26:

?who = Alex, ?day = Monday

- pass(Alex, Monday)

### cases:possible(visits(Alex, Tuesday, courtyard))

Clause 8, line 26:

?who = Alex, ?day = Tuesday

- pass(Alex, Tuesday)

### cases:possible(visits(Alex, Tuesday, gallery))

Clause 8, line 26:

?who = Alex, ?day = Tuesday

- pass(Alex, Tuesday)

### cases:possible(enters(Alex, Monday, west hall))

Clause 9, line 30:

?who = Alex, ?day = Monday

- cases:possible(visits(Alex, Monday, courtyard))

### cases:possible(enters(Alex, Tuesday, east hall))

Clause 9, line 30:

?who = Alex, ?day = Tuesday

- cases:possible(visits(Alex, Tuesday, courtyard))

### cases:possible(enters(Alex, Tuesday, west hall))

Clause 9, line 30:

?who = Alex, ?day = Tuesday

- cases:possible(visits(Alex, Tuesday, courtyard))

### cases:possible(enters(Alex, Monday, atrium))

Clause 10, line 34:

?who = Alex, ?day = Monday

- cases:possible(visits(Alex, Monday, gallery))

### cases:possible(enters(Alex, Tuesday, atrium))

Clause 10, line 34:

?who = Alex, ?day = Tuesday

- cases:possible(visits(Alex, Tuesday, gallery))

### cases:possible(sees(Alex, Tuesday, exhibit))

Clause 30, line 38:

?who = Alex, ?day = Tuesday, ?hall = east hall

- cases:possible(enters(Alex, Tuesday, east hall))
- door(Tuesday, east hall)

### cases:clause(visits(Alex, Monday, courtyard), \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\])

Clause 8, line 26:

?who = Alex, ?day = Monday

- pass(Alex, Monday)

### cases:clause(visits(Alex, Monday, gallery), \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\])

Clause 8, line 26:

?who = Alex, ?day = Monday

- pass(Alex, Monday)

### cases:clause(visits(Alex, Tuesday, courtyard), \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\])

Clause 8, line 26:

?who = Alex, ?day = Tuesday

- pass(Alex, Tuesday)

### cases:clause(visits(Alex, Tuesday, gallery), \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\])

Clause 8, line 26:

?who = Alex, ?day = Tuesday

- pass(Alex, Tuesday)

### cases:clause(enters(Alex, Monday, east hall), \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\])

Clause 9, line 30:

?who = Alex, ?day = Monday

- cases:possible(visits(Alex, Monday, courtyard))

### cases:clause(enters(Alex, Monday, west hall), \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\])

Clause 9, line 30:

?who = Alex, ?day = Monday

- cases:possible(visits(Alex, Monday, courtyard))

### cases:clause(never visits(Alex, Monday, courtyard), \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\])

Clause 9, line 30:

?who = Alex, ?day = Monday

- cases:possible(visits(Alex, Monday, courtyard))

### cases:clause(enters(Alex, Tuesday, east hall), \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\])

Clause 9, line 30:

?who = Alex, ?day = Tuesday

- cases:possible(visits(Alex, Tuesday, courtyard))

### cases:clause(enters(Alex, Tuesday, west hall), \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\])

Clause 9, line 30:

?who = Alex, ?day = Tuesday

- cases:possible(visits(Alex, Tuesday, courtyard))

### cases:clause(never visits(Alex, Tuesday, courtyard), \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\])

Clause 9, line 30:

?who = Alex, ?day = Tuesday

- cases:possible(visits(Alex, Tuesday, courtyard))

### cases:clause(enters(Alex, Monday, west hall), \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\])

Clause 10, line 34:

?who = Alex, ?day = Monday

- cases:possible(visits(Alex, Monday, gallery))

### cases:clause(enters(Alex, Monday, atrium), \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\])

Clause 10, line 34:

?who = Alex, ?day = Monday

- cases:possible(visits(Alex, Monday, gallery))

### cases:clause(never visits(Alex, Monday, gallery), \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\])

Clause 10, line 34:

?who = Alex, ?day = Monday

- cases:possible(visits(Alex, Monday, gallery))

### cases:clause(enters(Alex, Tuesday, west hall), \[enters(Alex, Tuesday, west hall), enters(Alex, Tuesday, atrium), never visits(Alex, Tuesday, gallery)\])

Clause 10, line 34:

?who = Alex, ?day = Tuesday

- cases:possible(visits(Alex, Tuesday, gallery))

### cases:clause(enters(Alex, Tuesday, atrium), \[enters(Alex, Tuesday, west hall), enters(Alex, Tuesday, atrium), never visits(Alex, Tuesday, gallery)\])

Clause 10, line 34:

?who = Alex, ?day = Tuesday

- cases:possible(visits(Alex, Tuesday, gallery))

### cases:clause(never visits(Alex, Tuesday, gallery), \[enters(Alex, Tuesday, west hall), enters(Alex, Tuesday, atrium), never visits(Alex, Tuesday, gallery)\])

Clause 10, line 34:

?who = Alex, ?day = Tuesday

- cases:possible(visits(Alex, Tuesday, gallery))

### cases:clause(sees(Alex, Monday, exhibit), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\])

Clause 30, line 38:

?who = Alex, ?day = Monday, ?hall = east hall

- cases:possible(enters(Alex, Monday, east hall))
- door(Monday, east hall)

### cases:clause(never enters(Alex, Monday, east hall), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\])

Clause 30, line 38:

?who = Alex, ?day = Monday, ?hall = east hall

- cases:possible(enters(Alex, Monday, east hall))
- door(Monday, east hall)

### cases:clause(sees(Alex, Monday, exhibit), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\])

Clause 30, line 38:

?who = Alex, ?day = Monday, ?hall = west hall

- cases:possible(enters(Alex, Monday, west hall))
- door(Monday, west hall)

### cases:clause(never enters(Alex, Monday, west hall), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\])

Clause 30, line 38:

?who = Alex, ?day = Monday, ?hall = west hall

- cases:possible(enters(Alex, Monday, west hall))
- door(Monday, west hall)

### cases:clause(sees(Alex, Tuesday, exhibit), \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\])

Clause 30, line 38:

?who = Alex, ?day = Tuesday, ?hall = east hall

- cases:possible(enters(Alex, Tuesday, east hall))
- door(Tuesday, east hall)

### cases:clause(never enters(Alex, Tuesday, east hall), \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\])

Clause 30, line 38:

?who = Alex, ?day = Tuesday, ?hall = east hall

- cases:possible(enters(Alex, Tuesday, east hall))
- door(Tuesday, east hall)

### cases:clause(sees(Alex, Tuesday, exhibit), \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\])

Clause 30, line 38:

?who = Alex, ?day = Tuesday, ?hall = west hall

- cases:possible(enters(Alex, Tuesday, west hall))
- door(Tuesday, west hall)

### cases:clause(never enters(Alex, Tuesday, west hall), \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\])

Clause 30, line 38:

?who = Alex, ?day = Tuesday, ?hall = west hall

- cases:possible(enters(Alex, Tuesday, west hall))
- door(Tuesday, west hall)

### cases:clause(sees(Alex, Monday, exhibit), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\])

Clause 30, line 38:

?who = Alex, ?day = Monday, ?hall = atrium

- cases:possible(enters(Alex, Monday, atrium))
- door(Monday, atrium)

### cases:clause(never enters(Alex, Monday, atrium), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\])

Clause 30, line 38:

?who = Alex, ?day = Monday, ?hall = atrium

- cases:possible(enters(Alex, Monday, atrium))
- door(Monday, atrium)

### question 2(Tuesday, \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard), enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery)\])

Clause 14, line 46:

?day = Tuesday, `V1` = \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard), enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery)\]

- open sees(Alex, Tuesday, exhibit)

### open sees(Alex, Tuesday, exhibit)

Clause 62:

`A` = sees(Alex, Tuesday, exhibit), `Case` = \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard), enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery)\], `Cs` = \[\[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\], \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\], `Ls` = \[never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]

- cases:possible(sees(Alex, Tuesday, exhibit))
- cases:relevant(sees(Alex, Tuesday, exhibit), \[\[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\], \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\])
- cases:solve(\[\[never sees(Alex, Tuesday, exhibit)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\], \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\], cases:open(\[never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]))
- cases:shown(\[never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\], \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard), enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery)\])

### cases:relevant(sees(Alex, Tuesday, exhibit), \[\[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\], \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\])

Clause 44:

`L` = sees(Alex, Tuesday, exhibit), `Cs` = \[\[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\], \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\], `M` = never sees(Alex, Tuesday, exhibit), `_#0` = ?X6

- `once(or(unify(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')))), and(not_unify(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(X6)), unify(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'))))))`
- cases:gather(\[sees(Alex, Tuesday, exhibit)\], \[never sees(Alex, Tuesday, exhibit)\], \[\[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\], \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\])

### cases:gather(\[sees(Alex, Tuesday, exhibit)\], \[never sees(Alex, Tuesday, exhibit)\], \[\[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\], \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\])

Clause 45:

`Ls` = \[sees(Alex, Tuesday, exhibit)\], `Seen` = \[never sees(Alex, Tuesday, exhibit)\], `Cs` = \[\[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\], \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\], `All` = `all(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'))`, `Old` = `old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')))`, `C` = ?Y6, `_#0` = ?Z6, `Arity90` = ?A7, `I` = ?B7, `L` = ?C7, `D` = ?D7, `_#1` = ?E7, `Arity91` = ?F7, `J` = ?G7, `K` = ?H7, `_#2` = ?I7, `Arity92` = ?J7, `H` = ?K7, `S` = ?L7, `Cs0` = \[\[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\]\], `All93` = `all([struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))], [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))])`, `Item96` = ?M7, `_#3` = ?N7, `Arity98` = ?O7, `I94` = ?P7, `H95` = ?Q7, `Before97` = ?R7, `New` = \[\[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\]\], `Set` = `set([struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))], [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))])`, `_#4` = ?S7, `Arity99` = ?T7, `_#5` = ?U7, `Arity100` = ?V7, `Next` = \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit)\], `Met` = `met(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'))`, `M` = ?W7, `_#6` = ?X7, `Arity101` = ?Y7, `_#7` = ?Z7, `Arity102` = ?A8, `_#8` = ?B8, `_#9` = ?C8, `Arity104` = ?D8, `I103` = ?E8, `Item103` = ?F8, `Ms0` = \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\], `All105` = `all(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))`, `Item108` = ?G8, `_#10` = ?H8, `Arity110` = ?I8, `I106` = ?J8, `H107` = ?K8, `Before109` = ?L8, `Ms` = \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\]

- `univ(all(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), ['all', struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')])`
- `univ(old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'))), ['old', never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'))])`
- `findall_sorted(Y6, and(functor(all(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), Z6, A7), struct('amounts:upto', A7, B7), arg(B7, all(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), C7), struct('cases:helps', C7, Y6), univ(D7, ['c', ...Y6]), findall(1, and(functor(D7, E7, F7), struct('amounts:upto', F7, G7), arg(G7, D7, H7), functor(old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'))), I7, J7), struct('amounts:upto', J7, K7), arg(K7, old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'))), L7), identical(H7, L7)), [])), [[struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))], [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))]])`
- `univ(all([struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))], [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))]), ['all', [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))], [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))]])`
- `findall(M7, and(functor(all([struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))], [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))]), N7, O7), struct('amounts:upto', O7, P7), arg(P7, all([struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))], [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))]), M7), once(or(eq(P7, 1), and(is(Q7, sub(P7, 1)), arg(Q7, all([struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))], [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))]), R7), not_identical(M7, R7))))), [[struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))], [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))]])`
- `univ(set([struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))], [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))]), ['set', [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))], [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))]])`
- `findall(C7, or(and(functor(old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'))), S7, T7), struct('amounts:upto', T7, B7), arg(B7, old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'))), C7)), and(functor(all(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), U7, V7), struct('amounts:upto', V7, B7), arg(B7, all(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), C7))), [never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')])`
- `univ(met(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), ['met', never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')])`
- `findall_sorted(W7, and(functor(set([struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))], [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))]), X7, Y7), struct('amounts:upto', Y7, B7), arg(B7, set([struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))], [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))]), Y6), univ(D7, ['c', ...Y6]), functor(D7, Z7, A8), struct('amounts:upto', A8, G7), arg(G7, D7, H7), once(or(unify(H7, never(W7)), and(not_unify(H7, never(B8)), unify(W7, never(H7))))), findall(1, and(functor(met(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), C8, D8), struct('amounts:upto', D8, E8), arg(E8, met(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), F8), identical(F8, W7)), [])), [struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')])`
- `univ(all(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), ['all', struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')])`
- `findall(G8, and(functor(all(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), H8, I8), struct('amounts:upto', I8, J8), arg(J8, all(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), G8), once(or(eq(J8, 1), and(is(K8, sub(J8, 1)), arg(K8, all(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), L8), not_identical(G8, L8))))), [struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')])`
- cases:further(\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit)\], \[\[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\]\], \[\[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\], \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\])

### cases:further(\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit)\], \[\[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\]\], \[\[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\], \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\])

Clause 47:

`L` = enters(Alex, Tuesday, east hall), `Ls` = \[enters(Alex, Tuesday, west hall)\], `Seen` = \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit)\], `New` = \[\[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\]\], `Cs` = \[\[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\], \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\], `Rest` = \[\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\], `Set` = `set([struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))], [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))])`, `More` = `more([struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))], [struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')])`, `C` = ?M8, `_#0` = ?N8, `Arity111` = ?O8, `I` = ?P8, `_#1` = ?Q8, `Arity112` = ?R8

- cases:gather(\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit)\], \[\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\])
- `univ(set([struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))], [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))]), ['set', [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))], [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))]])`
- `univ(more([struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))], [struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]), ['more', [struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))], [struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]])`
- `findall(M8, or(and(functor(set([struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))], [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))]), N8, O8), struct('amounts:upto', O8, P8), arg(P8, set([struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))], [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))]), M8)), and(functor(more([struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))], [struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]), Q8, R8), struct('amounts:upto', R8, P8), arg(P8, more([struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))], [struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]), M8))), [[struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))], [struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))], [struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))], [struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]])`

### cases:gather(\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit)\], \[\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\])

Clause 45:

`Ls` = \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\], `Seen` = \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit)\], `Cs` = \[\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\], `All` = `all(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))`, `Old` = `old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'))`, `C` = ?S8, `_#0` = ?T8, `Arity90` = ?U8, `I` = ?V8, `L` = ?W8, `D` = ?X8, `_#1` = ?Y8, `Arity91` = ?Z8, `J` = ?A9, `K` = ?B9, `_#2` = ?C9, `Arity92` = ?D9, `H` = ?E9, `S` = ?F9, `Cs0` = \[\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\]\], `All93` = `all([struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))])`, `Item96` = ?G9, `_#3` = ?H9, `Arity98` = ?I9, `I94` = ?J9, `H95` = ?K9, `Before97` = ?L9, `New` = \[\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\]\], `Set` = `set([struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))])`, `_#4` = ?M9, `Arity99` = ?N9, `_#5` = ?O9, `Arity100` = ?P9, `Next` = \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\], `Met` = `met(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))`, `M` = ?Q9, `_#6` = ?R9, `Arity101` = ?S9, `_#7` = ?T9, `Arity102` = ?U9, `_#8` = ?V9, `_#9` = ?W9, `Arity104` = ?X9, `I103` = ?Y9, `Item103` = ?Z9, `Ms0` = \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], `All105` = `all(never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))`, `Item108` = ?A10, `_#10` = ?B10, `Arity110` = ?C10, `I106` = ?D10, `H107` = ?E10, `Before109` = ?F10, `Ms` = \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\]

- `univ(all(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), ['all', struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')])`
- `univ(old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), ['old', never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')])`
- `findall_sorted(S8, and(functor(all(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), T8, U8), struct('amounts:upto', U8, V8), arg(V8, all(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), W8), struct('cases:helps', W8, S8), univ(X8, ['c', ...S8]), findall(1, and(functor(X8, Y8, Z8), struct('amounts:upto', Z8, A9), arg(A9, X8, B9), functor(old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), C9, D9), struct('amounts:upto', D9, E9), arg(E9, old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), F9), identical(B9, F9)), [])), [[struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))]])`
- `univ(all([struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))]), ['all', [struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))]])`
- `findall(G9, and(functor(all([struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))]), H9, I9), struct('amounts:upto', I9, J9), arg(J9, all([struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))]), G9), once(or(eq(J9, 1), and(is(K9, sub(J9, 1)), arg(K9, all([struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))]), L9), not_identical(G9, L9))))), [[struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))]])`
- `univ(set([struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))]), ['set', [struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))]])`
- `findall(W8, or(and(functor(old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), M9, N9), struct('amounts:upto', N9, V8), arg(V8, old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), W8)), and(functor(all(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), O9, P9), struct('amounts:upto', P9, V8), arg(V8, all(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), W8))), [never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')])`
- `univ(met(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), ['met', never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')])`
- `findall_sorted(Q9, and(functor(set([struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))]), R9, S9), struct('amounts:upto', S9, V8), arg(V8, set([struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))]), S8), univ(X8, ['c', ...S8]), functor(X8, T9, U9), struct('amounts:upto', U9, A9), arg(A9, X8, B9), once(or(unify(B9, never(Q9)), and(not_unify(B9, never(V9)), unify(Q9, never(B9))))), findall(1, and(functor(met(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), W9, X9), struct('amounts:upto', X9, Y9), arg(Y9, met(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), Z9), identical(Z9, Q9)), [])), [never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')])`
- `univ(all(never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), ['all', never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')])`
- `findall(A10, and(functor(all(never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), B10, C10), struct('amounts:upto', C10, D10), arg(D10, all(never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), A10), once(or(eq(D10, 1), and(is(E10, sub(D10, 1)), arg(E10, all(never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), F10), not_identical(A10, F10))))), [never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')])`
- cases:further(\[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\], \[\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\]\], \[\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\])

### cases:further(\[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\], \[\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\]\], \[\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\])

Clause 47:

`L` = never enters(Alex, Tuesday, east hall), `Ls` = \[never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], `Seen` = \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\], `New` = \[\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\]\], `Cs` = \[\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\], `Rest` = \[\[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\], `Set` = `set([struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))])`, `More` = `more([struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')])`, `C` = ?G10, `_#0` = ?H10, `Arity111` = ?I10, `I` = ?J10, `_#1` = ?K10, `Arity112` = ?L10

- cases:gather(\[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\], \[\[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\])
- `univ(set([struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))]), ['set', [struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))]])`
- `univ(more([struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]), ['more', [struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]])`
- `findall(G10, or(and(functor(set([struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))]), H10, I10), struct('amounts:upto', I10, J10), arg(J10, set([struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))]), G10)), and(functor(more([struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]), K10, L10), struct('amounts:upto', L10, J10), arg(J10, more([struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]), G10))), [[struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))], [struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]])`

### cases:gather(\[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\], \[\[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\])

Clause 45:

`Ls` = \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], `Seen` = \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\], `Cs` = \[\[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\], `All` = `all(never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))`, `Old` = `old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))`, `C` = ?M10, `_#0` = ?N10, `Arity90` = ?O10, `I` = ?P10, `L` = ?Q10, `D` = ?R10, `_#1` = ?S10, `Arity91` = ?T10, `J` = ?U10, `K` = ?V10, `_#2` = ?W10, `Arity92` = ?X10, `H` = ?Y10, `S` = ?Z10, `Cs0` = \[\[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\], `All93` = `all([struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')])`, `Item96` = ?A11, `_#3` = ?B11, `Arity98` = ?C11, `I94` = ?D11, `H95` = ?E11, `Before97` = ?F11, `New` = \[\[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\], `Set` = `set([struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')])`, `_#4` = ?G11, `Arity99` = ?H11, `_#5` = ?I11, `Arity100` = ?J11, `Next` = \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], `Met` = `met(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))`, `M` = ?K11, `_#6` = ?L11, `Arity101` = ?M11, `_#7` = ?N11, `Arity102` = ?O11, `_#8` = ?P11, `_#9` = ?Q11, `Arity104` = ?R11, `I103` = ?S11, `Item103` = ?T11, `Ms0` = \[never visits(Alex, Tuesday, courtyard), never visits(Alex, Tuesday, gallery)\], `All105` = `all(never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, `Item108` = ?U11, `_#10` = ?V11, `Arity110` = ?W11, `I106` = ?X11, `H107` = ?Y11, `Before109` = ?Z11, `Ms` = \[never visits(Alex, Tuesday, courtyard), never visits(Alex, Tuesday, gallery)\]

- `univ(all(never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), ['all', never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')])`
- `univ(old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), ['old', never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')])`
- `findall_sorted(M10, and(functor(all(never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), N10, O10), struct('amounts:upto', O10, P10), arg(P10, all(never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), Q10), struct('cases:helps', Q10, M10), univ(R10, ['c', ...M10]), findall(1, and(functor(R10, S10, T10), struct('amounts:upto', T10, U10), arg(U10, R10, V10), functor(old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), W10, X10), struct('amounts:upto', X10, Y10), arg(Y10, old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), Z10), identical(V10, Z10)), [])), [[struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]])`
- `univ(all([struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]), ['all', [struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]])`
- `findall(A11, and(functor(all([struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]), B11, C11), struct('amounts:upto', C11, D11), arg(D11, all([struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]), A11), once(or(eq(D11, 1), and(is(E11, sub(D11, 1)), arg(E11, all([struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]), F11), not_identical(A11, F11))))), [[struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]])`
- `univ(set([struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]), ['set', [struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]])`
- `findall(Q10, or(and(functor(old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), G11, H11), struct('amounts:upto', H11, P10), arg(P10, old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), Q10)), and(functor(all(never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), I11, J11), struct('amounts:upto', J11, P10), arg(P10, all(never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), Q10))), [never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')])`
- `univ(met(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), ['met', never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')])`
- `findall_sorted(K11, and(functor(set([struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]), L11, M11), struct('amounts:upto', M11, P10), arg(P10, set([struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]), M10), univ(R10, ['c', ...M10]), functor(R10, N11, O11), struct('amounts:upto', O11, U10), arg(U10, R10, V10), once(or(unify(V10, never(K11)), and(not_unify(V10, never(P11)), unify(K11, never(V10))))), findall(1, and(functor(met(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), Q11, R11), struct('amounts:upto', R11, S11), arg(S11, met(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), T11), identical(T11, K11)), [])), [never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Tuesday', 'gallery'))])`
- `univ(all(never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Tuesday', 'gallery'))), ['all', never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Tuesday', 'gallery'))])`
- `findall(U11, and(functor(all(never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Tuesday', 'gallery'))), V11, W11), struct('amounts:upto', W11, X11), arg(X11, all(never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Tuesday', 'gallery'))), U11), once(or(eq(X11, 1), and(is(Y11, sub(X11, 1)), arg(Y11, all(never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Tuesday', 'gallery'))), Z11), not_identical(U11, Z11))))), [never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Tuesday', 'gallery'))])`
- cases:further(\[never visits(Alex, Tuesday, courtyard), never visits(Alex, Tuesday, gallery)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], \[\[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\], \[\[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\])

### cases:further(\[never visits(Alex, Tuesday, courtyard), never visits(Alex, Tuesday, gallery)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], \[\[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\], \[\[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\])

Clause 47:

`L` = never visits(Alex, Tuesday, courtyard), `Ls` = \[never visits(Alex, Tuesday, gallery)\], `Seen` = \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], `New` = \[\[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\], `Cs` = \[\[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')])`, `More` = more, `C` = ?A12, `_#0` = ?B12, `Arity111` = ?C12, `I` = ?D12, `_#1` = ?E12, `Arity112` = ?F12

- cases:gather(\[never visits(Alex, Tuesday, courtyard), never visits(Alex, Tuesday, gallery)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], "\[\]")
- `univ(set([struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]), ['set', [struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]])`
- `univ('more', ['more'])`
- `findall(A12, or(and(functor(set([struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]), B12, C12), struct('amounts:upto', C12, D12), arg(D12, set([struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]), A12)), and(functor('more', E12, F12), struct('amounts:upto', F12, D12), arg(D12, 'more', A12))), [[struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')]])`

### cases:gather(\[never visits(Alex, Tuesday, courtyard), never visits(Alex, Tuesday, gallery)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], "\[\]")

Clause 45:

`Ls` = \[never visits(Alex, Tuesday, courtyard), never visits(Alex, Tuesday, gallery)\], `Seen` = \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, `Old` = `old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))`, `C` = ?G12, `_#0` = ?H12, `Arity90` = ?I12, `I` = ?J12, `L` = ?K12, `D` = ?L12, `_#1` = ?M12, `Arity91` = ?N12, `J` = ?O12, `K` = ?P12, `_#2` = ?Q12, `Arity92` = ?R12, `H` = ?S12, `S` = ?T12, `Cs0` = "\[\]", `All93` = all, `Item96` = ?U12, `_#3` = ?V12, `Arity98` = ?W12, `I94` = ?X12, `H95` = ?Y12, `Before97` = ?Z12, `New` = "\[\]", `Set` = set, `_#4` = ?A13, `Arity99` = ?B13, `_#5` = ?C13, `Arity100` = ?D13, `Next` = \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard), never visits(Alex, Tuesday, courtyard), never visits(Alex, Tuesday, gallery)\], `Met` = `met(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, `M` = ?E13, `_#6` = ?F13, `Arity101` = ?G13, `_#7` = ?H13, `Arity102` = ?I13, `_#8` = ?J13, `_#9` = ?K13, `Arity104` = ?L13, `I103` = ?M13, `Item103` = ?N13, `Ms0` = "\[\]", `All105` = all, `Item108` = ?O13, `_#10` = ?P13, `Arity110` = ?Q13, `I106` = ?R13, `H107` = ?S13, `Before109` = ?T13, `Ms` = "\[\]"

- `univ(all(never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Tuesday', 'gallery'))), ['all', never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Tuesday', 'gallery'))])`
- `univ(old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), ['old', never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')])`
- `findall_sorted(G12, and(functor(all(never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Tuesday', 'gallery'))), H12, I12), struct('amounts:upto', I12, J12), arg(J12, all(never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Tuesday', 'gallery'))), K12), struct('cases:helps', K12, G12), univ(L12, ['c', ...G12]), findall(1, and(functor(L12, M12, N12), struct('amounts:upto', N12, O12), arg(O12, L12, P12), functor(old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), Q12, R12), struct('amounts:upto', R12, S12), arg(S12, old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), T12), identical(P12, T12)), [])), [])`
- `univ('all', ['all'])`
- `findall(U12, and(functor('all', V12, W12), struct('amounts:upto', W12, X12), arg(X12, 'all', U12), once(or(eq(X12, 1), and(is(Y12, sub(X12, 1)), arg(Y12, 'all', Z12), not_identical(U12, Z12))))), [])`
- `univ('set', ['set'])`
- `findall(K12, or(and(functor(old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), A13, B13), struct('amounts:upto', B13, J12), arg(J12, old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), K12)), and(functor(all(never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Tuesday', 'gallery'))), C13, D13), struct('amounts:upto', D13, J12), arg(J12, all(never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Tuesday', 'gallery'))), K12))), [never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Tuesday', 'gallery'))])`
- `univ(met(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Tuesday', 'gallery'))), ['met', never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Tuesday', 'gallery'))])`
- `findall_sorted(E13, and(functor('set', F13, G13), struct('amounts:upto', G13, J12), arg(J12, 'set', G12), univ(L12, ['c', ...G12]), functor(L12, H13, I13), struct('amounts:upto', I13, O12), arg(O12, L12, P12), once(or(unify(P12, never(E13)), and(not_unify(P12, never(J13)), unify(E13, never(P12))))), findall(1, and(functor(met(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Tuesday', 'gallery'))), K13, L13), struct('amounts:upto', L13, M13), arg(M13, met(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Tuesday', 'gallery'))), N13), identical(N13, E13)), [])), [])`
- `univ('all', ['all'])`
- `findall(O13, and(functor('all', P13, Q13), struct('amounts:upto', Q13, R13), arg(R13, 'all', O13), once(or(eq(R13, 1), and(is(S13, sub(R13, 1)), arg(S13, 'all', T13), not_identical(O13, T13))))), [])`
- cases:further("\[\]", \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard), never visits(Alex, Tuesday, courtyard), never visits(Alex, Tuesday, gallery)\], "\[\]", "\[\]")

### cases:shown(\[never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\], \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard), enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery)\])

Clause 64:

`Ls` = \[never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\], `Case` = \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard), enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery)\], `Old` = `old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery'))`, `K` = ?U13, `_#0` = ?V13, `Arity136` = ?W13, `I` = ?X13, `L` = ?Y13, `M` = ?Z13, `_#1` = ?A14, `C` = ?B14, `D` = ?C14, `_#2` = ?D14, `Arity137` = ?E14, `J` = ?F14, `_#3` = ?G14, `Arity139` = ?H14, `I138` = ?I14, `Item138` = ?J14, `_#4` = ?K14, `Arity140` = ?L14, `H` = ?M14, `N` = ?N14, `P` = ?O14, `_#5` = ?P14, `_#6` = ?Q14, `Arity142` = ?R14, `I141` = ?S14, `Item141` = ?T14, `Ks0` = \[enters(Alex, Tuesday, atrium), enters(Alex, Tuesday, atrium)\], `All143` = `all(struct('$md:enters', 'Alex', 'Tuesday', 'atrium'), struct('$md:enters', 'Alex', 'Tuesday', 'atrium'))`, `Item146` = ?U14, `_#7` = ?V14, `Arity148` = ?W14, `I144` = ?X14, `H145` = ?Y14, `Before147` = ?Z14, `Ks` = \[enters(Alex, Tuesday, atrium)\]

- `univ(old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')), ['old', never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')])`
- `findall_sorted(U13, and(functor(old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')), V13, W13), struct('amounts:upto', W13, X13), arg(X13, old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')), Y13), once(or(unify(Y13, never(Z13)), and(not_unify(Y13, never(A14)), unify(Z13, never(Y13))))), struct('cases:clause', Z13, B14), univ(C14, ['c', ...B14]), functor(C14, D14, E14), struct('amounts:upto', E14, F14), arg(F14, C14, U13), findall(1, and(functor(old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')), G14, H14), struct('amounts:upto', H14, I14), arg(I14, old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')), J14), identical(J14, U13)), []), findall(1, and(functor(C14, K14, L14), struct('amounts:upto', L14, M14), arg(M14, C14, N14), not_identical(N14, U13), once(or(unify(N14, never(O14)), and(not_unify(N14, never(P14)), unify(O14, never(N14))))), findall(1, and(functor(old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')), Q14, R14), struct('amounts:upto', R14, S14), arg(S14, old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')), T14), identical(T14, O14)), []), not(struct('cases:settled', O14))), [])), [struct('$md:enters', 'Alex', 'Tuesday', 'atrium'), struct('$md:enters', 'Alex', 'Tuesday', 'atrium')])`
- `univ(all(struct('$md:enters', 'Alex', 'Tuesday', 'atrium'), struct('$md:enters', 'Alex', 'Tuesday', 'atrium')), ['all', struct('$md:enters', 'Alex', 'Tuesday', 'atrium'), struct('$md:enters', 'Alex', 'Tuesday', 'atrium')])`
- `findall(U14, and(functor(all(struct('$md:enters', 'Alex', 'Tuesday', 'atrium'), struct('$md:enters', 'Alex', 'Tuesday', 'atrium')), V14, W14), struct('amounts:upto', W14, X14), arg(X14, all(struct('$md:enters', 'Alex', 'Tuesday', 'atrium'), struct('$md:enters', 'Alex', 'Tuesday', 'atrium')), U14), once(or(eq(X14, 1), and(is(Y14, sub(X14, 1)), arg(Y14, all(struct('$md:enters', 'Alex', 'Tuesday', 'atrium'), struct('$md:enters', 'Alex', 'Tuesday', 'atrium')), Z14), not_identical(U14, Z14))))), [struct('$md:enters', 'Alex', 'Tuesday', 'atrium')])`
- cases:completed(\[enters(Alex, Tuesday, atrium)\], \[never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\], \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard), enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery)\])

### cases:completed(\[enters(Alex, Tuesday, atrium)\], \[never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\], \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard), enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery)\])

Clause 66:

`K` = enters(Alex, Tuesday, atrium), `Ks` = "\[\]", `Ls` = \[never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\], `Case` = \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard), enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery)\], `New` = `struct('new', struct('$md:enters', 'Alex', 'Tuesday', 'atrium'))`, `Old` = `old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery'))`, `L` = ?A15, `_#0` = ?B15, `Arity150` = ?C15, `I` = ?D15, `_#1` = ?E15, `Arity151` = ?F15, `Ms` = \[enters(Alex, Tuesday, atrium), never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]

- `univ(struct('new', struct('$md:enters', 'Alex', 'Tuesday', 'atrium')), ['new', struct('$md:enters', 'Alex', 'Tuesday', 'atrium')])`
- `univ(old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')), ['old', never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')])`
- `findall(A15, or(and(functor(struct('new', struct('$md:enters', 'Alex', 'Tuesday', 'atrium')), B15, C15), struct('amounts:upto', C15, D15), arg(D15, struct('new', struct('$md:enters', 'Alex', 'Tuesday', 'atrium')), A15)), and(functor(old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')), E15, F15), struct('amounts:upto', F15, D15), arg(D15, old(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')), A15))), [struct('$md:enters', 'Alex', 'Tuesday', 'atrium'), never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')])`
- cases:shown(\[enters(Alex, Tuesday, atrium), never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\], \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard), enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery)\])

### cases:shown(\[enters(Alex, Tuesday, atrium), never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\], \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard), enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery)\])

Clause 64:

`Ls` = \[enters(Alex, Tuesday, atrium), never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\], `Case` = \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard), enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery)\], `Old` = `old(struct('$md:enters', 'Alex', 'Tuesday', 'atrium'), never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery'))`, `K` = ?G15, `_#0` = ?H15, `Arity136` = ?I15, `I` = ?J15, `L` = ?K15, `M` = ?L15, `_#1` = ?M15, `C` = ?N15, `D` = ?O15, `_#2` = ?P15, `Arity137` = ?Q15, `J` = ?R15, `_#3` = ?S15, `Arity139` = ?T15, `I138` = ?U15, `Item138` = ?V15, `_#4` = ?W15, `Arity140` = ?X15, `H` = ?Y15, `N` = ?Z15, `P` = ?A16, `_#5` = ?B16, `_#6` = ?C16, `Arity142` = ?D16, `I141` = ?E16, `Item141` = ?F16, `Ks0` = "\[\]", `All143` = all, `Item146` = ?G16, `_#7` = ?H16, `Arity148` = ?I16, `I144` = ?J16, `H145` = ?K16, `Before147` = ?L16, `Ks` = "\[\]"

- `univ(old(struct('$md:enters', 'Alex', 'Tuesday', 'atrium'), never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')), ['old', struct('$md:enters', 'Alex', 'Tuesday', 'atrium'), never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')])`
- `findall_sorted(G15, and(functor(old(struct('$md:enters', 'Alex', 'Tuesday', 'atrium'), never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')), H15, I15), struct('amounts:upto', I15, J15), arg(J15, old(struct('$md:enters', 'Alex', 'Tuesday', 'atrium'), never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')), K15), once(or(unify(K15, never(L15)), and(not_unify(K15, never(M15)), unify(L15, never(K15))))), struct('cases:clause', L15, N15), univ(O15, ['c', ...N15]), functor(O15, P15, Q15), struct('amounts:upto', Q15, R15), arg(R15, O15, G15), findall(1, and(functor(old(struct('$md:enters', 'Alex', 'Tuesday', 'atrium'), never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')), S15, T15), struct('amounts:upto', T15, U15), arg(U15, old(struct('$md:enters', 'Alex', 'Tuesday', 'atrium'), never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')), V15), identical(V15, G15)), []), findall(1, and(functor(O15, W15, X15), struct('amounts:upto', X15, Y15), arg(Y15, O15, Z15), not_identical(Z15, G15), once(or(unify(Z15, never(A16)), and(not_unify(Z15, never(B16)), unify(A16, never(Z15))))), findall(1, and(functor(old(struct('$md:enters', 'Alex', 'Tuesday', 'atrium'), never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')), C16, D16), struct('amounts:upto', D16, E16), arg(E16, old(struct('$md:enters', 'Alex', 'Tuesday', 'atrium'), never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')), F16), identical(F16, A16)), []), not(struct('cases:settled', A16))), [])), [])`
- `univ('all', ['all'])`
- `findall(G16, and(functor('all', H16, I16), struct('amounts:upto', I16, J16), arg(J16, 'all', G16), once(or(eq(J16, 1), and(is(K16, sub(J16, 1)), arg(K16, 'all', L16), not_identical(G16, L16))))), [])`
- cases:completed("\[\]", \[enters(Alex, Tuesday, atrium), never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\], \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard), enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery)\])

### question 3(east hall, \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

Clause 16, line 47:

?hall = east hall, `V1` = \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\]

- open enters(Alex, Monday, east hall)

### open enters(Alex, Monday, east hall)

Clause 62:

`A` = enters(Alex, Monday, east hall), `Case` = \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\], `Cs` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `Ls` = \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]

- cases:possible(enters(Alex, Monday, east hall))
- cases:relevant(enters(Alex, Monday, east hall), \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\])
- cases:solve(\[\[never enters(Alex, Monday, east hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], cases:open(\[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]))
- cases:shown(\[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:relevant(enters(Alex, Monday, east hall), \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\])

Clause 44:

`L` = enters(Alex, Monday, east hall), `Cs` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `M` = never enters(Alex, Monday, east hall), `_#0` = ?M16

- `once(or(unify(struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')))), and(not_unify(struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(M16)), unify(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))))))`
- cases:gather(\[enters(Alex, Monday, east hall)\], \[never enters(Alex, Monday, east hall)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\])

### cases:gather(\[enters(Alex, Monday, east hall)\], \[never enters(Alex, Monday, east hall)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\])

Clause 45:

`Ls` = \[enters(Alex, Monday, east hall)\], `Seen` = \[never enters(Alex, Monday, east hall)\], `Cs` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `All` = `all(struct('$md:enters', 'Alex', 'Monday', 'east hall'))`, `Old` = `old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')))`, `C` = ?N16, `_#0` = ?O16, `Arity90` = ?P16, `I` = ?Q16, `L` = ?R16, `D` = ?S16, `_#1` = ?T16, `Arity91` = ?U16, `J` = ?V16, `K` = ?W16, `_#2` = ?X16, `Arity92` = ?Y16, `H` = ?Z16, `S` = ?A17, `Cs0` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], `All93` = `all([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))])`, `Item96` = ?B17, `_#3` = ?C17, `Arity98` = ?D17, `I94` = ?E17, `H95` = ?F17, `Before97` = ?G17, `New` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], `Set` = `set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))])`, `_#4` = ?H17, `Arity99` = ?I17, `_#5` = ?J17, `Arity100` = ?K17, `Next` = \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall)\], `Met` = `met(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'))`, `M` = ?L17, `_#6` = ?M17, `Arity101` = ?N17, `_#7` = ?O17, `Arity102` = ?P17, `_#8` = ?Q17, `_#9` = ?R17, `Arity104` = ?S17, `I103` = ?T17, `Item103` = ?U17, `Ms0` = \[never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], `All105` = `all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'))`, `Item108` = ?V17, `_#10` = ?W17, `Arity110` = ?X17, `I106` = ?Y17, `H107` = ?Z17, `Before109` = ?A18, `Ms` = \[never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]

- `univ(all(struct('$md:enters', 'Alex', 'Monday', 'east hall')), ['all', struct('$md:enters', 'Alex', 'Monday', 'east hall')])`
- `univ(old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), ['old', never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))])`
- `findall_sorted(N16, and(functor(all(struct('$md:enters', 'Alex', 'Monday', 'east hall')), O16, P16), struct('amounts:upto', P16, Q16), arg(Q16, all(struct('$md:enters', 'Alex', 'Monday', 'east hall')), R16), struct('cases:helps', R16, N16), univ(S16, ['c', ...N16]), findall(1, and(functor(S16, T16, U16), struct('amounts:upto', U16, V16), arg(V16, S16, W16), functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), X16, Y16), struct('amounts:upto', Y16, Z16), arg(Z16, old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), A17), identical(W16, A17)), [])), [[struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]])`
- `univ(all([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), ['all', [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]])`
- `findall(B17, and(functor(all([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), C17, D17), struct('amounts:upto', D17, E17), arg(E17, all([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), B17), once(or(eq(E17, 1), and(is(F17, sub(E17, 1)), arg(F17, all([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), G17), not_identical(B17, G17))))), [[struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]])`
- `univ(set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), ['set', [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]])`
- `findall(R16, or(and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), H17, I17), struct('amounts:upto', I17, Q16), arg(Q16, old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), R16)), and(functor(all(struct('$md:enters', 'Alex', 'Monday', 'east hall')), J17, K17), struct('amounts:upto', K17, Q16), arg(Q16, all(struct('$md:enters', 'Alex', 'Monday', 'east hall')), R16))), [never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall')])`
- `univ(met(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall')), ['met', never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall')])`
- `findall_sorted(L17, and(functor(set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), M17, N17), struct('amounts:upto', N17, Q16), arg(Q16, set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), N16), univ(S16, ['c', ...N16]), functor(S16, O17, P17), struct('amounts:upto', P17, V16), arg(V16, S16, W16), once(or(unify(W16, never(L17)), and(not_unify(W16, never(Q17)), unify(L17, never(W16))))), findall(1, and(functor(met(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall')), R17, S17), struct('amounts:upto', S17, T17), arg(T17, met(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall')), U17), identical(U17, L17)), [])), [never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `univ(all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), ['all', never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `findall(V17, and(functor(all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), W17, X17), struct('amounts:upto', X17, Y17), arg(Y17, all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), V17), once(or(eq(Y17, 1), and(is(Z17, sub(Y17, 1)), arg(Z17, all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), A18), not_identical(V17, A18))))), [never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- cases:further(\[never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\])

### cases:further(\[never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\])

Clause 47:

`L` = never enters(Alex, Monday, west hall), `Ls` = \[visits(Alex, Monday, courtyard)\], `Seen` = \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall)\], `New` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], `Cs` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `Rest` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `Set` = `set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))])`, `More` = `more([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`, `C` = ?B18, `_#0` = ?C18, `Arity111` = ?D18, `I` = ?E18, `_#1` = ?F18, `Arity112` = ?G18

- cases:gather(\[never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\])
- `univ(set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), ['set', [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]])`
- `univ(more([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), ['more', [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `findall(B18, or(and(functor(set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), C18, D18), struct('amounts:upto', D18, E18), arg(E18, set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), B18)), and(functor(more([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), F18, G18), struct('amounts:upto', G18, E18), arg(E18, more([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), B18))), [[struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`

### cases:gather(\[never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\])

Clause 45:

`Ls` = \[never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], `Seen` = \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall)\], `Cs` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `All` = `all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'))`, `Old` = `old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'))`, `C` = ?H18, `_#0` = ?I18, `Arity90` = ?J18, `I` = ?K18, `L` = ?L18, `D` = ?M18, `_#1` = ?N18, `Arity91` = ?O18, `J` = ?P18, `K` = ?Q18, `_#2` = ?R18, `Arity92` = ?S18, `H` = ?T18, `S` = ?U18, `Cs0` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `All93` = `all([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`, `Item96` = ?V18, `_#3` = ?W18, `Arity98` = ?X18, `I94` = ?Y18, `H95` = ?Z18, `Before97` = ?A19, `New` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `Set` = `set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`, `_#4` = ?B19, `Arity99` = ?C19, `_#5` = ?D19, `Arity100` = ?E19, `Next` = \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], `Met` = `met(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'))`, `M` = ?F19, `_#6` = ?G19, `Arity101` = ?H19, `_#7` = ?I19, `Arity102` = ?J19, `_#8` = ?K19, `_#9` = ?L19, `Arity104` = ?M19, `I103` = ?N19, `Item103` = ?O19, `Ms0` = \[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], `All105` = `all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, `Item108` = ?P19, `_#10` = ?Q19, `Arity110` = ?R19, `I106` = ?S19, `H107` = ?T19, `Before109` = ?U19, `Ms` = \[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\]

- `univ(all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), ['all', never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `univ(old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall')), ['old', never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall')])`
- `findall_sorted(H18, and(functor(all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), I18, J18), struct('amounts:upto', J18, K18), arg(K18, all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), L18), struct('cases:helps', L18, H18), univ(M18, ['c', ...H18]), findall(1, and(functor(M18, N18, O18), struct('amounts:upto', O18, P18), arg(P18, M18, Q18), functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall')), R18, S18), struct('amounts:upto', S18, T18), arg(T18, old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall')), U18), identical(Q18, U18)), [])), [[struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `univ(all([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), ['all', [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `findall(V18, and(functor(all([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), W18, X18), struct('amounts:upto', X18, Y18), arg(Y18, all([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), V18), once(or(eq(Y18, 1), and(is(Z18, sub(Y18, 1)), arg(Z18, all([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), A19), not_identical(V18, A19))))), [[struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `univ(set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), ['set', [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `findall(L18, or(and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall')), B19, C19), struct('amounts:upto', C19, K18), arg(K18, old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall')), L18)), and(functor(all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), D19, E19), struct('amounts:upto', E19, K18), arg(K18, all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), L18))), [never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `univ(met(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), ['met', never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `findall_sorted(F19, and(functor(set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), G19, H19), struct('amounts:upto', H19, K18), arg(K18, set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), H18), univ(M18, ['c', ...H18]), functor(M18, I19, J19), struct('amounts:upto', J19, P18), arg(P18, M18, Q18), once(or(unify(Q18, never(F19)), and(not_unify(Q18, never(K19)), unify(F19, never(Q18))))), findall(1, and(functor(met(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), L19, M19), struct('amounts:upto', M19, N19), arg(N19, met(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), O19), identical(O19, F19)), [])), [never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `univ(all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), ['all', never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `findall(P19, and(functor(all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), Q19, R19), struct('amounts:upto', R19, S19), arg(S19, all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), P19), once(or(eq(S19, 1), and(is(T19, sub(S19, 1)), arg(T19, all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), U19), not_identical(P19, U19))))), [never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- cases:further(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\])

### cases:further(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\])

Clause 47:

`L` = never visits(Alex, Monday, courtyard), `Ls` = \[never visits(Alex, Monday, gallery)\], `Seen` = \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], `New` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `Cs` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `Rest` = \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `Set` = `set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`, `More` = `more([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`, `C` = ?V19, `_#0` = ?W19, `Arity111` = ?X19, `I` = ?Y19, `_#1` = ?Z19, `Arity112` = ?A20

- cases:gather(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\])
- `univ(set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), ['set', [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `univ(more([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), ['more', [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `findall(V19, or(and(functor(set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), W19, X19), struct('amounts:upto', X19, Y19), arg(Y19, set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), V19)), and(functor(more([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), Z19, A20), struct('amounts:upto', A20, Y19), arg(Y19, more([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), V19))), [[struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`

### cases:gather(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\])

Clause 45:

`Ls` = \[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], `Seen` = \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], `Cs` = \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `All` = `all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, `Old` = `old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'))`, `C` = ?B20, `_#0` = ?C20, `Arity90` = ?D20, `I` = ?E20, `L` = ?F20, `D` = ?G20, `_#1` = ?H20, `Arity91` = ?I20, `J` = ?J20, `K` = ?K20, `_#2` = ?L20, `Arity92` = ?M20, `H` = ?N20, `S` = ?O20, `Cs0` = \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `All93` = `all([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`, `Item96` = ?P20, `_#3` = ?Q20, `Arity98` = ?R20, `I94` = ?S20, `H95` = ?T20, `Before97` = ?U20, `New` = \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `Set` = `set([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`, `_#4` = ?V20, `Arity99` = ?W20, `_#5` = ?X20, `Arity100` = ?Y20, `Next` = \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], `Met` = `met(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, `M` = ?Z20, `_#6` = ?A21, `Arity101` = ?B21, `_#7` = ?C21, `Arity102` = ?D21, `_#8` = ?E21, `_#9` = ?F21, `Arity104` = ?G21, `I103` = ?H21, `Item103` = ?I21, `Ms0` = \[never enters(Alex, Monday, atrium), visits(Alex, Monday, gallery)\], `All105` = `all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:visits', 'Alex', 'Monday', 'gallery'))`, `Item108` = ?J21, `_#10` = ?K21, `Arity110` = ?L21, `I106` = ?M21, `H107` = ?N21, `Before109` = ?O21, `Ms` = \[never enters(Alex, Monday, atrium), visits(Alex, Monday, gallery)\]

- `univ(all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), ['all', never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `univ(old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), ['old', never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `findall_sorted(B20, and(functor(all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), C20, D20), struct('amounts:upto', D20, E20), arg(E20, all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), F20), struct('cases:helps', F20, B20), univ(G20, ['c', ...B20]), findall(1, and(functor(G20, H20, I20), struct('amounts:upto', I20, J20), arg(J20, G20, K20), functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), L20, M20), struct('amounts:upto', M20, N20), arg(N20, old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), O20), identical(K20, O20)), [])), [[struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `univ(all([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), ['all', [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `findall(P20, and(functor(all([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), Q20, R20), struct('amounts:upto', R20, S20), arg(S20, all([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), P20), once(or(eq(S20, 1), and(is(T20, sub(S20, 1)), arg(T20, all([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), U20), not_identical(P20, U20))))), [[struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `univ(set([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), ['set', [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `findall(F20, or(and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), V20, W20), struct('amounts:upto', W20, E20), arg(E20, old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), F20)), and(functor(all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), X20, Y20), struct('amounts:upto', Y20, E20), arg(E20, all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), F20))), [never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `univ(met(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), ['met', never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `findall_sorted(Z20, and(functor(set([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), A21, B21), struct('amounts:upto', B21, E20), arg(E20, set([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), B20), univ(G20, ['c', ...B20]), functor(G20, C21, D21), struct('amounts:upto', D21, J20), arg(J20, G20, K20), once(or(unify(K20, never(Z20)), and(not_unify(K20, never(E21)), unify(Z20, never(K20))))), findall(1, and(functor(met(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), F21, G21), struct('amounts:upto', G21, H21), arg(H21, met(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), I21), identical(I21, Z20)), [])), [never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `univ(all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), ['all', never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `findall(J21, and(functor(all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), K21, L21), struct('amounts:upto', L21, M21), arg(M21, all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), J21), once(or(eq(M21, 1), and(is(N21, sub(M21, 1)), arg(N21, all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), O21), not_identical(J21, O21))))), [never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- cases:further(\[never enters(Alex, Monday, atrium), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\])

### cases:further(\[never enters(Alex, Monday, atrium), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\])

Clause 47:

`L` = never enters(Alex, Monday, atrium), `Ls` = \[visits(Alex, Monday, gallery)\], `Seen` = \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], `New` = \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `Cs` = \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`, `More` = more, `C` = ?P21, `_#0` = ?Q21, `Arity111` = ?R21, `I` = ?S21, `_#1` = ?T21, `Arity112` = ?U21

- cases:gather(\[never enters(Alex, Monday, atrium), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], "\[\]")
- `univ(set([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), ['set', [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `univ('more', ['more'])`
- `findall(P21, or(and(functor(set([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), Q21, R21), struct('amounts:upto', R21, S21), arg(S21, set([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), P21)), and(functor('more', T21, U21), struct('amounts:upto', U21, S21), arg(S21, 'more', P21))), [[struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`

### cases:gather(\[never enters(Alex, Monday, atrium), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], "\[\]")

Clause 45:

`Ls` = \[never enters(Alex, Monday, atrium), visits(Alex, Monday, gallery)\], `Seen` = \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:visits', 'Alex', 'Monday', 'gallery'))`, `Old` = `old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, `C` = ?V21, `_#0` = ?W21, `Arity90` = ?X21, `I` = ?Y21, `L` = ?Z21, `D` = ?A22, `_#1` = ?B22, `Arity91` = ?C22, `J` = ?D22, `K` = ?E22, `_#2` = ?F22, `Arity92` = ?G22, `H` = ?H22, `S` = ?I22, `Cs0` = "\[\]", `All93` = all, `Item96` = ?J22, `_#3` = ?K22, `Arity98` = ?L22, `I94` = ?M22, `H95` = ?N22, `Before97` = ?O22, `New` = "\[\]", `Set` = set, `_#4` = ?P22, `Arity99` = ?Q22, `_#5` = ?R22, `Arity100` = ?S22, `Next` = \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery), never enters(Alex, Monday, atrium), visits(Alex, Monday, gallery)\], `Met` = `met(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:visits', 'Alex', 'Monday', 'gallery'))`, `M` = ?T22, `_#6` = ?U22, `Arity101` = ?V22, `_#7` = ?W22, `Arity102` = ?X22, `_#8` = ?Y22, `_#9` = ?Z22, `Arity104` = ?A23, `I103` = ?B23, `Item103` = ?C23, `Ms0` = "\[\]", `All105` = all, `Item108` = ?D23, `_#10` = ?E23, `Arity110` = ?F23, `I106` = ?G23, `H107` = ?H23, `Before109` = ?I23, `Ms` = "\[\]"

- `univ(all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), ['all', never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `univ(old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), ['old', never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `findall_sorted(V21, and(functor(all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), W21, X21), struct('amounts:upto', X21, Y21), arg(Y21, all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), Z21), struct('cases:helps', Z21, V21), univ(A22, ['c', ...V21]), findall(1, and(functor(A22, B22, C22), struct('amounts:upto', C22, D22), arg(D22, A22, E22), functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), F22, G22), struct('amounts:upto', G22, H22), arg(H22, old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), I22), identical(E22, I22)), [])), [])`
- `univ('all', ['all'])`
- `findall(J22, and(functor('all', K22, L22), struct('amounts:upto', L22, M22), arg(M22, 'all', J22), once(or(eq(M22, 1), and(is(N22, sub(M22, 1)), arg(N22, 'all', O22), not_identical(J22, O22))))), [])`
- `univ('set', ['set'])`
- `findall(Z21, or(and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), P22, Q22), struct('amounts:upto', Q22, Y21), arg(Y21, old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), Z21)), and(functor(all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), R22, S22), struct('amounts:upto', S22, Y21), arg(Y21, all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), Z21))), [never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `univ(met(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), ['met', never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `findall_sorted(T22, and(functor('set', U22, V22), struct('amounts:upto', V22, Y21), arg(Y21, 'set', V21), univ(A22, ['c', ...V21]), functor(A22, W22, X22), struct('amounts:upto', X22, D22), arg(D22, A22, E22), once(or(unify(E22, never(T22)), and(not_unify(E22, never(Y22)), unify(T22, never(E22))))), findall(1, and(functor(met(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), Z22, A23), struct('amounts:upto', A23, B23), arg(B23, met(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), C23), identical(C23, T22)), [])), [])`
- `univ('all', ['all'])`
- `findall(D23, and(functor('all', E23, F23), struct('amounts:upto', F23, G23), arg(G23, 'all', D23), once(or(eq(G23, 1), and(is(H23, sub(G23, 1)), arg(H23, 'all', I23), not_identical(D23, I23))))), [])`
- cases:further("\[\]", \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery), never enters(Alex, Monday, atrium), visits(Alex, Monday, gallery)\], "\[\]", "\[\]")

### cases:shown(\[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

Clause 64:

`Ls` = \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], `Case` = \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\], `Old` = `old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard'))`, `K` = ?J23, `_#0` = ?K23, `Arity136` = ?L23, `I` = ?M23, `L` = ?N23, `M` = ?O23, `_#1` = ?P23, `C` = ?Q23, `D` = ?R23, `_#2` = ?S23, `Arity137` = ?T23, `J` = ?U23, `_#3` = ?V23, `Arity139` = ?W23, `I138` = ?X23, `Item138` = ?Y23, `_#4` = ?Z23, `Arity140` = ?A24, `H` = ?B24, `N` = ?C24, `P` = ?D24, `_#5` = ?E24, `_#6` = ?F24, `Arity142` = ?G24, `I141` = ?H24, `Item141` = ?I24, `Ks0` = \[sees(Alex, Monday, exhibit)\], `All143` = `all(struct('$md:sees', 'Alex', 'Monday', 'exhibit'))`, `Item146` = ?J24, `_#7` = ?K24, `Arity148` = ?L24, `I144` = ?M24, `H145` = ?N24, `Before147` = ?O24, `Ks` = \[sees(Alex, Monday, exhibit)\]

- `univ(old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), ['old', never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `findall_sorted(J23, and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), K23, L23), struct('amounts:upto', L23, M23), arg(M23, old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), N23), once(or(unify(N23, never(O23)), and(not_unify(N23, never(P23)), unify(O23, never(N23))))), struct('cases:clause', O23, Q23), univ(R23, ['c', ...Q23]), functor(R23, S23, T23), struct('amounts:upto', T23, U23), arg(U23, R23, J23), findall(1, and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), V23, W23), struct('amounts:upto', W23, X23), arg(X23, old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), Y23), identical(Y23, J23)), []), findall(1, and(functor(R23, Z23, A24), struct('amounts:upto', A24, B24), arg(B24, R23, C24), not_identical(C24, J23), once(or(unify(C24, never(D24)), and(not_unify(C24, never(E24)), unify(D24, never(C24))))), findall(1, and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), F24, G24), struct('amounts:upto', G24, H24), arg(H24, old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), I24), identical(I24, D24)), []), not(struct('cases:settled', D24))), [])), [struct('$md:sees', 'Alex', 'Monday', 'exhibit')])`
- `univ(all(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), ['all', struct('$md:sees', 'Alex', 'Monday', 'exhibit')])`
- `findall(J24, and(functor(all(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), K24, L24), struct('amounts:upto', L24, M24), arg(M24, all(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), J24), once(or(eq(M24, 1), and(is(N24, sub(M24, 1)), arg(N24, all(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), O24), not_identical(J24, O24))))), [struct('$md:sees', 'Alex', 'Monday', 'exhibit')])`
- cases:completed(\[sees(Alex, Monday, exhibit)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:completed(\[sees(Alex, Monday, exhibit)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

Clause 66:

`K` = sees(Alex, Monday, exhibit), `Ks` = "\[\]", `Ls` = \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], `Case` = \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\], `New` = `struct('new', struct('$md:sees', 'Alex', 'Monday', 'exhibit'))`, `Old` = `old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard'))`, `L` = ?P24, `_#0` = ?Q24, `Arity150` = ?R24, `I` = ?S24, `_#1` = ?T24, `Arity151` = ?U24, `Ms` = \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]

- `univ(struct('new', struct('$md:sees', 'Alex', 'Monday', 'exhibit')), ['new', struct('$md:sees', 'Alex', 'Monday', 'exhibit')])`
- `univ(old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), ['old', never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `findall(P24, or(and(functor(struct('new', struct('$md:sees', 'Alex', 'Monday', 'exhibit')), Q24, R24), struct('amounts:upto', R24, S24), arg(S24, struct('new', struct('$md:sees', 'Alex', 'Monday', 'exhibit')), P24)), and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), T24, U24), struct('amounts:upto', U24, S24), arg(S24, old(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), P24))), [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- cases:shown(\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:shown(\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

Clause 64:

`Ls` = \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], `Case` = \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\], `Old` = `old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard'))`, `K` = ?V24, `_#0` = ?W24, `Arity136` = ?X24, `I` = ?Y24, `L` = ?Z24, `M` = ?A25, `_#1` = ?B25, `C` = ?C25, `D` = ?D25, `_#2` = ?E25, `Arity137` = ?F25, `J` = ?G25, `_#3` = ?H25, `Arity139` = ?I25, `I138` = ?J25, `Item138` = ?K25, `_#4` = ?L25, `Arity140` = ?M25, `H` = ?N25, `N` = ?O25, `P` = ?P25, `_#5` = ?Q25, `_#6` = ?R25, `Arity142` = ?S25, `I141` = ?T25, `Item141` = ?U25, `Ks0` = "\[\]", `All143` = all, `Item146` = ?V25, `_#7` = ?W25, `Arity148` = ?X25, `I144` = ?Y25, `H145` = ?Z25, `Before147` = ?A26, `Ks` = "\[\]"

- `univ(old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), ['old', struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `findall_sorted(V24, and(functor(old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), W24, X24), struct('amounts:upto', X24, Y24), arg(Y24, old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), Z24), once(or(unify(Z24, never(A25)), and(not_unify(Z24, never(B25)), unify(A25, never(Z24))))), struct('cases:clause', A25, C25), univ(D25, ['c', ...C25]), functor(D25, E25, F25), struct('amounts:upto', F25, G25), arg(G25, D25, V24), findall(1, and(functor(old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), H25, I25), struct('amounts:upto', I25, J25), arg(J25, old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), K25), identical(K25, V24)), []), findall(1, and(functor(D25, L25, M25), struct('amounts:upto', M25, N25), arg(N25, D25, O25), not_identical(O25, V24), once(or(unify(O25, never(P25)), and(not_unify(O25, never(Q25)), unify(P25, never(O25))))), findall(1, and(functor(old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), R25, S25), struct('amounts:upto', S25, T25), arg(T25, old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), U25), identical(U25, P25)), []), not(struct('cases:settled', P25))), [])), [])`
- `univ('all', ['all'])`
- `findall(V25, and(functor('all', W25, X25), struct('amounts:upto', X25, Y25), arg(Y25, 'all', V25), once(or(eq(Y25, 1), and(is(Z25, sub(Y25, 1)), arg(Z25, 'all', A26), not_identical(V25, A26))))), [])`
- cases:completed("\[\]", \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### question 3(west hall, \[never enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

Clause 16, line 47:

?hall = west hall, `V1` = \[never enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\]

- open enters(Alex, Monday, west hall)

### open enters(Alex, Monday, west hall)

Clause 62:

`A` = enters(Alex, Monday, west hall), `Case` = \[never enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\], `Cs` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `Ls` = \[never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]

- cases:possible(enters(Alex, Monday, west hall))
- cases:relevant(enters(Alex, Monday, west hall), \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])
- cases:solve(\[\[never enters(Alex, Monday, west hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], cases:open(\[never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]))
- cases:shown(\[never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:relevant(enters(Alex, Monday, west hall), \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

Clause 44:

`L` = enters(Alex, Monday, west hall), `Cs` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `M` = never enters(Alex, Monday, west hall), `_#0` = ?B26

- `once(or(unify(struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')))), and(not_unify(struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(B26)), unify(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))))))`
- cases:gather(\[enters(Alex, Monday, west hall)\], \[never enters(Alex, Monday, west hall)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

### cases:gather(\[enters(Alex, Monday, west hall)\], \[never enters(Alex, Monday, west hall)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

Clause 45:

`Ls` = \[enters(Alex, Monday, west hall)\], `Seen` = \[never enters(Alex, Monday, west hall)\], `Cs` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `All` = `all(struct('$md:enters', 'Alex', 'Monday', 'west hall'))`, `Old` = `old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')))`, `C` = ?C26, `_#0` = ?D26, `Arity90` = ?E26, `I` = ?F26, `L` = ?G26, `D` = ?H26, `_#1` = ?I26, `Arity91` = ?J26, `J` = ?K26, `K` = ?L26, `_#2` = ?M26, `Arity92` = ?N26, `H` = ?O26, `S` = ?P26, `Cs0` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `All93` = `all([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`, `Item96` = ?Q26, `_#3` = ?R26, `Arity98` = ?S26, `I94` = ?T26, `H95` = ?U26, `Before97` = ?V26, `New` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `Set` = `set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`, `_#4` = ?W26, `Arity99` = ?X26, `_#5` = ?Y26, `Arity100` = ?Z26, `Next` = \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall)\], `Met` = `met(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'))`, `M` = ?A27, `_#6` = ?B27, `Arity101` = ?C27, `_#7` = ?D27, `Arity102` = ?E27, `_#8` = ?F27, `_#9` = ?G27, `Arity104` = ?H27, `I103` = ?I27, `Item103` = ?J27, `Ms0` = \[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], `All105` = `all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery'))`, `Item108` = ?K27, `_#10` = ?L27, `Arity110` = ?M27, `I106` = ?N27, `H107` = ?O27, `Before109` = ?P27, `Ms` = \[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]

- `univ(all(struct('$md:enters', 'Alex', 'Monday', 'west hall')), ['all', struct('$md:enters', 'Alex', 'Monday', 'west hall')])`
- `univ(old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), ['old', never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))])`
- `findall_sorted(C26, and(functor(all(struct('$md:enters', 'Alex', 'Monday', 'west hall')), D26, E26), struct('amounts:upto', E26, F26), arg(F26, all(struct('$md:enters', 'Alex', 'Monday', 'west hall')), G26), struct('cases:helps', G26, C26), univ(H26, ['c', ...C26]), findall(1, and(functor(H26, I26, J26), struct('amounts:upto', J26, K26), arg(K26, H26, L26), functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), M26, N26), struct('amounts:upto', N26, O26), arg(O26, old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), P26), identical(L26, P26)), [])), [[struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `univ(all([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), ['all', [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `findall(Q26, and(functor(all([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), R26, S26), struct('amounts:upto', S26, T26), arg(T26, all([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), Q26), once(or(eq(T26, 1), and(is(U26, sub(T26, 1)), arg(U26, all([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), V26), not_identical(Q26, V26))))), [[struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `univ(set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), ['set', [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `findall(G26, or(and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), W26, X26), struct('amounts:upto', X26, F26), arg(F26, old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), G26)), and(functor(all(struct('$md:enters', 'Alex', 'Monday', 'west hall')), Y26, Z26), struct('amounts:upto', Z26, F26), arg(F26, all(struct('$md:enters', 'Alex', 'Monday', 'west hall')), G26))), [never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall')])`
- `univ(met(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall')), ['met', never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall')])`
- `findall_sorted(A27, and(functor(set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), B27, C27), struct('amounts:upto', C27, F26), arg(F26, set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), C26), univ(H26, ['c', ...C26]), functor(H26, D27, E27), struct('amounts:upto', E27, K26), arg(K26, H26, L26), once(or(unify(L26, never(A27)), and(not_unify(L26, never(F27)), unify(A27, never(L26))))), findall(1, and(functor(met(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall')), G27, H27), struct('amounts:upto', H27, I27), arg(I27, met(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall')), J27), identical(J27, A27)), [])), [never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `univ(all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), ['all', never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `findall(K27, and(functor(all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), L27, M27), struct('amounts:upto', M27, N27), arg(N27, all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), K27), once(or(eq(N27, 1), and(is(O27, sub(N27, 1)), arg(O27, all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), P27), not_identical(K27, P27))))), [never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- cases:further(\[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

### cases:further(\[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

Clause 47:

`L` = never enters(Alex, Monday, atrium), `Ls` = \[never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], `Seen` = \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall)\], `New` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `Cs` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `Rest` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `Set` = `set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`, `More` = `more([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`, `C` = ?Q27, `_#0` = ?R27, `Arity111` = ?S27, `I` = ?T27, `_#1` = ?U27, `Arity112` = ?V27

- cases:gather(\[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])
- `univ(set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), ['set', [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `univ(more([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), ['more', [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `findall(Q27, or(and(functor(set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), R27, S27), struct('amounts:upto', S27, T27), arg(T27, set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), Q27)), and(functor(more([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), U27, V27), struct('amounts:upto', V27, T27), arg(T27, more([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), Q27))), [[struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))], [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`

### cases:gather(\[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

Clause 45:

`Ls` = \[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], `Seen` = \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall)\], `Cs` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `All` = `all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery'))`, `Old` = `old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'))`, `C` = ?W27, `_#0` = ?X27, `Arity90` = ?Y27, `I` = ?Z27, `L` = ?A28, `D` = ?B28, `_#1` = ?C28, `Arity91` = ?D28, `J` = ?E28, `K` = ?F28, `_#2` = ?G28, `Arity92` = ?H28, `H` = ?I28, `S` = ?J28, `Cs0` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `All93` = `all([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`, `Item96` = ?K28, `_#3` = ?L28, `Arity98` = ?M28, `I94` = ?N28, `H95` = ?O28, `Before97` = ?P28, `New` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `Set` = `set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`, `_#4` = ?Q28, `Arity99` = ?R28, `_#5` = ?S28, `Arity100` = ?T28, `Next` = \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], `Met` = `met(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery'))`, `M` = ?U28, `_#6` = ?V28, `Arity101` = ?W28, `_#7` = ?X28, `Arity102` = ?Y28, `_#8` = ?Z28, `_#9` = ?A29, `Arity104` = ?B29, `I103` = ?C29, `Item103` = ?D29, `Ms0` = \[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], `All105` = `all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, `Item108` = ?E29, `_#10` = ?F29, `Arity110` = ?G29, `I106` = ?H29, `H107` = ?I29, `Before109` = ?J29, `Ms` = \[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\]

- `univ(all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), ['all', never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `univ(old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall')), ['old', never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall')])`
- `findall_sorted(W27, and(functor(all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), X27, Y27), struct('amounts:upto', Y27, Z27), arg(Z27, all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), A28), struct('cases:helps', A28, W27), univ(B28, ['c', ...W27]), findall(1, and(functor(B28, C28, D28), struct('amounts:upto', D28, E28), arg(E28, B28, F28), functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall')), G28, H28), struct('amounts:upto', H28, I28), arg(I28, old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall')), J28), identical(F28, J28)), [])), [[struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `univ(all([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), ['all', [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `findall(K28, and(functor(all([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), L28, M28), struct('amounts:upto', M28, N28), arg(N28, all([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), K28), once(or(eq(N28, 1), and(is(O28, sub(N28, 1)), arg(O28, all([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), P28), not_identical(K28, P28))))), [[struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `univ(set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), ['set', [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `findall(A28, or(and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall')), Q28, R28), struct('amounts:upto', R28, Z27), arg(Z27, old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall')), A28)), and(functor(all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), S28, T28), struct('amounts:upto', T28, Z27), arg(Z27, all(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), A28))), [never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `univ(met(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), ['met', never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `findall_sorted(U28, and(functor(set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), V28, W28), struct('amounts:upto', W28, Z27), arg(Z27, set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), W27), univ(B28, ['c', ...W27]), functor(B28, X28, Y28), struct('amounts:upto', Y28, E28), arg(E28, B28, F28), once(or(unify(F28, never(U28)), and(not_unify(F28, never(Z28)), unify(U28, never(F28))))), findall(1, and(functor(met(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), A29, B29), struct('amounts:upto', B29, C29), arg(C29, met(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), D29), identical(D29, U28)), [])), [never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `univ(all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), ['all', never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `findall(E29, and(functor(all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), F29, G29), struct('amounts:upto', G29, H29), arg(H29, all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), E29), once(or(eq(H29, 1), and(is(I29, sub(H29, 1)), arg(I29, all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), J29), not_identical(E29, J29))))), [never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- cases:further(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

### cases:further(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

Clause 47:

`L` = never visits(Alex, Monday, courtyard), `Ls` = \[never visits(Alex, Monday, gallery)\], `Seen` = \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], `New` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `Cs` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`, `More` = more, `C` = ?K29, `_#0` = ?L29, `Arity111` = ?M29, `I` = ?N29, `_#1` = ?O29, `Arity112` = ?P29

- cases:gather(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], "\[\]")
- `univ(set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), ['set', [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `univ('more', ['more'])`
- `findall(K29, or(and(functor(set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), L29, M29), struct('amounts:upto', M29, N29), arg(N29, set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), K29)), and(functor('more', O29, P29), struct('amounts:upto', P29, N29), arg(N29, 'more', K29))), [[struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`

### cases:gather(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], "\[\]")

Clause 45:

`Ls` = \[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], `Seen` = \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, `Old` = `old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery'))`, `C` = ?Q29, `_#0` = ?R29, `Arity90` = ?S29, `I` = ?T29, `L` = ?U29, `D` = ?V29, `_#1` = ?W29, `Arity91` = ?X29, `J` = ?Y29, `K` = ?Z29, `_#2` = ?A30, `Arity92` = ?B30, `H` = ?C30, `S` = ?D30, `Cs0` = "\[\]", `All93` = all, `Item96` = ?E30, `_#3` = ?F30, `Arity98` = ?G30, `I94` = ?H30, `H95` = ?I30, `Before97` = ?J30, `New` = "\[\]", `Set` = set, `_#4` = ?K30, `Arity99` = ?L30, `_#5` = ?M30, `Arity100` = ?N30, `Next` = \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], `Met` = `met(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, `M` = ?O30, `_#6` = ?P30, `Arity101` = ?Q30, `_#7` = ?R30, `Arity102` = ?S30, `_#8` = ?T30, `_#9` = ?U30, `Arity104` = ?V30, `I103` = ?W30, `Item103` = ?X30, `Ms0` = "\[\]", `All105` = all, `Item108` = ?Y30, `_#10` = ?Z30, `Arity110` = ?A31, `I106` = ?B31, `H107` = ?C31, `Before109` = ?D31, `Ms` = "\[\]"

- `univ(all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), ['all', never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `univ(old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), ['old', never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `findall_sorted(Q29, and(functor(all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), R29, S29), struct('amounts:upto', S29, T29), arg(T29, all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), U29), struct('cases:helps', U29, Q29), univ(V29, ['c', ...Q29]), findall(1, and(functor(V29, W29, X29), struct('amounts:upto', X29, Y29), arg(Y29, V29, Z29), functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), A30, B30), struct('amounts:upto', B30, C30), arg(C30, old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), D30), identical(Z29, D30)), [])), [])`
- `univ('all', ['all'])`
- `findall(E30, and(functor('all', F30, G30), struct('amounts:upto', G30, H30), arg(H30, 'all', E30), once(or(eq(H30, 1), and(is(I30, sub(H30, 1)), arg(I30, 'all', J30), not_identical(E30, J30))))), [])`
- `univ('set', ['set'])`
- `findall(U29, or(and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), K30, L30), struct('amounts:upto', L30, T29), arg(T29, old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), U29)), and(functor(all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), M30, N30), struct('amounts:upto', N30, T29), arg(T29, all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), U29))), [never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `univ(met(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), ['met', never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `findall_sorted(O30, and(functor('set', P30, Q30), struct('amounts:upto', Q30, T29), arg(T29, 'set', Q29), univ(V29, ['c', ...Q29]), functor(V29, R30, S30), struct('amounts:upto', S30, Y29), arg(Y29, V29, Z29), once(or(unify(Z29, never(O30)), and(not_unify(Z29, never(T30)), unify(O30, never(Z29))))), findall(1, and(functor(met(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), U30, V30), struct('amounts:upto', V30, W30), arg(W30, met(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), X30), identical(X30, O30)), [])), [])`
- `univ('all', ['all'])`
- `findall(Y30, and(functor('all', Z30, A31), struct('amounts:upto', A31, B31), arg(B31, 'all', Y30), once(or(eq(B31, 1), and(is(C31, sub(B31, 1)), arg(C31, 'all', D31), not_identical(Y30, D31))))), [])`
- cases:further("\[\]", \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], "\[\]", "\[\]")

### cases:shown(\[never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

Clause 64:

`Ls` = \[never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\], `Case` = \[never enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\], `Old` = `old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard'))`, `K` = ?E31, `_#0` = ?F31, `Arity136` = ?G31, `I` = ?H31, `L` = ?I31, `M` = ?J31, `_#1` = ?K31, `C` = ?L31, `D` = ?M31, `_#2` = ?N31, `Arity137` = ?O31, `J` = ?P31, `_#3` = ?Q31, `Arity139` = ?R31, `I138` = ?S31, `Item138` = ?T31, `_#4` = ?U31, `Arity140` = ?V31, `H` = ?W31, `N` = ?X31, `P` = ?Y31, `_#5` = ?Z31, `_#6` = ?A32, `Arity142` = ?B32, `I141` = ?C32, `Item141` = ?D32, `Ks0` = \[sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit)\], `All143` = `all(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:sees', 'Alex', 'Monday', 'exhibit'))`, `Item146` = ?E32, `_#7` = ?F32, `Arity148` = ?G32, `I144` = ?H32, `H145` = ?I32, `Before147` = ?J32, `Ks` = \[sees(Alex, Monday, exhibit)\]

- `univ(old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), ['old', never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `findall_sorted(E31, and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), F31, G31), struct('amounts:upto', G31, H31), arg(H31, old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), I31), once(or(unify(I31, never(J31)), and(not_unify(I31, never(K31)), unify(J31, never(I31))))), struct('cases:clause', J31, L31), univ(M31, ['c', ...L31]), functor(M31, N31, O31), struct('amounts:upto', O31, P31), arg(P31, M31, E31), findall(1, and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), Q31, R31), struct('amounts:upto', R31, S31), arg(S31, old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), T31), identical(T31, E31)), []), findall(1, and(functor(M31, U31, V31), struct('amounts:upto', V31, W31), arg(W31, M31, X31), not_identical(X31, E31), once(or(unify(X31, never(Y31)), and(not_unify(X31, never(Z31)), unify(Y31, never(X31))))), findall(1, and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), A32, B32), struct('amounts:upto', B32, C32), arg(C32, old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), D32), identical(D32, Y31)), []), not(struct('cases:settled', Y31))), [])), [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:sees', 'Alex', 'Monday', 'exhibit')])`
- `univ(all(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:sees', 'Alex', 'Monday', 'exhibit')), ['all', struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:sees', 'Alex', 'Monday', 'exhibit')])`
- `findall(E32, and(functor(all(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:sees', 'Alex', 'Monday', 'exhibit')), F32, G32), struct('amounts:upto', G32, H32), arg(H32, all(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:sees', 'Alex', 'Monday', 'exhibit')), E32), once(or(eq(H32, 1), and(is(I32, sub(H32, 1)), arg(I32, all(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:sees', 'Alex', 'Monday', 'exhibit')), J32), not_identical(E32, J32))))), [struct('$md:sees', 'Alex', 'Monday', 'exhibit')])`
- cases:completed(\[sees(Alex, Monday, exhibit)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:completed(\[sees(Alex, Monday, exhibit)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

Clause 66:

`K` = sees(Alex, Monday, exhibit), `Ks` = "\[\]", `Ls` = \[never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\], `Case` = \[never enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\], `New` = `struct('new', struct('$md:sees', 'Alex', 'Monday', 'exhibit'))`, `Old` = `old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard'))`, `L` = ?K32, `_#0` = ?L32, `Arity150` = ?M32, `I` = ?N32, `_#1` = ?O32, `Arity151` = ?P32, `Ms` = \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]

- `univ(struct('new', struct('$md:sees', 'Alex', 'Monday', 'exhibit')), ['new', struct('$md:sees', 'Alex', 'Monday', 'exhibit')])`
- `univ(old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), ['old', never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `findall(K32, or(and(functor(struct('new', struct('$md:sees', 'Alex', 'Monday', 'exhibit')), L32, M32), struct('amounts:upto', M32, N32), arg(N32, struct('new', struct('$md:sees', 'Alex', 'Monday', 'exhibit')), K32)), and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), O32, P32), struct('amounts:upto', P32, N32), arg(N32, old(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), K32))), [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- cases:shown(\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:shown(\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

Clause 64:

`Ls` = \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\], `Case` = \[never enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\], `Old` = `old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard'))`, `K` = ?Q32, `_#0` = ?R32, `Arity136` = ?S32, `I` = ?T32, `L` = ?U32, `M` = ?V32, `_#1` = ?W32, `C` = ?X32, `D` = ?Y32, `_#2` = ?Z32, `Arity137` = ?A33, `J` = ?B33, `_#3` = ?C33, `Arity139` = ?D33, `I138` = ?E33, `Item138` = ?F33, `_#4` = ?G33, `Arity140` = ?H33, `H` = ?I33, `N` = ?J33, `P` = ?K33, `_#5` = ?L33, `_#6` = ?M33, `Arity142` = ?N33, `I141` = ?O33, `Item141` = ?P33, `Ks0` = "\[\]", `All143` = all, `Item146` = ?Q33, `_#7` = ?R33, `Arity148` = ?S33, `I144` = ?T33, `H145` = ?U33, `Before147` = ?V33, `Ks` = "\[\]"

- `univ(old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), ['old', struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `findall_sorted(Q32, and(functor(old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), R32, S32), struct('amounts:upto', S32, T32), arg(T32, old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), U32), once(or(unify(U32, never(V32)), and(not_unify(U32, never(W32)), unify(V32, never(U32))))), struct('cases:clause', V32, X32), univ(Y32, ['c', ...X32]), functor(Y32, Z32, A33), struct('amounts:upto', A33, B33), arg(B33, Y32, Q32), findall(1, and(functor(old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), C33, D33), struct('amounts:upto', D33, E33), arg(E33, old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), F33), identical(F33, Q32)), []), findall(1, and(functor(Y32, G33, H33), struct('amounts:upto', H33, I33), arg(I33, Y32, J33), not_identical(J33, Q32), once(or(unify(J33, never(K33)), and(not_unify(J33, never(L33)), unify(K33, never(J33))))), findall(1, and(functor(old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), M33, N33), struct('amounts:upto', N33, O33), arg(O33, old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), P33), identical(P33, K33)), []), not(struct('cases:settled', K33))), [])), [])`
- `univ('all', ['all'])`
- `findall(Q33, and(functor('all', R33, S33), struct('amounts:upto', S33, T33), arg(T33, 'all', Q33), once(or(eq(T33, 1), and(is(U33, sub(T33, 1)), arg(U33, 'all', V33), not_identical(Q33, V33))))), [])`
- cases:completed("\[\]", \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### question 3(atrium, \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

Clause 16, line 47:

?hall = atrium, `V1` = \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\]

- open enters(Alex, Monday, atrium)

### open enters(Alex, Monday, atrium)

Clause 62:

`A` = enters(Alex, Monday, atrium), `Case` = \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\], `Cs` = \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], `Ls` = \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]

- cases:possible(enters(Alex, Monday, atrium))
- cases:relevant(enters(Alex, Monday, atrium), \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])
- cases:solve(\[\[never enters(Alex, Monday, atrium)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], cases:open(\[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]))
- cases:shown(\[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:relevant(enters(Alex, Monday, atrium), \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

Clause 44:

`L` = enters(Alex, Monday, atrium), `Cs` = \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], `M` = never enters(Alex, Monday, atrium), `_#0` = ?W33

- `once(or(unify(struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')))), and(not_unify(struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(W33)), unify(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))))))`
- cases:gather(\[enters(Alex, Monday, atrium)\], \[never enters(Alex, Monday, atrium)\], \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

### cases:gather(\[enters(Alex, Monday, atrium)\], \[never enters(Alex, Monday, atrium)\], \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

Clause 45:

`Ls` = \[enters(Alex, Monday, atrium)\], `Seen` = \[never enters(Alex, Monday, atrium)\], `Cs` = \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], `All` = `all(struct('$md:enters', 'Alex', 'Monday', 'atrium'))`, `Old` = `old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')))`, `C` = ?X33, `_#0` = ?Y33, `Arity90` = ?Z33, `I` = ?A34, `L` = ?B34, `D` = ?C34, `_#1` = ?D34, `Arity91` = ?E34, `J` = ?F34, `K` = ?G34, `_#2` = ?H34, `Arity92` = ?I34, `H` = ?J34, `S` = ?K34, `Cs0` = \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `All93` = `all([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`, `Item96` = ?L34, `_#3` = ?M34, `Arity98` = ?N34, `I94` = ?O34, `H95` = ?P34, `Before97` = ?Q34, `New` = \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `Set` = `set([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`, `_#4` = ?R34, `Arity99` = ?S34, `_#5` = ?T34, `Arity100` = ?U34, `Next` = \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium)\], `Met` = `met(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'))`, `M` = ?V34, `_#6` = ?W34, `Arity101` = ?X34, `_#7` = ?Y34, `Arity102` = ?Z34, `_#8` = ?A35, `_#9` = ?B35, `Arity104` = ?C35, `I103` = ?D35, `Item103` = ?E35, `Ms0` = \[never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\], `All105` = `all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'))`, `Item108` = ?F35, `_#10` = ?G35, `Arity110` = ?H35, `I106` = ?I35, `H107` = ?J35, `Before109` = ?K35, `Ms` = \[never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\]

- `univ(all(struct('$md:enters', 'Alex', 'Monday', 'atrium')), ['all', struct('$md:enters', 'Alex', 'Monday', 'atrium')])`
- `univ(old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), ['old', never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))])`
- `findall_sorted(X33, and(functor(all(struct('$md:enters', 'Alex', 'Monday', 'atrium')), Y33, Z33), struct('amounts:upto', Z33, A34), arg(A34, all(struct('$md:enters', 'Alex', 'Monday', 'atrium')), B34), struct('cases:helps', B34, X33), univ(C34, ['c', ...X33]), findall(1, and(functor(C34, D34, E34), struct('amounts:upto', E34, F34), arg(F34, C34, G34), functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), H34, I34), struct('amounts:upto', I34, J34), arg(J34, old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), K34), identical(G34, K34)), [])), [[struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `univ(all([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), ['all', [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `findall(L34, and(functor(all([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), M34, N34), struct('amounts:upto', N34, O34), arg(O34, all([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), L34), once(or(eq(O34, 1), and(is(P34, sub(O34, 1)), arg(P34, all([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), Q34), not_identical(L34, Q34))))), [[struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `univ(set([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), ['set', [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `findall(B34, or(and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), R34, S34), struct('amounts:upto', S34, A34), arg(A34, old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), B34)), and(functor(all(struct('$md:enters', 'Alex', 'Monday', 'atrium')), T34, U34), struct('amounts:upto', U34, A34), arg(A34, all(struct('$md:enters', 'Alex', 'Monday', 'atrium')), B34))), [never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium')])`
- `univ(met(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium')), ['met', never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium')])`
- `findall_sorted(V34, and(functor(set([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), W34, X34), struct('amounts:upto', X34, A34), arg(A34, set([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), X33), univ(C34, ['c', ...X33]), functor(C34, Y34, Z34), struct('amounts:upto', Z34, F34), arg(F34, C34, G34), once(or(unify(G34, never(V34)), and(not_unify(G34, never(A35)), unify(V34, never(G34))))), findall(1, and(functor(met(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium')), B35, C35), struct('amounts:upto', C35, D35), arg(D35, met(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium')), E35), identical(E35, V34)), [])), [never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `univ(all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), ['all', never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `findall(F35, and(functor(all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), G35, H35), struct('amounts:upto', H35, I35), arg(I35, all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), F35), once(or(eq(I35, 1), and(is(J35, sub(I35, 1)), arg(J35, all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), K35), not_identical(F35, K35))))), [never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- cases:further(\[never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium)\], \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

### cases:further(\[never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium)\], \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

Clause 47:

`L` = never enters(Alex, Monday, west hall), `Ls` = \[visits(Alex, Monday, gallery)\], `Seen` = \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium)\], `New` = \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], `Cs` = \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], `Rest` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], `Set` = `set([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`, `More` = `more([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))])`, `C` = ?L35, `_#0` = ?M35, `Arity111` = ?N35, `I` = ?O35, `_#1` = ?P35, `Arity112` = ?Q35

- cases:gather(\[never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])
- `univ(set([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), ['set', [struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]])`
- `univ(more([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), ['more', [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]])`
- `findall(L35, or(and(functor(set([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), M35, N35), struct('amounts:upto', N35, O35), arg(O35, set([struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))]), L35)), and(functor(more([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), P35, Q35), struct('amounts:upto', Q35, O35), arg(O35, more([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), L35))), [[struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))], [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]])`

### cases:gather(\[never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

Clause 45:

`Ls` = \[never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\], `Seen` = \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium)\], `Cs` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], `All` = `all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'))`, `Old` = `old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'))`, `C` = ?R35, `_#0` = ?S35, `Arity90` = ?T35, `I` = ?U35, `L` = ?V35, `D` = ?W35, `_#1` = ?X35, `Arity91` = ?Y35, `J` = ?Z35, `K` = ?A36, `_#2` = ?B36, `Arity92` = ?C36, `H` = ?D36, `S` = ?E36, `Cs0` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `All93` = `all([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`, `Item96` = ?F36, `_#3` = ?G36, `Arity98` = ?H36, `I94` = ?I36, `H95` = ?J36, `Before97` = ?K36, `New` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `Set` = `set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`, `_#4` = ?L36, `Arity99` = ?M36, `_#5` = ?N36, `Arity100` = ?O36, `Next` = \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\], `Met` = `met(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'))`, `M` = ?P36, `_#6` = ?Q36, `Arity101` = ?R36, `_#7` = ?S36, `Arity102` = ?T36, `_#8` = ?U36, `_#9` = ?V36, `Arity104` = ?W36, `I103` = ?X36, `Item103` = ?Y36, `Ms0` = \[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], `All105` = `all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, `Item108` = ?Z36, `_#10` = ?A37, `Arity110` = ?B37, `I106` = ?C37, `H107` = ?D37, `Before109` = ?E37, `Ms` = \[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\]

- `univ(all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), ['all', never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `univ(old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium')), ['old', never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium')])`
- `findall_sorted(R35, and(functor(all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), S35, T35), struct('amounts:upto', T35, U35), arg(U35, all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), V35), struct('cases:helps', V35, R35), univ(W35, ['c', ...R35]), findall(1, and(functor(W35, X35, Y35), struct('amounts:upto', Y35, Z35), arg(Z35, W35, A36), functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium')), B36, C36), struct('amounts:upto', C36, D36), arg(D36, old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium')), E36), identical(A36, E36)), [])), [[struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `univ(all([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), ['all', [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `findall(F36, and(functor(all([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), G36, H36), struct('amounts:upto', H36, I36), arg(I36, all([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), F36), once(or(eq(I36, 1), and(is(J36, sub(I36, 1)), arg(J36, all([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), K36), not_identical(F36, K36))))), [[struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `univ(set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), ['set', [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `findall(V35, or(and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium')), L36, M36), struct('amounts:upto', M36, U35), arg(U35, old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium')), V35)), and(functor(all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), N36, O36), struct('amounts:upto', O36, U35), arg(U35, all(never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), V35))), [never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `univ(met(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), ['met', never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `findall_sorted(P36, and(functor(set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), Q36, R36), struct('amounts:upto', R36, U35), arg(U35, set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), R35), univ(W35, ['c', ...R35]), functor(W35, S36, T36), struct('amounts:upto', T36, Z35), arg(Z35, W35, A36), once(or(unify(A36, never(P36)), and(not_unify(A36, never(U36)), unify(P36, never(A36))))), findall(1, and(functor(met(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), V36, W36), struct('amounts:upto', W36, X36), arg(X36, met(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), Y36), identical(Y36, P36)), [])), [never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `univ(all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), ['all', never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `findall(Z36, and(functor(all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), A37, B37), struct('amounts:upto', B37, C37), arg(C37, all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), Z36), once(or(eq(C37, 1), and(is(D37, sub(C37, 1)), arg(D37, all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), E37), not_identical(Z36, E37))))), [never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- cases:further(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

### cases:further(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

Clause 47:

`L` = never visits(Alex, Monday, courtyard), `Ls` = \[never visits(Alex, Monday, gallery)\], `Seen` = \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\], `New` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], `Cs` = \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], `Rest` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], `Set` = `set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`, `More` = `more([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))])`, `C` = ?F37, `_#0` = ?G37, `Arity111` = ?H37, `I` = ?I37, `_#1` = ?J37, `Arity112` = ?K37

- cases:gather(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])
- `univ(set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), ['set', [struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]])`
- `univ(more([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), ['more', [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]])`
- `findall(F37, or(and(functor(set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), G37, H37), struct('amounts:upto', H37, I37), arg(I37, set([struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')]), F37)), and(functor(more([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), J37, K37), struct('amounts:upto', K37, I37), arg(I37, more([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), F37))), [[struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')], [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]])`

### cases:gather(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

Clause 45:

`Ls` = \[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], `Seen` = \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\], `Cs` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], `All` = `all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, `Old` = `old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'))`, `C` = ?L37, `_#0` = ?M37, `Arity90` = ?N37, `I` = ?O37, `L` = ?P37, `D` = ?Q37, `_#1` = ?R37, `Arity91` = ?S37, `J` = ?T37, `K` = ?U37, `_#2` = ?V37, `Arity92` = ?W37, `H` = ?X37, `S` = ?Y37, `Cs0` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], `All93` = `all([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))])`, `Item96` = ?Z37, `_#3` = ?A38, `Arity98` = ?B38, `I94` = ?C38, `H95` = ?D38, `Before97` = ?E38, `New` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], `Set` = `set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))])`, `_#4` = ?F38, `Arity99` = ?G38, `_#5` = ?H38, `Arity100` = ?I38, `Next` = \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], `Met` = `met(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, `M` = ?J38, `_#6` = ?K38, `Arity101` = ?L38, `_#7` = ?M38, `Arity102` = ?N38, `_#8` = ?O38, `_#9` = ?P38, `Arity104` = ?Q38, `I103` = ?R38, `Item103` = ?S38, `Ms0` = \[never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard)\], `All105` = `all(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'))`, `Item108` = ?T38, `_#10` = ?U38, `Arity110` = ?V38, `I106` = ?W38, `H107` = ?X38, `Before109` = ?Y38, `Ms` = \[never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard)\]

- `univ(all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), ['all', never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `univ(old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), ['old', never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')])`
- `findall_sorted(L37, and(functor(all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), M37, N37), struct('amounts:upto', N37, O37), arg(O37, all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), P37), struct('cases:helps', P37, L37), univ(Q37, ['c', ...L37]), findall(1, and(functor(Q37, R37, S37), struct('amounts:upto', S37, T37), arg(T37, Q37, U37), functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), V37, W37), struct('amounts:upto', W37, X37), arg(X37, old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), Y37), identical(U37, Y37)), [])), [[struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]])`
- `univ(all([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), ['all', [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]])`
- `findall(Z37, and(functor(all([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), A38, B38), struct('amounts:upto', B38, C38), arg(C38, all([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), Z37), once(or(eq(C38, 1), and(is(D38, sub(C38, 1)), arg(D38, all([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), E38), not_identical(Z37, E38))))), [[struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]])`
- `univ(set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), ['set', [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]])`
- `findall(P37, or(and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), F38, G38), struct('amounts:upto', G38, O37), arg(O37, old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery')), P37)), and(functor(all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), H38, I38), struct('amounts:upto', I38, O37), arg(O37, all(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), P37))), [never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `univ(met(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), ['met', never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `findall_sorted(J38, and(functor(set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), K38, L38), struct('amounts:upto', L38, O37), arg(O37, set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), L37), univ(Q37, ['c', ...L37]), functor(Q37, M38, N38), struct('amounts:upto', N38, T37), arg(T37, Q37, U37), once(or(unify(U37, never(J38)), and(not_unify(U37, never(O38)), unify(J38, never(U37))))), findall(1, and(functor(met(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), P38, Q38), struct('amounts:upto', Q38, R38), arg(R38, met(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), S38), identical(S38, J38)), [])), [never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `univ(all(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), ['all', never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `findall(T38, and(functor(all(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), U38, V38), struct('amounts:upto', V38, W38), arg(W38, all(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), T38), once(or(eq(W38, 1), and(is(X38, sub(W38, 1)), arg(X38, all(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), Y38), not_identical(T38, Y38))))), [never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- cases:further(\[never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

### cases:further(\[never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

Clause 47:

`L` = never enters(Alex, Monday, east hall), `Ls` = \[visits(Alex, Monday, courtyard)\], `Seen` = \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], `New` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], `Cs` = \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))])`, `More` = more, `C` = ?Z38, `_#0` = ?A39, `Arity111` = ?B39, `I` = ?C39, `_#1` = ?D39, `Arity112` = ?E39

- cases:gather(\[never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], "\[\]")
- `univ(set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), ['set', [struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]])`
- `univ('more', ['more'])`
- `findall(Z38, or(and(functor(set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), A39, B39), struct('amounts:upto', B39, C39), arg(C39, set([struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]), Z38)), and(functor('more', D39, E39), struct('amounts:upto', E39, C39), arg(C39, 'more', Z38))), [[struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))]])`

### cases:gather(\[never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], "\[\]")

Clause 45:

`Ls` = \[never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard)\], `Seen` = \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'))`, `Old` = `old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, `C` = ?F39, `_#0` = ?G39, `Arity90` = ?H39, `I` = ?I39, `L` = ?J39, `D` = ?K39, `_#1` = ?L39, `Arity91` = ?M39, `J` = ?N39, `K` = ?O39, `_#2` = ?P39, `Arity92` = ?Q39, `H` = ?R39, `S` = ?S39, `Cs0` = "\[\]", `All93` = all, `Item96` = ?T39, `_#3` = ?U39, `Arity98` = ?V39, `I94` = ?W39, `H95` = ?X39, `Before97` = ?Y39, `New` = "\[\]", `Set` = set, `_#4` = ?Z39, `Arity99` = ?A40, `_#5` = ?B40, `Arity100` = ?C40, `Next` = \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard)\], `Met` = `met(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard'))`, `M` = ?D40, `_#6` = ?E40, `Arity101` = ?F40, `_#7` = ?G40, `Arity102` = ?H40, `_#8` = ?I40, `_#9` = ?J40, `Arity104` = ?K40, `I103` = ?L40, `Item103` = ?M40, `Ms0` = "\[\]", `All105` = all, `Item108` = ?N40, `_#10` = ?O40, `Arity110` = ?P40, `I106` = ?Q40, `H107` = ?R40, `Before109` = ?S40, `Ms` = "\[\]"

- `univ(all(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), ['all', never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `univ(old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), ['old', never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))])`
- `findall_sorted(F39, and(functor(all(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), G39, H39), struct('amounts:upto', H39, I39), arg(I39, all(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), J39), struct('cases:helps', J39, F39), univ(K39, ['c', ...F39]), findall(1, and(functor(K39, L39, M39), struct('amounts:upto', M39, N39), arg(N39, K39, O39), functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), P39, Q39), struct('amounts:upto', Q39, R39), arg(R39, old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), S39), identical(O39, S39)), [])), [])`
- `univ('all', ['all'])`
- `findall(T39, and(functor('all', U39, V39), struct('amounts:upto', V39, W39), arg(W39, 'all', T39), once(or(eq(W39, 1), and(is(X39, sub(W39, 1)), arg(X39, 'all', Y39), not_identical(T39, Y39))))), [])`
- `univ('set', ['set'])`
- `findall(J39, or(and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), Z39, A40), struct('amounts:upto', A40, I39), arg(I39, old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), J39)), and(functor(all(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), B40, C40), struct('amounts:upto', C40, I39), arg(I39, all(never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), J39))), [never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `univ(met(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), ['met', never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `findall_sorted(D40, and(functor('set', E40, F40), struct('amounts:upto', F40, I39), arg(I39, 'set', F39), univ(K39, ['c', ...F39]), functor(K39, G40, H40), struct('amounts:upto', H40, N39), arg(N39, K39, O39), once(or(unify(O39, never(D40)), and(not_unify(O39, never(I40)), unify(D40, never(O39))))), findall(1, and(functor(met(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), J40, K40), struct('amounts:upto', K40, L40), arg(L40, met(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:visits', 'Alex', 'Monday', 'gallery'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), never(struct('$md:visits', 'Alex', 'Monday', 'gallery')), never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), M40), identical(M40, D40)), [])), [])`
- `univ('all', ['all'])`
- `findall(N40, and(functor('all', O40, P40), struct('amounts:upto', P40, Q40), arg(Q40, 'all', N40), once(or(eq(Q40, 1), and(is(R40, sub(Q40, 1)), arg(R40, 'all', S40), not_identical(N40, S40))))), [])`
- cases:further("\[\]", \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard)\], "\[\]", "\[\]")

### cases:shown(\[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

Clause 64:

`Ls` = \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], `Case` = \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\], `Old` = `old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard'))`, `K` = ?T40, `_#0` = ?U40, `Arity136` = ?V40, `I` = ?W40, `L` = ?X40, `M` = ?Y40, `_#1` = ?Z40, `C` = ?A41, `D` = ?B41, `_#2` = ?C41, `Arity137` = ?D41, `J` = ?E41, `_#3` = ?F41, `Arity139` = ?G41, `I138` = ?H41, `Item138` = ?I41, `_#4` = ?J41, `Arity140` = ?K41, `H` = ?L41, `N` = ?M41, `P` = ?N41, `_#5` = ?O41, `_#6` = ?P41, `Arity142` = ?Q41, `I141` = ?R41, `Item141` = ?S41, `Ks0` = \[sees(Alex, Monday, exhibit)\], `All143` = `all(struct('$md:sees', 'Alex', 'Monday', 'exhibit'))`, `Item146` = ?T41, `_#7` = ?U41, `Arity148` = ?V41, `I144` = ?W41, `H145` = ?X41, `Before147` = ?Y41, `Ks` = \[sees(Alex, Monday, exhibit)\]

- `univ(old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), ['old', never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `findall_sorted(T40, and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), U40, V40), struct('amounts:upto', V40, W40), arg(W40, old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), X40), once(or(unify(X40, never(Y40)), and(not_unify(X40, never(Z40)), unify(Y40, never(X40))))), struct('cases:clause', Y40, A41), univ(B41, ['c', ...A41]), functor(B41, C41, D41), struct('amounts:upto', D41, E41), arg(E41, B41, T40), findall(1, and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), F41, G41), struct('amounts:upto', G41, H41), arg(H41, old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), I41), identical(I41, T40)), []), findall(1, and(functor(B41, J41, K41), struct('amounts:upto', K41, L41), arg(L41, B41, M41), not_identical(M41, T40), once(or(unify(M41, never(N41)), and(not_unify(M41, never(O41)), unify(N41, never(M41))))), findall(1, and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), P41, Q41), struct('amounts:upto', Q41, R41), arg(R41, old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), S41), identical(S41, N41)), []), not(struct('cases:settled', N41))), [])), [struct('$md:sees', 'Alex', 'Monday', 'exhibit')])`
- `univ(all(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), ['all', struct('$md:sees', 'Alex', 'Monday', 'exhibit')])`
- `findall(T41, and(functor(all(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), U41, V41), struct('amounts:upto', V41, W41), arg(W41, all(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), T41), once(or(eq(W41, 1), and(is(X41, sub(W41, 1)), arg(X41, all(struct('$md:sees', 'Alex', 'Monday', 'exhibit')), Y41), not_identical(T41, Y41))))), [struct('$md:sees', 'Alex', 'Monday', 'exhibit')])`
- cases:completed(\[sees(Alex, Monday, exhibit)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:completed(\[sees(Alex, Monday, exhibit)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

Clause 66:

`K` = sees(Alex, Monday, exhibit), `Ks` = "\[\]", `Ls` = \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], `Case` = \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\], `New` = `struct('new', struct('$md:sees', 'Alex', 'Monday', 'exhibit'))`, `Old` = `old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard'))`, `L` = ?Z41, `_#0` = ?A42, `Arity150` = ?B42, `I` = ?C42, `_#1` = ?D42, `Arity151` = ?E42, `Ms` = \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]

- `univ(struct('new', struct('$md:sees', 'Alex', 'Monday', 'exhibit')), ['new', struct('$md:sees', 'Alex', 'Monday', 'exhibit')])`
- `univ(old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), ['old', never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `findall(Z41, or(and(functor(struct('new', struct('$md:sees', 'Alex', 'Monday', 'exhibit')), A42, B42), struct('amounts:upto', B42, C42), arg(C42, struct('new', struct('$md:sees', 'Alex', 'Monday', 'exhibit')), Z41)), and(functor(old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), D42, E42), struct('amounts:upto', E42, C42), arg(C42, old(never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), Z41))), [struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- cases:shown(\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:shown(\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

Clause 64:

`Ls` = \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], `Case` = \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\], `Old` = `old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard'))`, `K` = ?F42, `_#0` = ?G42, `Arity136` = ?H42, `I` = ?I42, `L` = ?J42, `M` = ?K42, `_#1` = ?L42, `C` = ?M42, `D` = ?N42, `_#2` = ?O42, `Arity137` = ?P42, `J` = ?Q42, `_#3` = ?R42, `Arity139` = ?S42, `I138` = ?T42, `Item138` = ?U42, `_#4` = ?V42, `Arity140` = ?W42, `H` = ?X42, `N` = ?Y42, `P` = ?Z42, `_#5` = ?A43, `_#6` = ?B43, `Arity142` = ?C43, `I141` = ?D43, `Item141` = ?E43, `Ks0` = "\[\]", `All143` = all, `Item146` = ?F43, `_#7` = ?G43, `Arity148` = ?H43, `I144` = ?I43, `H145` = ?J43, `Before147` = ?K43, `Ks` = "\[\]"

- `univ(old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), ['old', struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `findall_sorted(F42, and(functor(old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), G42, H42), struct('amounts:upto', H42, I42), arg(I42, old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), J42), once(or(unify(J42, never(K42)), and(not_unify(J42, never(L42)), unify(K42, never(J42))))), struct('cases:clause', K42, M42), univ(N42, ['c', ...M42]), functor(N42, O42, P42), struct('amounts:upto', P42, Q42), arg(Q42, N42, F42), findall(1, and(functor(old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), R42, S42), struct('amounts:upto', S42, T42), arg(T42, old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), U42), identical(U42, F42)), []), findall(1, and(functor(N42, V42, W42), struct('amounts:upto', W42, X42), arg(X42, N42, Y42), not_identical(Y42, F42), once(or(unify(Y42, never(Z42)), and(not_unify(Y42, never(A43)), unify(Z42, never(Y42))))), findall(1, and(functor(old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), B43, C43), struct('amounts:upto', C43, D43), arg(D43, old(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')), E43), identical(E43, Z42)), []), not(struct('cases:settled', Z42))), [])), [])`
- `univ('all', ['all'])`
- `findall(F43, and(functor('all', G43, H43), struct('amounts:upto', H43, I43), arg(I43, 'all', F43), once(or(eq(I43, 1), and(is(J43, sub(I43, 1)), arg(J43, 'all', K43), not_identical(F43, K43))))), [])`
- cases:completed("\[\]", \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### check 1 holds(Alex)

Clause 18, line 51:

?who = Alex

- pass(Alex, Monday)
- certain sees(Alex, Monday, exhibit)

### check 2 holds(Alex)

Clause 22, line 57:

?who = Alex

- pass(Alex, Tuesday)
- not certain sees(Alex, Tuesday, exhibit)

## Derived facts

### question 1(?L43)

- question 1(Monday)

### cases:possible(?L43)

- cases:possible(visits(Alex, Monday, courtyard))
- cases:possible(visits(Alex, Monday, gallery))
- cases:possible(visits(Alex, Tuesday, courtyard))
- cases:possible(visits(Alex, Tuesday, gallery))
- cases:possible(enters(Alex, Monday, east hall))
- cases:possible(enters(Alex, Monday, west hall))
- cases:possible(enters(Alex, Tuesday, east hall))
- cases:possible(enters(Alex, Tuesday, west hall))
- cases:possible(enters(Alex, Monday, atrium))
- cases:possible(enters(Alex, Tuesday, atrium))
- cases:possible(sees(Alex, Monday, exhibit))
- cases:possible(sees(Alex, Tuesday, exhibit))

### cases:clause(?L43, ?M43)

- cases:clause(visits(Alex, Monday, courtyard), \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\])
- cases:clause(visits(Alex, Monday, gallery), \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\])
- cases:clause(visits(Alex, Tuesday, courtyard), \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\])
- cases:clause(visits(Alex, Tuesday, gallery), \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\])
- cases:clause(enters(Alex, Monday, east hall), \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\])
- cases:clause(enters(Alex, Monday, west hall), \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\])
- cases:clause(never visits(Alex, Monday, courtyard), \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\])
- cases:clause(enters(Alex, Tuesday, east hall), \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\])
- cases:clause(enters(Alex, Tuesday, west hall), \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\])
- cases:clause(never visits(Alex, Tuesday, courtyard), \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\])
- cases:clause(enters(Alex, Monday, west hall), \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\])
- cases:clause(enters(Alex, Monday, atrium), \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\])
- cases:clause(never visits(Alex, Monday, gallery), \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\])
- cases:clause(enters(Alex, Tuesday, west hall), \[enters(Alex, Tuesday, west hall), enters(Alex, Tuesday, atrium), never visits(Alex, Tuesday, gallery)\])
- cases:clause(enters(Alex, Tuesday, atrium), \[enters(Alex, Tuesday, west hall), enters(Alex, Tuesday, atrium), never visits(Alex, Tuesday, gallery)\])
- cases:clause(never visits(Alex, Tuesday, gallery), \[enters(Alex, Tuesday, west hall), enters(Alex, Tuesday, atrium), never visits(Alex, Tuesday, gallery)\])
- cases:clause(sees(Alex, Monday, exhibit), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\])
- cases:clause(never enters(Alex, Monday, east hall), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\])
- cases:clause(sees(Alex, Monday, exhibit), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\])
- cases:clause(never enters(Alex, Monday, west hall), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\])
- cases:clause(sees(Alex, Tuesday, exhibit), \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\])
- cases:clause(never enters(Alex, Tuesday, east hall), \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\])
- cases:clause(sees(Alex, Tuesday, exhibit), \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\])
- cases:clause(never enters(Alex, Tuesday, west hall), \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\])
- cases:clause(sees(Alex, Monday, exhibit), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\])
- cases:clause(never enters(Alex, Monday, atrium), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\])

### sees(?L43, ?M43, ?N43)

No answers.

### cases:denial(?L43)

No answers.

### question 2(?L43, ?M43)

- question 2(Tuesday, \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard), enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery)\])

### question 3(?L43, ?M43)

- question 3(east hall, \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])
- question 3(west hall, \[never enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])
- question 3(atrium, \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### check 1 holds(?L43)

- check 1 holds(Alex)

### check 1 fails(?L43)

No answers.

### check 2 holds(?L43)

- check 2 holds(Alex)

### check 2 fails(?L43)

No answers.

## Calls

### question 1(?A)

- question 1(Monday)

### certain sees(Alex, ?B, exhibit)

- certain sees(Alex, Monday, exhibit)

### cases:possible(sees(Alex, ?C, exhibit))

- cases:possible(sees(Alex, Monday, exhibit))
- cases:possible(sees(Alex, Tuesday, exhibit))

### cases:relevant(sees(Alex, Monday, exhibit), ?D)

- cases:relevant(sees(Alex, Monday, exhibit), \[\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

### cases:gather(\[sees(Alex, Monday, exhibit)\], \[never sees(Alex, Monday, exhibit)\], ?E)

- cases:gather(\[sees(Alex, Monday, exhibit)\], \[never sees(Alex, Monday, exhibit)\], \[\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

### amounts:upto(1, ?F)

- amounts:upto(1, 1)

### cases:helps(sees(Alex, Monday, exhibit), ?G)

- cases:helps(sees(Alex, Monday, exhibit), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\])
- cases:helps(sees(Alex, Monday, exhibit), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\])
- cases:helps(sees(Alex, Monday, exhibit), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\])

### cases:settled(sees(Alex, Monday, exhibit))

No.

### cases:clause(sees(Alex, Monday, exhibit), \[sees(Alex, Monday, exhibit)\])

No.

### cases:clause(sees(Alex, Monday, exhibit), ?H)

- cases:clause(sees(Alex, Monday, exhibit), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\])
- cases:clause(sees(Alex, Monday, exhibit), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\])
- cases:clause(sees(Alex, Monday, exhibit), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\])

### amounts:upto(2, ?I)

- amounts:upto(2, 1)
- amounts:upto(2, 2)

### cases:settled(never enters(Alex, Monday, east hall))

No.

### cases:clause(never enters(Alex, Monday, east hall), \[never enters(Alex, Monday, east hall)\])

No.

### cases:clause(enters(Alex, Monday, east hall), ?_9)

- cases:clause(enters(Alex, Monday, east hall), \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\])

### cases:settled(never enters(Alex, Monday, west hall))

No.

### cases:clause(never enters(Alex, Monday, west hall), \[never enters(Alex, Monday, west hall)\])

No.

### cases:clause(enters(Alex, Monday, west hall), ?_9)

- cases:clause(enters(Alex, Monday, west hall), \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\])
- cases:clause(enters(Alex, Monday, west hall), \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\])

### cases:settled(never enters(Alex, Monday, atrium))

No.

### cases:clause(never enters(Alex, Monday, atrium), \[never enters(Alex, Monday, atrium)\])

No.

### cases:clause(enters(Alex, Monday, atrium), ?_9)

- cases:clause(enters(Alex, Monday, atrium), \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\])

### amounts:upto(3, ?K)

- amounts:upto(3, 1)
- amounts:upto(3, 2)
- amounts:upto(3, 3)

### cases:further(\[enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit)\], \[\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\]\], ?L)

- cases:further(\[enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit)\], \[\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\]\], \[\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

### cases:gather(\[enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit)\], ?M)

- cases:gather(\[enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

### cases:helps(enters(Alex, Monday, atrium), ?N)

- cases:helps(enters(Alex, Monday, atrium), \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\])

### cases:settled(enters(Alex, Monday, atrium))

No.

### cases:clause(enters(Alex, Monday, atrium), \[enters(Alex, Monday, atrium)\])

No.

### cases:clause(enters(Alex, Monday, atrium), ?O)

- cases:clause(enters(Alex, Monday, atrium), \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\])

### cases:settled(enters(Alex, Monday, west hall))

No.

### cases:clause(enters(Alex, Monday, west hall), \[enters(Alex, Monday, west hall)\])

No.

### cases:clause(never enters(Alex, Monday, west hall), ?_15)

- cases:clause(never enters(Alex, Monday, west hall), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\])

### cases:settled(never visits(Alex, Monday, gallery))

No.

### cases:clause(never visits(Alex, Monday, gallery), \[never visits(Alex, Monday, gallery)\])

No.

### cases:clause(visits(Alex, Monday, gallery), ?_15)

- cases:clause(visits(Alex, Monday, gallery), \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\])

### cases:helps(enters(Alex, Monday, east hall), ?N)

- cases:helps(enters(Alex, Monday, east hall), \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\])

### cases:settled(enters(Alex, Monday, east hall))

No.

### cases:clause(enters(Alex, Monday, east hall), \[enters(Alex, Monday, east hall)\])

No.

### cases:clause(enters(Alex, Monday, east hall), ?Q)

- cases:clause(enters(Alex, Monday, east hall), \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\])

### cases:settled(never visits(Alex, Monday, courtyard))

No.

### cases:clause(never visits(Alex, Monday, courtyard), \[never visits(Alex, Monday, courtyard)\])

No.

### cases:clause(visits(Alex, Monday, courtyard), ?_17)

- cases:clause(visits(Alex, Monday, courtyard), \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\])

### cases:helps(enters(Alex, Monday, west hall), ?N)

- cases:helps(enters(Alex, Monday, west hall), \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\])
- cases:helps(enters(Alex, Monday, west hall), \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\])

### cases:clause(enters(Alex, Monday, west hall), ?S)

- cases:clause(enters(Alex, Monday, west hall), \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\])
- cases:clause(enters(Alex, Monday, west hall), \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\])

### cases:clause(never enters(Alex, Monday, east hall), ?_19)

- cases:clause(never enters(Alex, Monday, east hall), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\])

### cases:clause(never enters(Alex, Monday, atrium), ?_19)

- cases:clause(never enters(Alex, Monday, atrium), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\])

### amounts:upto(4, ?U)

- amounts:upto(4, 1)
- amounts:upto(4, 2)
- amounts:upto(4, 3)
- amounts:upto(4, 4)

### amounts:upto(5, ?V)

- amounts:upto(5, 1)
- amounts:upto(5, 2)
- amounts:upto(5, 3)
- amounts:upto(5, 4)
- amounts:upto(5, 5)

### amounts:upto(6, ?W)

- amounts:upto(6, 1)
- amounts:upto(6, 2)
- amounts:upto(6, 3)
- amounts:upto(6, 4)
- amounts:upto(6, 5)
- amounts:upto(6, 6)

### cases:further(\[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], ?X)

- cases:further(\[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

### cases:gather(\[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], ?Y)

- cases:gather(\[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

### cases:helps(never enters(Alex, Monday, atrium), ?Z)

No answers.

### cases:clause(never enters(Alex, Monday, atrium), ?A1)

- cases:clause(never enters(Alex, Monday, atrium), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\])

### cases:clause(never sees(Alex, Monday, exhibit), ?_27)

No answers.

### cases:helps(never enters(Alex, Monday, east hall), ?Z)

No answers.

### cases:clause(never enters(Alex, Monday, east hall), ?C1)

- cases:clause(never enters(Alex, Monday, east hall), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\])

### cases:helps(never enters(Alex, Monday, west hall), ?Z)

No answers.

### cases:clause(never enters(Alex, Monday, west hall), ?D1)

- cases:clause(never enters(Alex, Monday, west hall), \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\])

### cases:helps(visits(Alex, Monday, courtyard), ?Z)

- cases:helps(visits(Alex, Monday, courtyard), \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\])

### cases:settled(visits(Alex, Monday, courtyard))

No.

### cases:clause(visits(Alex, Monday, courtyard), \[visits(Alex, Monday, courtyard)\])

No.

### cases:clause(visits(Alex, Monday, courtyard), ?E1)

- cases:clause(visits(Alex, Monday, courtyard), \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\])

### cases:settled(visits(Alex, Monday, gallery))

No.

### cases:clause(visits(Alex, Monday, gallery), \[visits(Alex, Monday, gallery)\])

No.

### cases:clause(never visits(Alex, Monday, gallery), ?_31)

- cases:clause(never visits(Alex, Monday, gallery), \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\])

### cases:helps(visits(Alex, Monday, gallery), ?Z)

- cases:helps(visits(Alex, Monday, gallery), \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\])

### cases:clause(visits(Alex, Monday, gallery), ?G1)

- cases:clause(visits(Alex, Monday, gallery), \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\])

### cases:clause(never visits(Alex, Monday, courtyard), ?_33)

- cases:clause(never visits(Alex, Monday, courtyard), \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\])

### amounts:upto(10, ?I1)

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

### amounts:upto(9, ?J1)

- amounts:upto(9, 1)
- amounts:upto(9, 2)
- amounts:upto(9, 3)
- amounts:upto(9, 4)
- amounts:upto(9, 5)
- amounts:upto(9, 6)
- amounts:upto(9, 7)
- amounts:upto(9, 8)
- amounts:upto(9, 9)

### amounts:upto(8, ?K1)

- amounts:upto(8, 1)
- amounts:upto(8, 2)
- amounts:upto(8, 3)
- amounts:upto(8, 4)
- amounts:upto(8, 5)
- amounts:upto(8, 6)
- amounts:upto(8, 7)
- amounts:upto(8, 8)

### amounts:upto(7, ?L1)

- amounts:upto(7, 1)
- amounts:upto(7, 2)
- amounts:upto(7, 3)
- amounts:upto(7, 4)
- amounts:upto(7, 5)
- amounts:upto(7, 6)
- amounts:upto(7, 7)

### cases:further(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], ?M1)

- cases:further(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

### cases:gather(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], ?N1)

- cases:gather(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], "\[\]")

### cases:helps(never visits(Alex, Monday, courtyard), ?O1)

- cases:helps(never visits(Alex, Monday, courtyard), \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\])

### cases:clause(never visits(Alex, Monday, courtyard), ?P1)

- cases:clause(never visits(Alex, Monday, courtyard), \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\])

### cases:helps(never visits(Alex, Monday, gallery), ?O1)

- cases:helps(never visits(Alex, Monday, gallery), \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\])

### cases:clause(never visits(Alex, Monday, gallery), ?Q1)

- cases:clause(never visits(Alex, Monday, gallery), \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\])

### amounts:upto(0, ?R1)

No answers.

### cases:further("\[\]", \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], "\[\]", ?S1)

- cases:further("\[\]", \[never sees(Alex, Monday, exhibit), sees(Alex, Monday, exhibit), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], "\[\]", "\[\]")

### cases:solve(\[\[never sees(Alex, Monday, exhibit)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit'))), c(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), c(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), c(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, none)

Yes.

### cases:step(\[never sees(Alex, Monday, exhibit)\], `set(c(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit'))), c(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), c(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), c(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, none)

Yes.

### cases:clash(\[never sees(Alex, Monday, exhibit)\])

No.

### cases:branch(\[never sees(Alex, Monday, exhibit)\], `set(c(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit'))), c(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), c(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), c(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, none)

Yes.

### cases:search(`set(c(never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), c(never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), c(never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, ?T1)

- cases:search(`set(c(never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), c(never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), c(never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, none)

### cases:step(\[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall)\], `set(c(never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), c(never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), c(never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, ?U1)

- cases:step(\[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall)\], `set(c(never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), c(never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), c(never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, none)

### cases:clash(\[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall)\])

No.

### cases:branch(\[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall)\], `set(c(never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), c(never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), c(never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, ?V1)

- cases:branch(\[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall)\], `set(c(never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), c(never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), c(never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, none)

### cases:search(`set(c(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, ?W1)

- cases:search(`set(c(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, none)

### cases:step(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], `set(c(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, ?X1)

- cases:step(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], `set(c(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, none)

### cases:clash(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\])

No.

### cases:branch(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], `set(c(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, ?Y1)

- cases:branch(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], `set(c(never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, none)

### cases:search(`set('c')`, ?Z1)

- cases:search(`set('c')`, none)

### cases:step("\[\]", `set('c')`, ?A2)

- cases:step("\[\]", `set('c')`, none)

### cases:record(none, \[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], ?B2)

- cases:record(none, \[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], none)

### cases:record(none, \[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall)\], ?C2)

- cases:record(none, \[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall)\], none)

### cases:record(none, \[never sees(Alex, Monday, exhibit)\], none)

Yes.

### cases:relevant(sees(Alex, Tuesday, exhibit), ?D)

- cases:relevant(sees(Alex, Tuesday, exhibit), \[\[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\], \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\])

### cases:gather(\[sees(Alex, Tuesday, exhibit)\], \[never sees(Alex, Tuesday, exhibit)\], ?D2)

- cases:gather(\[sees(Alex, Tuesday, exhibit)\], \[never sees(Alex, Tuesday, exhibit)\], \[\[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\], \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\])

### cases:helps(sees(Alex, Tuesday, exhibit), ?E2)

- cases:helps(sees(Alex, Tuesday, exhibit), \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\])
- cases:helps(sees(Alex, Tuesday, exhibit), \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\])

### cases:settled(sees(Alex, Tuesday, exhibit))

No.

### cases:clause(sees(Alex, Tuesday, exhibit), \[sees(Alex, Tuesday, exhibit)\])

No.

### cases:clause(sees(Alex, Tuesday, exhibit), ?F2)

- cases:clause(sees(Alex, Tuesday, exhibit), \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\])
- cases:clause(sees(Alex, Tuesday, exhibit), \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\])

### cases:settled(never enters(Alex, Tuesday, east hall))

No.

### cases:clause(never enters(Alex, Tuesday, east hall), \[never enters(Alex, Tuesday, east hall)\])

No.

### cases:clause(enters(Alex, Tuesday, east hall), ?_58)

- cases:clause(enters(Alex, Tuesday, east hall), \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\])

### cases:settled(never enters(Alex, Tuesday, west hall))

No.

### cases:clause(never enters(Alex, Tuesday, west hall), \[never enters(Alex, Tuesday, west hall)\])

No.

### cases:clause(enters(Alex, Tuesday, west hall), ?_58)

- cases:clause(enters(Alex, Tuesday, west hall), \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\])
- cases:clause(enters(Alex, Tuesday, west hall), \[enters(Alex, Tuesday, west hall), enters(Alex, Tuesday, atrium), never visits(Alex, Tuesday, gallery)\])

### cases:further(\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit)\], \[\[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\]\], ?H2)

- cases:further(\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit)\], \[\[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\]\], \[\[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\], \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\])

### cases:gather(\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit)\], ?I2)

- cases:gather(\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit)\], \[\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\])

### cases:helps(enters(Alex, Tuesday, east hall), ?J2)

- cases:helps(enters(Alex, Tuesday, east hall), \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\])

### cases:settled(enters(Alex, Tuesday, east hall))

No.

### cases:clause(enters(Alex, Tuesday, east hall), \[enters(Alex, Tuesday, east hall)\])

No.

### cases:clause(enters(Alex, Tuesday, east hall), ?K2)

- cases:clause(enters(Alex, Tuesday, east hall), \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\])

### cases:settled(enters(Alex, Tuesday, west hall))

No.

### cases:clause(enters(Alex, Tuesday, west hall), \[enters(Alex, Tuesday, west hall)\])

No.

### cases:clause(never enters(Alex, Tuesday, west hall), ?_63)

- cases:clause(never enters(Alex, Tuesday, west hall), \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\])

### cases:settled(never visits(Alex, Tuesday, courtyard))

No.

### cases:clause(never visits(Alex, Tuesday, courtyard), \[never visits(Alex, Tuesday, courtyard)\])

No.

### cases:clause(visits(Alex, Tuesday, courtyard), ?_63)

- cases:clause(visits(Alex, Tuesday, courtyard), \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\])

### cases:helps(enters(Alex, Tuesday, west hall), ?J2)

- cases:helps(enters(Alex, Tuesday, west hall), \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\])

### cases:clause(enters(Alex, Tuesday, west hall), ?M2)

- cases:clause(enters(Alex, Tuesday, west hall), \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\])
- cases:clause(enters(Alex, Tuesday, west hall), \[enters(Alex, Tuesday, west hall), enters(Alex, Tuesday, atrium), never visits(Alex, Tuesday, gallery)\])

### cases:clause(never enters(Alex, Tuesday, east hall), ?_65)

- cases:clause(never enters(Alex, Tuesday, east hall), \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\])

### cases:settled(enters(Alex, Tuesday, atrium))

No.

### cases:clause(enters(Alex, Tuesday, atrium), \[enters(Alex, Tuesday, atrium)\])

No.

### cases:clause(never enters(Alex, Tuesday, atrium), ?_65)

No answers.

### cases:settled(never visits(Alex, Tuesday, gallery))

No.

### cases:clause(never visits(Alex, Tuesday, gallery), \[never visits(Alex, Tuesday, gallery)\])

No.

### cases:clause(visits(Alex, Tuesday, gallery), ?_65)

- cases:clause(visits(Alex, Tuesday, gallery), \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\])

### cases:further(\[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\], \[\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\]\], ?O2)

- cases:further(\[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\], \[\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\]\], \[\[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\])

### cases:gather(\[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\], ?P2)

- cases:gather(\[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall)\], \[\[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\])

### cases:helps(never enters(Alex, Tuesday, east hall), ?Q2)

No answers.

### cases:clause(never enters(Alex, Tuesday, east hall), ?R2)

- cases:clause(never enters(Alex, Tuesday, east hall), \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\])

### cases:clause(never sees(Alex, Tuesday, exhibit), ?_70)

No answers.

### cases:helps(never enters(Alex, Tuesday, west hall), ?Q2)

No answers.

### cases:clause(never enters(Alex, Tuesday, west hall), ?T2)

- cases:clause(never enters(Alex, Tuesday, west hall), \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\])

### cases:helps(visits(Alex, Tuesday, courtyard), ?Q2)

- cases:helps(visits(Alex, Tuesday, courtyard), \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\])

### cases:settled(visits(Alex, Tuesday, courtyard))

No.

### cases:clause(visits(Alex, Tuesday, courtyard), \[visits(Alex, Tuesday, courtyard)\])

No.

### cases:clause(visits(Alex, Tuesday, courtyard), ?U2)

- cases:clause(visits(Alex, Tuesday, courtyard), \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\])

### cases:settled(visits(Alex, Tuesday, gallery))

No.

### cases:clause(visits(Alex, Tuesday, gallery), \[visits(Alex, Tuesday, gallery)\])

No.

### cases:clause(never visits(Alex, Tuesday, gallery), ?_73)

- cases:clause(never visits(Alex, Tuesday, gallery), \[enters(Alex, Tuesday, west hall), enters(Alex, Tuesday, atrium), never visits(Alex, Tuesday, gallery)\])

### cases:further(\[never visits(Alex, Tuesday, courtyard), never visits(Alex, Tuesday, gallery)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], \[\[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\], ?W2)

- cases:further(\[never visits(Alex, Tuesday, courtyard), never visits(Alex, Tuesday, gallery)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], \[\[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\], \[\[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\])

### cases:gather(\[never visits(Alex, Tuesday, courtyard), never visits(Alex, Tuesday, gallery)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], ?X2)

- cases:gather(\[never visits(Alex, Tuesday, courtyard), never visits(Alex, Tuesday, gallery)\], \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard)\], "\[\]")

### cases:helps(never visits(Alex, Tuesday, courtyard), ?Y2)

- cases:helps(never visits(Alex, Tuesday, courtyard), \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\])

### cases:clause(never visits(Alex, Tuesday, courtyard), ?Z2)

- cases:clause(never visits(Alex, Tuesday, courtyard), \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\])

### cases:helps(never visits(Alex, Tuesday, gallery), ?Y2)

No answers.

### cases:clause(never visits(Alex, Tuesday, gallery), ?A3)

- cases:clause(never visits(Alex, Tuesday, gallery), \[enters(Alex, Tuesday, west hall), enters(Alex, Tuesday, atrium), never visits(Alex, Tuesday, gallery)\])

### cases:further("\[\]", \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard), never visits(Alex, Tuesday, courtyard), never visits(Alex, Tuesday, gallery)\], "\[\]", ?B3)

- cases:further("\[\]", \[never sees(Alex, Tuesday, exhibit), sees(Alex, Tuesday, exhibit), enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), visits(Alex, Tuesday, courtyard), never visits(Alex, Tuesday, courtyard), never visits(Alex, Tuesday, gallery)\], "\[\]", "\[\]")

### cases:solve(\[\[never sees(Alex, Tuesday, exhibit)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\], \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'))), c(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))), c(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, none)

No.

### cases:step(\[never sees(Alex, Tuesday, exhibit)\], `set(c(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'))), c(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))), c(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, none)

No.

### cases:clash(\[never sees(Alex, Tuesday, exhibit)\])

No.

### cases:branch(\[never sees(Alex, Tuesday, exhibit)\], `set(c(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'))), c(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))), c(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, none)

No.

### cases:search(`set(c(never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))), c(never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, ?C3)

- cases:search(`set(c(never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))), c(never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, cases:open(\[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]))

### cases:step(\[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall)\], `set(c(never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))), c(never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, ?D3)

- cases:step(\[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall)\], `set(c(never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))), c(never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, cases:open(\[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]))

### cases:clash(\[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall)\])

No.

### cases:branch(\[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall)\], `set(c(never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))), c(never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, ?E3)

- cases:branch(\[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall)\], `set(c(never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))), c(never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, cases:open(\[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]))

### cases:search(`set(c(never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, ?F3)

- cases:search(`set(c(never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, cases:open(\[never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]))

### cases:step(\[never visits(Alex, Tuesday, courtyard)\], `set(c(never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, ?G3)

- cases:step(\[never visits(Alex, Tuesday, courtyard)\], `set(c(never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, cases:open(\[never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]))

### cases:clash(\[never visits(Alex, Tuesday, courtyard)\])

No.

### cases:branch(\[never visits(Alex, Tuesday, courtyard)\], `set(c(never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, ?H3)

- cases:branch(\[never visits(Alex, Tuesday, courtyard)\], `set(c(never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, cases:open(\[never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]))

### cases:search(`set(c(struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, ?I3)

- cases:search(`set(c(struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, cases:open(\[visits(Alex, Tuesday, gallery)\]))

### cases:step(\[visits(Alex, Tuesday, gallery)\], `set(c(struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, ?J3)

- cases:step(\[visits(Alex, Tuesday, gallery)\], `set(c(struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, cases:open(\[visits(Alex, Tuesday, gallery)\]))

### cases:clash(\[visits(Alex, Tuesday, gallery)\])

No.

### cases:branch(\[visits(Alex, Tuesday, gallery)\], `set(c(struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, ?K3)

- cases:branch(\[visits(Alex, Tuesday, gallery)\], `set(c(struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, cases:open(\[visits(Alex, Tuesday, gallery)\]))

### cases:search(set, ?L3)

- cases:search(set, cases:open("\[\]"))

### cases:step("\[\]", set, ?M3)

- cases:step("\[\]", set, cases:open("\[\]"))

### cases:record(cases:open("\[\]"), \[visits(Alex, Tuesday, gallery)\], ?N3)

- cases:record(cases:open("\[\]"), \[visits(Alex, Tuesday, gallery)\], cases:open(\[visits(Alex, Tuesday, gallery)\]))

### cases:record(cases:open(\[visits(Alex, Tuesday, gallery)\]), \[never visits(Alex, Tuesday, courtyard)\], ?O3)

- cases:record(cases:open(\[visits(Alex, Tuesday, gallery)\]), \[never visits(Alex, Tuesday, courtyard)\], cases:open(\[never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]))

### cases:record(cases:open(\[never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]), \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall)\], ?P3)

- cases:record(cases:open(\[never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]), \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall)\], cases:open(\[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]))

### cases:record(cases:open(\[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]), \[never sees(Alex, Tuesday, exhibit)\], none)

No.

### cases:possible(visits(?Q3, ?R3, courtyard))

- cases:possible(visits(Alex, Monday, courtyard))
- cases:possible(visits(Alex, Tuesday, courtyard))

### cases:possible(visits(?S3, ?T3, gallery))

- cases:possible(visits(Alex, Monday, gallery))
- cases:possible(visits(Alex, Tuesday, gallery))

### cases:possible(enters(?U3, ?V3, ?W3))

- cases:possible(enters(Alex, Monday, east hall))
- cases:possible(enters(Alex, Monday, west hall))
- cases:possible(enters(Alex, Tuesday, east hall))
- cases:possible(enters(Alex, Tuesday, west hall))
- cases:possible(enters(Alex, Monday, atrium))
- cases:possible(enters(Alex, Tuesday, atrium))

### sees(?X3, ?Y3, ?Z3)

No answers.

### question 2(?A4, ?B4)

- question 2(Tuesday, \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard), enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery)\])

### `open_case(struct('$md:sees', 'Alex', C4, 'exhibit'), D4)`

- `open_case(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), [never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall')), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall')), never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit')), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard')), struct('$md:enters', 'Alex', 'Tuesday', 'atrium'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')])`

### cases:solve(\[\[never sees(Alex, Monday, exhibit)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall)\], \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], cases:open(?E4))

No answers.

### cases:search(`set(c(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit'))), c(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), c(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), c(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, cases:open(?F4))

No answers.

### cases:step(\[never sees(Alex, Monday, exhibit)\], `set(c(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit'))), c(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), c(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), c(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, cases:open(?G4))

No answers.

### cases:branch(\[never sees(Alex, Monday, exhibit)\], `set(c(never(struct('$md:sees', 'Alex', 'Monday', 'exhibit'))), c(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), c(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), c(struct('$md:sees', 'Alex', 'Monday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, cases:open(?H4))

No answers.

### cases:record(none, \[never sees(Alex, Monday, exhibit)\], cases:open(?I4))

No answers.

### cases:solve(\[\[never sees(Alex, Tuesday, exhibit)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\], \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\], cases:open(?E4))

- cases:solve(\[\[never sees(Alex, Tuesday, exhibit)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall)\], \[sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, west hall)\], \[enters(Alex, Tuesday, east hall), enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard)\], \[visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]\], cases:open(\[never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]))

### cases:search(`set(c(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'))), c(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))), c(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, cases:open(?J4))

- cases:search(`set(c(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'))), c(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))), c(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, cases:open(\[never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]))

### cases:step(\[never sees(Alex, Tuesday, exhibit)\], `set(c(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'))), c(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))), c(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, cases:open(?K4))

- cases:step(\[never sees(Alex, Tuesday, exhibit)\], `set(c(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'))), c(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))), c(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, cases:open(\[never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]))

### cases:branch(\[never sees(Alex, Tuesday, exhibit)\], `set(c(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'))), c(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))), c(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, cases:open(?L4))

- cases:branch(\[never sees(Alex, Tuesday, exhibit)\], `set(c(never(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'))), c(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'))), c(struct('$md:sees', 'Alex', 'Tuesday', 'exhibit'), never(struct('$md:enters', 'Alex', 'Tuesday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Tuesday', 'east hall'), struct('$md:enters', 'Alex', 'Tuesday', 'west hall'), never(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Tuesday', 'courtyard'), struct('$md:visits', 'Alex', 'Tuesday', 'gallery')))`, cases:open(\[never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]))

### cases:record(cases:open(\[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]), \[never sees(Alex, Tuesday, exhibit)\], cases:open(?M4))

- cases:record(cases:open(\[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]), \[never sees(Alex, Tuesday, exhibit)\], cases:open(\[never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\]))

### cases:shown(\[never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\], ?N4)

- cases:shown(\[never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\], \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard), enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery)\])

### cases:settled(never enters(Alex, Tuesday, atrium))

No.

### cases:clause(never enters(Alex, Tuesday, atrium), \[never enters(Alex, Tuesday, atrium)\])

No.

### cases:completed(\[enters(Alex, Tuesday, atrium)\], \[never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\], ?O4)

- cases:completed(\[enters(Alex, Tuesday, atrium)\], \[never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\], \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard), enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery)\])

### cases:shown(\[enters(Alex, Tuesday, atrium), never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\], ?P4)

- cases:shown(\[enters(Alex, Tuesday, atrium), never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\], \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard), enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery)\])

### cases:clause(never enters(Alex, Tuesday, atrium), ?Q4)

No answers.

### cases:completed("\[\]", \[enters(Alex, Tuesday, atrium), never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\], ?R4)

- cases:completed("\[\]", \[enters(Alex, Tuesday, atrium), never sees(Alex, Tuesday, exhibit), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never visits(Alex, Tuesday, courtyard), visits(Alex, Tuesday, gallery)\], \[never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard), enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery)\])

### question 3(?S4, ?T4)

- question 3(east hall, \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])
- question 3(west hall, \[never enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])
- question 3(atrium, \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### `open_case(struct('$md:enters', 'Alex', 'Monday', U4), V4)`

- `open_case(struct('$md:enters', 'Alex', 'Monday', 'east hall'), [never(struct('$md:enters', 'Alex', 'Monday', 'east hall')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `open_case(struct('$md:enters', 'Alex', 'Monday', 'west hall'), [never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`
- `open_case(struct('$md:enters', 'Alex', 'Monday', 'atrium'), [never(struct('$md:enters', 'Alex', 'Monday', 'atrium')), struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`

### cases:possible(enters(Alex, Monday, ?W4))

- cases:possible(enters(Alex, Monday, east hall))
- cases:possible(enters(Alex, Monday, west hall))
- cases:possible(enters(Alex, Monday, atrium))

### cases:relevant(enters(Alex, Monday, east hall), ?X4)

- cases:relevant(enters(Alex, Monday, east hall), \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\])

### cases:gather(\[enters(Alex, Monday, east hall)\], \[never enters(Alex, Monday, east hall)\], ?Y4)

- cases:gather(\[enters(Alex, Monday, east hall)\], \[never enters(Alex, Monday, east hall)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\])

### cases:further(\[never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], ?Z4)

- cases:further(\[never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\])

### cases:gather(\[never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall)\], ?A5)

- cases:gather(\[never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\])

### cases:further(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], ?B5)

- cases:further(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\])

### cases:gather(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], ?C5)

- cases:gather(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\])

### cases:further(\[never enters(Alex, Monday, atrium), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], ?D5)

- cases:further(\[never enters(Alex, Monday, atrium), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\])

### cases:gather(\[never enters(Alex, Monday, atrium), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], ?E5)

- cases:gather(\[never enters(Alex, Monday, atrium), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], "\[\]")

### cases:further("\[\]", \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery), never enters(Alex, Monday, atrium), visits(Alex, Monday, gallery)\], "\[\]", ?F5)

- cases:further("\[\]", \[never enters(Alex, Monday, east hall), enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery), never enters(Alex, Monday, atrium), visits(Alex, Monday, gallery)\], "\[\]", "\[\]")

### cases:solve(\[\[never enters(Alex, Monday, east hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], cases:open(?G5))

- cases:solve(\[\[never enters(Alex, Monday, east hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], cases:open(\[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]))

### cases:search(`set(c(never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))))`, cases:open(?H5))

- cases:search(`set(c(never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))))`, cases:open(\[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]))

### cases:step(\[never enters(Alex, Monday, east hall)\], `set(c(never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))))`, cases:open(?I5))

- cases:step(\[never enters(Alex, Monday, east hall)\], `set(c(never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))))`, cases:open(\[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]))

### cases:clash(\[never enters(Alex, Monday, east hall)\])

No.

### cases:branch(\[never enters(Alex, Monday, east hall)\], `set(c(never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))))`, cases:open(?J5))

- cases:branch(\[never enters(Alex, Monday, east hall)\], `set(c(never(struct('$md:enters', 'Alex', 'Monday', 'east hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))))`, cases:open(\[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]))

### cases:search(`set(c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))))`, ?K5)

- cases:search(`set(c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))))`, cases:open(\[enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]))

### cases:step("\[\]", `set(c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))))`, ?L5)

- cases:step("\[\]", `set(c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))))`, cases:open(\[enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]))

### cases:branch(\[enters(Alex, Monday, west hall)\], `set(c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))))`, ?M5)

- cases:branch(\[enters(Alex, Monday, west hall)\], `set(c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))))`, cases:open(\[enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]))

### cases:search(`set(c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, ?N5)

- cases:search(`set(c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, cases:open(\[visits(Alex, Monday, courtyard)\]))

### cases:step("\[\]", `set(c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, ?O5)

- cases:step("\[\]", `set(c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, cases:open(\[visits(Alex, Monday, courtyard)\]))

### cases:branch(\[visits(Alex, Monday, courtyard)\], `set(c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, ?P5)

- cases:branch(\[visits(Alex, Monday, courtyard)\], `set(c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, cases:open(\[visits(Alex, Monday, courtyard)\]))

### cases:record(cases:open("\[\]"), \[visits(Alex, Monday, courtyard)\], ?Q5)

- cases:record(cases:open("\[\]"), \[visits(Alex, Monday, courtyard)\], cases:open(\[visits(Alex, Monday, courtyard)\]))

### cases:otherwise(cases:open(\[visits(Alex, Monday, courtyard)\]), visits(Alex, Monday, courtyard), `set(c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, ?R5)

- cases:otherwise(cases:open(\[visits(Alex, Monday, courtyard)\]), visits(Alex, Monday, courtyard), `set(c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, cases:open(\[visits(Alex, Monday, courtyard)\]))

### cases:record(cases:open(\[visits(Alex, Monday, courtyard)\]), \[enters(Alex, Monday, west hall)\], ?S5)

- cases:record(cases:open(\[visits(Alex, Monday, courtyard)\]), \[enters(Alex, Monday, west hall)\], cases:open(\[enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]))

### cases:otherwise(cases:open(\[enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]), enters(Alex, Monday, west hall), `set(c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))))`, ?T5)

- cases:otherwise(cases:open(\[enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]), enters(Alex, Monday, west hall), `set(c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))))`, cases:open(\[enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]))

### cases:record(cases:open(\[enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]), \[never enters(Alex, Monday, east hall)\], cases:open(?U5))

- cases:record(cases:open(\[enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]), \[never enters(Alex, Monday, east hall)\], cases:open(\[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]))

### cases:shown(\[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], ?V5)

- cases:shown(\[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:settled(never sees(Alex, Monday, exhibit))

No.

### cases:clause(never sees(Alex, Monday, exhibit), \[never sees(Alex, Monday, exhibit)\])

No.

### cases:completed(\[sees(Alex, Monday, exhibit)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], ?W5)

- cases:completed(\[sees(Alex, Monday, exhibit)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:shown(\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], ?X5)

- cases:shown(\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:clause(never sees(Alex, Monday, exhibit), ?Y5)

No answers.

### cases:completed("\[\]", \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], ?Z5)

- cases:completed("\[\]", \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:relevant(enters(Alex, Monday, west hall), ?X4)

- cases:relevant(enters(Alex, Monday, west hall), \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

### cases:gather(\[enters(Alex, Monday, west hall)\], \[never enters(Alex, Monday, west hall)\], ?A6)

- cases:gather(\[enters(Alex, Monday, west hall)\], \[never enters(Alex, Monday, west hall)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

### cases:further(\[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], ?B6)

- cases:further(\[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

### cases:gather(\[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall)\], ?C6)

- cases:gather(\[never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

### cases:further(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], ?D6)

- cases:further(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\])

### cases:gather(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], ?E6)

- cases:gather(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], "\[\]")

### cases:further("\[\]", \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], "\[\]", ?F6)

- cases:further("\[\]", \[never enters(Alex, Monday, west hall), enters(Alex, Monday, west hall), never enters(Alex, Monday, atrium), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], "\[\]", "\[\]")

### cases:solve(\[\[never enters(Alex, Monday, west hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], cases:open(?G5))

- cases:solve(\[\[never enters(Alex, Monday, west hall)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], cases:open(\[never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]))

### cases:search(`set(c(never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, cases:open(?G6))

- cases:search(`set(c(never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, cases:open(\[never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]))

### cases:step(\[never enters(Alex, Monday, west hall)\], `set(c(never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, cases:open(?H6))

- cases:step(\[never enters(Alex, Monday, west hall)\], `set(c(never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, cases:open(\[never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]))

### cases:clash(\[never enters(Alex, Monday, west hall)\])

No.

### cases:branch(\[never enters(Alex, Monday, west hall)\], `set(c(never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, cases:open(?I6))

- cases:branch(\[never enters(Alex, Monday, west hall)\], `set(c(never(struct('$md:enters', 'Alex', 'Monday', 'west hall'))), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, cases:open(\[never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]))

### cases:search(`set(c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, ?J6)

- cases:search(`set(c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, cases:open(\[enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]))

### cases:step("\[\]", `set(c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, ?K6)

- cases:step("\[\]", `set(c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, cases:open(\[enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]))

### cases:branch(\[enters(Alex, Monday, east hall)\], `set(c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, ?L6)

- cases:branch(\[enters(Alex, Monday, east hall)\], `set(c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, cases:open(\[enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]))

### cases:search(`set(c(struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, ?M6)

- cases:search(`set(c(struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, cases:open(\[enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]))

### cases:step("\[\]", `set(c(struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, ?N6)

- cases:step("\[\]", `set(c(struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, cases:open(\[enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]))

### cases:branch(\[enters(Alex, Monday, atrium)\], `set(c(struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, ?O6)

- cases:branch(\[enters(Alex, Monday, atrium)\], `set(c(struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, cases:open(\[enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]))

### cases:record(cases:open(\[visits(Alex, Monday, courtyard)\]), \[enters(Alex, Monday, atrium)\], ?P6)

- cases:record(cases:open(\[visits(Alex, Monday, courtyard)\]), \[enters(Alex, Monday, atrium)\], cases:open(\[enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]))

### cases:otherwise(cases:open(\[enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]), enters(Alex, Monday, atrium), `set(c(struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, ?Q6)

- cases:otherwise(cases:open(\[enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]), enters(Alex, Monday, atrium), `set(c(struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, cases:open(\[enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]))

### cases:record(cases:open(\[enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]), \[enters(Alex, Monday, east hall)\], ?R6)

- cases:record(cases:open(\[enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]), \[enters(Alex, Monday, east hall)\], cases:open(\[enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]))

### cases:otherwise(cases:open(\[enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]), enters(Alex, Monday, east hall), `set(c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, ?S6)

- cases:otherwise(cases:open(\[enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]), enters(Alex, Monday, east hall), `set(c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))), c(struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')))`, cases:open(\[enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]))

### cases:record(cases:open(\[enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]), \[never enters(Alex, Monday, west hall)\], cases:open(?T6))

- cases:record(cases:open(\[enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]), \[never enters(Alex, Monday, west hall)\], cases:open(\[never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\]))

### cases:shown(\[never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\], ?V5)

- cases:shown(\[never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:completed(\[sees(Alex, Monday, exhibit)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\], ?U6)

- cases:completed(\[sees(Alex, Monday, exhibit)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:shown(\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\], ?V6)

- cases:shown(\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:completed("\[\]", \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\], ?W6)

- cases:completed("\[\]", \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, west hall), enters(Alex, Monday, east hall), enters(Alex, Monday, atrium), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:relevant(enters(Alex, Monday, atrium), ?X4)

- cases:relevant(enters(Alex, Monday, atrium), \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

### cases:gather(\[enters(Alex, Monday, atrium)\], \[never enters(Alex, Monday, atrium)\], ?X6)

- cases:gather(\[enters(Alex, Monday, atrium)\], \[never enters(Alex, Monday, atrium)\], \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

### cases:further(\[never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium)\], \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], ?Y6)

- cases:further(\[never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium)\], \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\]\], \[\[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

### cases:gather(\[never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium)\], ?Z6)

- cases:gather(\[never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

### cases:further(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], ?A7)

- cases:further(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

### cases:gather(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\], ?B7)

- cases:gather(\[never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

### cases:further(\[never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], ?C7)

- cases:further(\[never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

### cases:gather(\[never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], ?D7)

- cases:gather(\[never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery)\], "\[\]")

### cases:further("\[\]", \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard)\], "\[\]", ?E7)

- cases:further("\[\]", \[never enters(Alex, Monday, atrium), enters(Alex, Monday, atrium), never enters(Alex, Monday, west hall), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never visits(Alex, Monday, gallery), never enters(Alex, Monday, east hall), visits(Alex, Monday, courtyard)\], "\[\]", "\[\]")

### cases:solve(\[\[never enters(Alex, Monday, atrium)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], cases:open(?G5))

- cases:solve(\[\[never enters(Alex, Monday, atrium)\], \[enters(Alex, Monday, west hall), enters(Alex, Monday, atrium), never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], cases:open(\[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]))

### cases:search(`set(c(never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, cases:open(?F7))

- cases:search(`set(c(never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, cases:open(\[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]))

### cases:step(\[never enters(Alex, Monday, atrium)\], `set(c(never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, cases:open(?G7))

- cases:step(\[never enters(Alex, Monday, atrium)\], `set(c(never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, cases:open(\[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]))

### cases:clash(\[never enters(Alex, Monday, atrium)\])

No.

### cases:branch(\[never enters(Alex, Monday, atrium)\], `set(c(never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, cases:open(?H7))

- cases:branch(\[never enters(Alex, Monday, atrium)\], `set(c(never(struct('$md:enters', 'Alex', 'Monday', 'atrium'))), c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), struct('$md:enters', 'Alex', 'Monday', 'atrium'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, cases:open(\[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]))

### cases:search(`set(c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, ?I7)

- cases:search(`set(c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, cases:open(\[enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]))

### cases:step("\[\]", `set(c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, ?J7)

- cases:step("\[\]", `set(c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, cases:open(\[enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]))

### cases:branch(\[enters(Alex, Monday, west hall)\], `set(c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, ?K7)

- cases:branch(\[enters(Alex, Monday, west hall)\], `set(c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, cases:open(\[enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]))

### cases:otherwise(cases:open(\[enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]), enters(Alex, Monday, west hall), `set(c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, ?L7)

- cases:otherwise(cases:open(\[enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]), enters(Alex, Monday, west hall), `set(c(struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, cases:open(\[enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]))

### cases:record(cases:open(\[enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]), \[never enters(Alex, Monday, atrium)\], cases:open(?M7))

- cases:record(cases:open(\[enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]), \[never enters(Alex, Monday, atrium)\], cases:open(\[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\]))

### cases:shown(\[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], ?V5)

- cases:shown(\[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:completed(\[sees(Alex, Monday, exhibit)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], ?N7)

- cases:completed(\[sees(Alex, Monday, exhibit)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:shown(\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], ?O7)

- cases:shown(\[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:completed("\[\]", \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], ?P7)

- cases:completed("\[\]", \[sees(Alex, Monday, exhibit), never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never enters(Alex, Monday, atrium), enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### check 1 holds(?Q7)

- check 1 holds(Alex)

### certain sees(Alex, Monday, exhibit)

Yes.

### cases:possible(sees(Alex, Monday, exhibit))

Yes.

### check 1 fails(?R7)

No answers.

### check 1 holds(Alex)

Yes.

### check 2 holds(?S7)

- check 2 holds(Alex)

### certain sees(Alex, Tuesday, exhibit)

No.

### cases:possible(sees(Alex, Tuesday, exhibit))

Yes.

### check 2 fails(?T7)

No answers.

### check 2 holds(Alex)

Yes.

### `open_case(struct('$md:visits', 'Alex', 'Monday', 'gallery'), _202)`

- `open_case(struct('$md:visits', 'Alex', 'Monday', 'gallery'), [never(struct('$md:visits', 'Alex', 'Monday', 'gallery')), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`

### cases:possible(visits(Alex, Monday, gallery))

Yes.

### cases:relevant(visits(Alex, Monday, gallery), ?V7)

- cases:relevant(visits(Alex, Monday, gallery), \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

### cases:gather(\[visits(Alex, Monday, gallery)\], \[never visits(Alex, Monday, gallery)\], ?W7)

- cases:gather(\[visits(Alex, Monday, gallery)\], \[never visits(Alex, Monday, gallery)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

### cases:further(\[never visits(Alex, Monday, courtyard)\], \[never visits(Alex, Monday, gallery), visits(Alex, Monday, gallery)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], ?X7)

- cases:further(\[never visits(Alex, Monday, courtyard)\], \[never visits(Alex, Monday, gallery), visits(Alex, Monday, gallery)\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\]\], \[\[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

### cases:gather(\[never visits(Alex, Monday, courtyard)\], \[never visits(Alex, Monday, gallery), visits(Alex, Monday, gallery)\], ?Y7)

- cases:gather(\[never visits(Alex, Monday, courtyard)\], \[never visits(Alex, Monday, gallery), visits(Alex, Monday, gallery)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

### cases:further(\[never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never visits(Alex, Monday, gallery), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], ?Z7)

- cases:further(\[never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never visits(Alex, Monday, gallery), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard)\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], \[\[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\])

### cases:gather(\[never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never visits(Alex, Monday, gallery), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard)\], ?A8)

- cases:gather(\[never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], \[never visits(Alex, Monday, gallery), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard)\], "\[\]")

### cases:further("\[\]", \[never visits(Alex, Monday, gallery), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], "\[\]", ?B8)

- cases:further("\[\]", \[never visits(Alex, Monday, gallery), visits(Alex, Monday, gallery), never visits(Alex, Monday, courtyard), never enters(Alex, Monday, east hall), never enters(Alex, Monday, west hall), visits(Alex, Monday, courtyard)\], "\[\]", "\[\]")

### cases:solve(\[\[never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], cases:open(?C8))

- cases:solve(\[\[never visits(Alex, Monday, gallery)\], \[visits(Alex, Monday, courtyard), visits(Alex, Monday, gallery)\], \[enters(Alex, Monday, east hall), enters(Alex, Monday, west hall), never visits(Alex, Monday, courtyard)\]\], cases:open(\[never visits(Alex, Monday, gallery), visits(Alex, Monday, courtyard), enters(Alex, Monday, east hall)\]))

### cases:search(`set(c(never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, cases:open(?D8))

- cases:search(`set(c(never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, cases:open(\[never visits(Alex, Monday, gallery), visits(Alex, Monday, courtyard), enters(Alex, Monday, east hall)\]))

### cases:step(\[never visits(Alex, Monday, gallery)\], `set(c(never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, cases:open(?E8))

- cases:step(\[never visits(Alex, Monday, gallery)\], `set(c(never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, cases:open(\[never visits(Alex, Monday, gallery), visits(Alex, Monday, courtyard), enters(Alex, Monday, east hall)\]))

### cases:clash(\[never visits(Alex, Monday, gallery)\])

No.

### cases:branch(\[never visits(Alex, Monday, gallery)\], `set(c(never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, cases:open(?F8))

- cases:branch(\[never visits(Alex, Monday, gallery)\], `set(c(never(struct('$md:visits', 'Alex', 'Monday', 'gallery'))), c(struct('$md:visits', 'Alex', 'Monday', 'courtyard'), struct('$md:visits', 'Alex', 'Monday', 'gallery')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, cases:open(\[never visits(Alex, Monday, gallery), visits(Alex, Monday, courtyard), enters(Alex, Monday, east hall)\]))

### cases:search(`set(c(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, ?G8)

- cases:search(`set(c(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, cases:open(\[visits(Alex, Monday, courtyard), enters(Alex, Monday, east hall)\]))

### cases:step(\[visits(Alex, Monday, courtyard)\], `set(c(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, ?H8)

- cases:step(\[visits(Alex, Monday, courtyard)\], `set(c(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, cases:open(\[visits(Alex, Monday, courtyard), enters(Alex, Monday, east hall)\]))

### cases:clash(\[visits(Alex, Monday, courtyard)\])

No.

### cases:branch(\[visits(Alex, Monday, courtyard)\], `set(c(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, ?I8)

- cases:branch(\[visits(Alex, Monday, courtyard)\], `set(c(struct('$md:visits', 'Alex', 'Monday', 'courtyard')), c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall'), never(struct('$md:visits', 'Alex', 'Monday', 'courtyard'))))`, cases:open(\[visits(Alex, Monday, courtyard), enters(Alex, Monday, east hall)\]))

### cases:search(`set(c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')))`, ?J8)

- cases:search(`set(c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')))`, cases:open(\[enters(Alex, Monday, east hall)\]))

### cases:step("\[\]", `set(c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')))`, ?K8)

- cases:step("\[\]", `set(c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')))`, cases:open(\[enters(Alex, Monday, east hall)\]))

### cases:branch(\[enters(Alex, Monday, east hall)\], `set(c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')))`, ?L8)

- cases:branch(\[enters(Alex, Monday, east hall)\], `set(c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')))`, cases:open(\[enters(Alex, Monday, east hall)\]))

### cases:record(cases:open("\[\]"), \[enters(Alex, Monday, east hall)\], ?M8)

- cases:record(cases:open("\[\]"), \[enters(Alex, Monday, east hall)\], cases:open(\[enters(Alex, Monday, east hall)\]))

### cases:otherwise(cases:open(\[enters(Alex, Monday, east hall)\]), enters(Alex, Monday, east hall), `set(c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')))`, ?N8)

- cases:otherwise(cases:open(\[enters(Alex, Monday, east hall)\]), enters(Alex, Monday, east hall), `set(c(struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:enters', 'Alex', 'Monday', 'west hall')))`, cases:open(\[enters(Alex, Monday, east hall)\]))

### cases:record(cases:open(\[enters(Alex, Monday, east hall)\]), \[visits(Alex, Monday, courtyard)\], ?O8)

- cases:record(cases:open(\[enters(Alex, Monday, east hall)\]), \[visits(Alex, Monday, courtyard)\], cases:open(\[visits(Alex, Monday, courtyard), enters(Alex, Monday, east hall)\]))

### cases:record(cases:open(\[visits(Alex, Monday, courtyard), enters(Alex, Monday, east hall)\]), \[never visits(Alex, Monday, gallery)\], cases:open(?P8))

- cases:record(cases:open(\[visits(Alex, Monday, courtyard), enters(Alex, Monday, east hall)\]), \[never visits(Alex, Monday, gallery)\], cases:open(\[never visits(Alex, Monday, gallery), visits(Alex, Monday, courtyard), enters(Alex, Monday, east hall)\]))

### cases:shown(\[never visits(Alex, Monday, gallery), visits(Alex, Monday, courtyard), enters(Alex, Monday, east hall)\], ?Q8)

- cases:shown(\[never visits(Alex, Monday, gallery), visits(Alex, Monday, courtyard), enters(Alex, Monday, east hall)\], \[never visits(Alex, Monday, gallery), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:completed(\[sees(Alex, Monday, exhibit)\], \[never visits(Alex, Monday, gallery), visits(Alex, Monday, courtyard), enters(Alex, Monday, east hall)\], ?R8)

- cases:completed(\[sees(Alex, Monday, exhibit)\], \[never visits(Alex, Monday, gallery), visits(Alex, Monday, courtyard), enters(Alex, Monday, east hall)\], \[never visits(Alex, Monday, gallery), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:shown(\[sees(Alex, Monday, exhibit), never visits(Alex, Monday, gallery), visits(Alex, Monday, courtyard), enters(Alex, Monday, east hall)\], ?S8)

- cases:shown(\[sees(Alex, Monday, exhibit), never visits(Alex, Monday, gallery), visits(Alex, Monday, courtyard), enters(Alex, Monday, east hall)\], \[never visits(Alex, Monday, gallery), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### cases:completed("\[\]", \[sees(Alex, Monday, exhibit), never visits(Alex, Monday, gallery), visits(Alex, Monday, courtyard), enters(Alex, Monday, east hall)\], ?T8)

- cases:completed("\[\]", \[sees(Alex, Monday, exhibit), never visits(Alex, Monday, gallery), visits(Alex, Monday, courtyard), enters(Alex, Monday, east hall)\], \[never visits(Alex, Monday, gallery), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard)\])

### `open_case(struct('$md:enters', 'Alex', 'Monday', 'west hall'), _228)`

- `open_case(struct('$md:enters', 'Alex', 'Monday', 'west hall'), [never(struct('$md:enters', 'Alex', 'Monday', 'west hall')), struct('$md:enters', 'Alex', 'Monday', 'atrium'), struct('$md:enters', 'Alex', 'Monday', 'east hall'), struct('$md:sees', 'Alex', 'Monday', 'exhibit'), struct('$md:visits', 'Alex', 'Monday', 'courtyard')])`

### cases:possible(enters(Alex, Monday, west hall))

Yes.
