# Proof in Logic Markdown

## Answers

### listing(?n, ?surname, ?initial)

- listing(2, \[T, U, R, I, N, G\], A)
- listing(1, \[L, O, V, E, L, A, C, E\], A)

### letters(?n, ?script, ?number)

- letters(3, Greek, 11)

## Check results

### listing(?n, ?surname, ?initial)

- [x] listing(2, \[T, U, R, I, N, G\], A)
- [x] listing(1, \[L, O, V, E, L, A, C, E\], A)

## Steps

### question 1(2, \[T, U, R, I, N, G\], A)

Clause 20, line 57:

?n = 2, ?surname = \[T, U, R, I, N, G\], ?initial = A

- listing(2, \[T, U, R, I, N, G\], A)

### listing(2, \[T, U, R, I, N, G\], A)

Clause 18, line 45:

?n = 2, ?place = 6, ?surname = \[T, U, R, I, N, G\], ?initial = A, ?rest = \[l, a, n\], ?family = \[T, u, r, i, n, g\]

- writing(2, 6, "\[\]", \[T, U, R, I, N, G\])
- person(2, \[A, l, a, n\], \[T, u, r, i, n, g\])

### writing(2, 6, "\[\]", \[T, U, R, I, N, G\])

Clause 17, line 37:

?n = 2, ?place = 5, ?small = g, ?rest = "\[\]", ?done = \[T, U, R, I, N\], ?large = G, ?most = 40, ?next = 6, `Joined0` = \[T, U, R, I, N, G\]

- writing(2, 5, \[g\], \[T, U, R, I, N\])
- capital(g, G)
- longest(40)
- ?place must be a whole number, because it counts
- ?place must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 40
- \[T, U, R, I, N, G\] = (...\[T, U, R, I, N\], G)

### writing(2, 5, \[g\], \[T, U, R, I, N\])

Clause 17, line 37:

?n = 2, ?place = 4, ?small = n, ?rest = \[g\], ?done = \[T, U, R, I\], ?large = N, ?most = 40, ?next = 5, `Joined0` = \[T, U, R, I, N\]

- writing(2, 4, \[n, g\], \[T, U, R, I\])
- capital(n, N)
- longest(40)
- ?place must be a whole number, because it counts
- ?place must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 40
- \[T, U, R, I, N\] = (...\[T, U, R, I\], N)

### writing(2, 4, \[n, g\], \[T, U, R, I\])

Clause 17, line 37:

?n = 2, ?place = 3, ?small = i, ?rest = \[n, g\], ?done = \[T, U, R\], ?large = I, ?most = 40, ?next = 4, `Joined0` = \[T, U, R, I\]

- writing(2, 3, \[i, n, g\], \[T, U, R\])
- capital(i, I)
- longest(40)
- ?place must be a whole number, because it counts
- ?place must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 40
- \[T, U, R, I\] = (...\[T, U, R\], I)

### writing(2, 3, \[i, n, g\], \[T, U, R\])

Clause 17, line 37:

?n = 2, ?place = 2, ?small = r, ?rest = \[i, n, g\], ?done = \[T, U\], ?large = R, ?most = 40, ?next = 3, `Joined0` = \[T, U, R\]

- writing(2, 2, \[r, i, n, g\], \[T, U\])
- capital(r, R)
- longest(40)
- ?place must be a whole number, because it counts
- ?place must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 40
- \[T, U, R\] = (...\[T, U\], R)

### writing(2, 2, \[r, i, n, g\], \[T, U\])

Clause 17, line 37:

?n = 2, ?place = 1, ?small = u, ?rest = \[r, i, n, g\], ?done = \[T\], ?large = U, ?most = 40, ?next = 2, `Joined0` = \[T, U\]

- writing(2, 1, \[u, r, i, n, g\], \[T\])
- capital(u, U)
- longest(40)
- ?place must be a whole number, because it counts
- ?place must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 40
- \[T, U\] = (...\[T\], U)

### writing(2, 1, \[u, r, i, n, g\], \[T\])

Clause 16, line 33:

?n = 2, ?given = \[A, l, a, n\], ?first = T, ?rest = \[u, r, i, n, g\]

- person(2, \[A, l, a, n\], \[T, u, r, i, n, g\])

### question 1(1, \[L, O, V, E, L, A, C, E\], A)

Clause 20, line 57:

?n = 1, ?surname = \[L, O, V, E, L, A, C, E\], ?initial = A

- listing(1, \[L, O, V, E, L, A, C, E\], A)

### listing(1, \[L, O, V, E, L, A, C, E\], A)

Clause 18, line 45:

?n = 1, ?place = 8, ?surname = \[L, O, V, E, L, A, C, E\], ?initial = A, ?rest = \[d, a\], ?family = \[L, o, v, e, l, a, c, e\]

- writing(1, 8, "\[\]", \[L, O, V, E, L, A, C, E\])
- person(1, \[A, d, a\], \[L, o, v, e, l, a, c, e\])

### writing(1, 8, "\[\]", \[L, O, V, E, L, A, C, E\])

Clause 17, line 37:

?n = 1, ?place = 7, ?small = e, ?rest = "\[\]", ?done = \[L, O, V, E, L, A, C\], ?large = E, ?most = 40, ?next = 8, `Joined0` = \[L, O, V, E, L, A, C, E\]

- writing(1, 7, \[e\], \[L, O, V, E, L, A, C\])
- capital(e, E)
- longest(40)
- ?place must be a whole number, because it counts
- ?place must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 40
- \[L, O, V, E, L, A, C, E\] = (...\[L, O, V, E, L, A, C\], E)

### writing(1, 7, \[e\], \[L, O, V, E, L, A, C\])

Clause 17, line 37:

?n = 1, ?place = 6, ?small = c, ?rest = \[e\], ?done = \[L, O, V, E, L, A\], ?large = C, ?most = 40, ?next = 7, `Joined0` = \[L, O, V, E, L, A, C\]

- writing(1, 6, \[c, e\], \[L, O, V, E, L, A\])
- capital(c, C)
- longest(40)
- ?place must be a whole number, because it counts
- ?place must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 40
- \[L, O, V, E, L, A, C\] = (...\[L, O, V, E, L, A\], C)

### writing(1, 6, \[c, e\], \[L, O, V, E, L, A\])

Clause 17, line 37:

?n = 1, ?place = 5, ?small = a, ?rest = \[c, e\], ?done = \[L, O, V, E, L\], ?large = A, ?most = 40, ?next = 6, `Joined0` = \[L, O, V, E, L, A\]

- writing(1, 5, \[a, c, e\], \[L, O, V, E, L\])
- capital(a, A)
- longest(40)
- ?place must be a whole number, because it counts
- ?place must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 40
- \[L, O, V, E, L, A\] = (...\[L, O, V, E, L\], A)

### writing(1, 5, \[a, c, e\], \[L, O, V, E, L\])

Clause 17, line 37:

?n = 1, ?place = 4, ?small = l, ?rest = \[a, c, e\], ?done = \[L, O, V, E\], ?large = L, ?most = 40, ?next = 5, `Joined0` = \[L, O, V, E, L\]

- writing(1, 4, \[l, a, c, e\], \[L, O, V, E\])
- capital(l, L)
- longest(40)
- ?place must be a whole number, because it counts
- ?place must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 40
- \[L, O, V, E, L\] = (...\[L, O, V, E\], L)

### writing(1, 4, \[l, a, c, e\], \[L, O, V, E\])

Clause 17, line 37:

?n = 1, ?place = 3, ?small = e, ?rest = \[l, a, c, e\], ?done = \[L, O, V\], ?large = E, ?most = 40, ?next = 4, `Joined0` = \[L, O, V, E\]

- writing(1, 3, \[e, l, a, c, e\], \[L, O, V\])
- capital(e, E)
- longest(40)
- ?place must be a whole number, because it counts
- ?place must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 40
- \[L, O, V, E\] = (...\[L, O, V\], E)

### writing(1, 3, \[e, l, a, c, e\], \[L, O, V\])

Clause 17, line 37:

?n = 1, ?place = 2, ?small = v, ?rest = \[e, l, a, c, e\], ?done = \[L, O\], ?large = V, ?most = 40, ?next = 3, `Joined0` = \[L, O, V\]

- writing(1, 2, \[v, e, l, a, c, e\], \[L, O\])
- capital(v, V)
- longest(40)
- ?place must be a whole number, because it counts
- ?place must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 40
- \[L, O, V\] = (...\[L, O\], V)

### writing(1, 2, \[v, e, l, a, c, e\], \[L, O\])

Clause 17, line 37:

?n = 1, ?place = 1, ?small = o, ?rest = \[v, e, l, a, c, e\], ?done = \[L\], ?large = O, ?most = 40, ?next = 2, `Joined0` = \[L, O\]

- writing(1, 1, \[o, v, e, l, a, c, e\], \[L\])
- capital(o, O)
- longest(40)
- ?place must be a whole number, because it counts
- ?place must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 40
- \[L, O\] = (...\[L\], O)

### writing(1, 1, \[o, v, e, l, a, c, e\], \[L\])

Clause 16, line 33:

?n = 1, ?given = \[A, d, a\], ?first = L, ?rest = \[o, v, e, l, a, c, e\]

- person(1, \[A, d, a\], \[L, o, v, e, l, a, c, e\])

### question 2(3, Greek, 11)

Clause 22, line 58:

?n = 3, ?script = Greek, ?number = 11

- letters(3, Greek, 11)

### letters(3, Greek, 11)

Clause 19, line 50:

?n = 3, ?script = Greek, ?letters = \[Ἀ, ρ, ι, σ, τ, ο, τ, έ, λ, η, ς\], ?number = 11

- name(3, Greek, \[Ἀ, ρ, ι, σ, τ, ο, τ, έ, λ, η, ς\])
- 11 = length(\[Ἀ, ρ, ι, σ, τ, ο, τ, έ, λ, η, ς\])

### check 1 holds(2, \[T, U, R, I, N, G\], A)

Clause 24, line 64:

?n = 2, ?surname = \[T, U, R, I, N, G\], ?initial = A, ?given = \[A, l, a, n\], ?family = \[T, u, r, i, n, g\], `Length0` = 6

- listing(2, \[T, U, R, I, N, G\], A)
- person(2, \[A, l, a, n\], \[T, u, r, i, n, g\])
- 6 = length(\[T, U, R, I, N, G\])
- 6 = length(\[T, u, r, i, n, g\])
- A in \[A, l, a, n\]
- a not in \[T, U, R, I, N, G\]
- n not in \[T, U, R, I, N, G\]

### check 1 holds(1, \[L, O, V, E, L, A, C, E\], A)

Clause 24, line 64:

?n = 1, ?surname = \[L, O, V, E, L, A, C, E\], ?initial = A, ?given = \[A, d, a\], ?family = \[L, o, v, e, l, a, c, e\], `Length0` = 8

- listing(1, \[L, O, V, E, L, A, C, E\], A)
- person(1, \[A, d, a\], \[L, o, v, e, l, a, c, e\])
- 8 = length(\[L, O, V, E, L, A, C, E\])
- 8 = length(\[L, o, v, e, l, a, c, e\])
- A in \[A, d, a\]
- a not in \[L, O, V, E, L, A, C, E\]
- n not in \[L, O, V, E, L, A, C, E\]

## Derived facts

### question 1(?A, ?B, ?C)

- question 1(2, \[T, U, R, I, N, G\], A)
- question 1(1, \[L, O, V, E, L, A, C, E\], A)

### listing(?A, ?B, ?C)

- listing(2, \[T, U, R, I, N, G\], A)
- listing(1, \[L, O, V, E, L, A, C, E\], A)

### writing(?A, ?B, ?C, ?D)

- writing(1, 1, \[o, v, e, l, a, c, e\], \[L\])
- writing(2, 1, \[u, r, i, n, g\], \[T\])
- writing(1, 2, \[v, e, l, a, c, e\], \[L, O\])
- writing(2, 2, \[r, i, n, g\], \[T, U\])
- writing(1, 3, \[e, l, a, c, e\], \[L, O, V\])
- writing(2, 3, \[i, n, g\], \[T, U, R\])
- writing(1, 4, \[l, a, c, e\], \[L, O, V, E\])
- writing(2, 4, \[n, g\], \[T, U, R, I\])
- writing(1, 5, \[a, c, e\], \[L, O, V, E, L\])
- writing(2, 5, \[g\], \[T, U, R, I, N\])
- writing(1, 6, \[c, e\], \[L, O, V, E, L, A\])
- writing(2, 6, "\[\]", \[T, U, R, I, N, G\])
- writing(1, 7, \[e\], \[L, O, V, E, L, A, C\])
- writing(1, 8, "\[\]", \[L, O, V, E, L, A, C, E\])

### question 2(?A, ?B, ?C)

- question 2(3, Greek, 11)

### letters(?A, ?B, ?C)

- letters(3, Greek, 11)

### check 1 holds(?A, ?B, ?C)

- check 1 holds(2, \[T, U, R, I, N, G\], A)
- check 1 holds(1, \[L, O, V, E, L, A, C, E\], A)

### check 1 fails(?A, ?B, ?C)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(2, \[T, U, R, I, N, G\], A)
- question 1(1, \[L, O, V, E, L, A, C, E\], A)

### listing(?D, ?E, ?F)

- listing(2, \[T, U, R, I, N, G\], A)
- listing(1, \[L, O, V, E, L, A, C, E\], A)

### writing(?G, ?H, "\[\]", ?I)

- writing(2, 6, "\[\]", \[T, U, R, I, N, G\])
- writing(1, 8, "\[\]", \[L, O, V, E, L, A, C, E\])

### writing(?J, ?K, `[L, ...M]`, ?N)

- writing(1, 1, \[o, v, e, l, a, c, e\], \[L\])
- writing(2, 1, \[u, r, i, n, g\], \[T\])
- writing(1, 2, \[v, e, l, a, c, e\], \[L, O\])
- writing(2, 2, \[r, i, n, g\], \[T, U\])
- writing(1, 3, \[e, l, a, c, e\], \[L, O, V\])
- writing(2, 3, \[i, n, g\], \[T, U, R\])
- writing(1, 4, \[l, a, c, e\], \[L, O, V, E\])
- writing(2, 4, \[n, g\], \[T, U, R, I\])
- writing(1, 5, \[a, c, e\], \[L, O, V, E, L\])
- writing(2, 5, \[g\], \[T, U, R, I, N\])
- writing(1, 6, \[c, e\], \[L, O, V, E, L, A\])
- writing(1, 7, \[e\], \[L, O, V, E, L, A, C\])

### md:join(\[`all(['L'])`, `one('O')`\], ?O)

- md:join(\[`all(['L'])`, `one('O')`\], \[L, O\])

### md:list(\[L\])

Yes.

### md:join(\[`one('O')`\], ?P)

- md:join(\[`one('O')`\], \[O\])

### md:join("\[\]", ?Q)

- md:join("\[\]", "\[\]")

### md:append(\[L\], \[O\], ?R)

- md:append(\[L\], \[O\], \[L, O\])

### md:append("\[\]", \[O\], ?S)

- md:append("\[\]", \[O\], \[O\])

### md:join(\[`all(['T'])`, `one('U')`\], ?O)

- md:join(\[`all(['T'])`, `one('U')`\], \[T, U\])

### md:list(\[T\])

Yes.

### md:join(\[`one('U')`\], ?T)

- md:join(\[`one('U')`\], \[U\])

### md:append(\[T\], \[U\], ?U)

- md:append(\[T\], \[U\], \[T, U\])

### md:append("\[\]", \[U\], ?V)

- md:append("\[\]", \[U\], \[U\])

### md:join(\[`all(['L', 'O'])`, `one('V')`\], ?O)

- md:join(\[`all(['L', 'O'])`, `one('V')`\], \[L, O, V\])

### md:list(\[L, O\])

Yes.

### md:join(\[`one('V')`\], ?W)

- md:join(\[`one('V')`\], \[V\])

### md:append(\[L, O\], \[V\], ?X)

- md:append(\[L, O\], \[V\], \[L, O, V\])

### md:append(\[O\], \[V\], ?Y)

- md:append(\[O\], \[V\], \[O, V\])

### md:append("\[\]", \[V\], ?Z)

- md:append("\[\]", \[V\], \[V\])

### md:join(\[`all(['T', 'U'])`, `one('R')`\], ?O)

- md:join(\[`all(['T', 'U'])`, `one('R')`\], \[T, U, R\])

### md:list(\[T, U\])

Yes.

### md:join(\[`one('R')`\], ?A1)

- md:join(\[`one('R')`\], \[R\])

### md:append(\[T, U\], \[R\], ?B1)

- md:append(\[T, U\], \[R\], \[T, U, R\])

### md:append(\[U\], \[R\], ?C1)

- md:append(\[U\], \[R\], \[U, R\])

### md:append("\[\]", \[R\], ?D1)

- md:append("\[\]", \[R\], \[R\])

### md:join(\[`all(['L', 'O', 'V'])`, `one('E')`\], ?O)

- md:join(\[`all(['L', 'O', 'V'])`, `one('E')`\], \[L, O, V, E\])

### md:list(\[L, O, V\])

Yes.

### md:join(\[`one('E')`\], ?E1)

- md:join(\[`one('E')`\], \[E\])

### md:append(\[L, O, V\], \[E\], ?F1)

- md:append(\[L, O, V\], \[E\], \[L, O, V, E\])

### md:append(\[O, V\], \[E\], ?G1)

- md:append(\[O, V\], \[E\], \[O, V, E\])

### md:append(\[V\], \[E\], ?H1)

- md:append(\[V\], \[E\], \[V, E\])

### md:append("\[\]", \[E\], ?I1)

- md:append("\[\]", \[E\], \[E\])

### md:join(\[`all(['T', 'U', 'R'])`, `one('I')`\], ?O)

- md:join(\[`all(['T', 'U', 'R'])`, `one('I')`\], \[T, U, R, I\])

### md:list(\[T, U, R\])

Yes.

### md:join(\[`one('I')`\], ?J1)

- md:join(\[`one('I')`\], \[I\])

### md:append(\[T, U, R\], \[I\], ?K1)

- md:append(\[T, U, R\], \[I\], \[T, U, R, I\])

### md:append(\[U, R\], \[I\], ?L1)

- md:append(\[U, R\], \[I\], \[U, R, I\])

### md:append(\[R\], \[I\], ?M1)

- md:append(\[R\], \[I\], \[R, I\])

### md:append("\[\]", \[I\], ?N1)

- md:append("\[\]", \[I\], \[I\])

### md:join(\[`all(['L', 'O', 'V', 'E'])`, `one('L')`\], ?O)

- md:join(\[`all(['L', 'O', 'V', 'E'])`, `one('L')`\], \[L, O, V, E, L\])

### md:list(\[L, O, V, E\])

Yes.

### md:join(\[`one('L')`\], ?O1)

- md:join(\[`one('L')`\], \[L\])

### md:append(\[L, O, V, E\], \[L\], ?P1)

- md:append(\[L, O, V, E\], \[L\], \[L, O, V, E, L\])

### md:append(\[O, V, E\], \[L\], ?Q1)

- md:append(\[O, V, E\], \[L\], \[O, V, E, L\])

### md:append(\[V, E\], \[L\], ?R1)

- md:append(\[V, E\], \[L\], \[V, E, L\])

### md:append(\[E\], \[L\], ?S1)

- md:append(\[E\], \[L\], \[E, L\])

### md:append("\[\]", \[L\], ?T1)

- md:append("\[\]", \[L\], \[L\])

### md:join(\[`all(['T', 'U', 'R', 'I'])`, `one('N')`\], ?O)

- md:join(\[`all(['T', 'U', 'R', 'I'])`, `one('N')`\], \[T, U, R, I, N\])

### md:list(\[T, U, R, I\])

Yes.

### md:join(\[`one('N')`\], ?U1)

- md:join(\[`one('N')`\], \[N\])

### md:append(\[T, U, R, I\], \[N\], ?V1)

- md:append(\[T, U, R, I\], \[N\], \[T, U, R, I, N\])

### md:append(\[U, R, I\], \[N\], ?W1)

- md:append(\[U, R, I\], \[N\], \[U, R, I, N\])

### md:append(\[R, I\], \[N\], ?X1)

- md:append(\[R, I\], \[N\], \[R, I, N\])

### md:append(\[I\], \[N\], ?Y1)

- md:append(\[I\], \[N\], \[I, N\])

### md:append("\[\]", \[N\], ?Z1)

- md:append("\[\]", \[N\], \[N\])

### md:join(\[`all(['L', 'O', 'V', 'E', 'L'])`, `one('A')`\], ?O)

- md:join(\[`all(['L', 'O', 'V', 'E', 'L'])`, `one('A')`\], \[L, O, V, E, L, A\])

### md:list(\[L, O, V, E, L\])

Yes.

### md:join(\[`one('A')`\], ?A2)

- md:join(\[`one('A')`\], \[A\])

### md:append(\[L, O, V, E, L\], \[A\], ?B2)

- md:append(\[L, O, V, E, L\], \[A\], \[L, O, V, E, L, A\])

### md:append(\[O, V, E, L\], \[A\], ?C2)

- md:append(\[O, V, E, L\], \[A\], \[O, V, E, L, A\])

### md:append(\[V, E, L\], \[A\], ?D2)

- md:append(\[V, E, L\], \[A\], \[V, E, L, A\])

### md:append(\[E, L\], \[A\], ?E2)

- md:append(\[E, L\], \[A\], \[E, L, A\])

### md:append(\[L\], \[A\], ?F2)

- md:append(\[L\], \[A\], \[L, A\])

### md:append("\[\]", \[A\], ?G2)

- md:append("\[\]", \[A\], \[A\])

### md:join(\[`all(['T', 'U', 'R', 'I', 'N'])`, `one('G')`\], ?O)

- md:join(\[`all(['T', 'U', 'R', 'I', 'N'])`, `one('G')`\], \[T, U, R, I, N, G\])

### md:list(\[T, U, R, I, N\])

Yes.

### md:join(\[`one('G')`\], ?H2)

- md:join(\[`one('G')`\], \[G\])

### md:append(\[T, U, R, I, N\], \[G\], ?I2)

- md:append(\[T, U, R, I, N\], \[G\], \[T, U, R, I, N, G\])

### md:append(\[U, R, I, N\], \[G\], ?J2)

- md:append(\[U, R, I, N\], \[G\], \[U, R, I, N, G\])

### md:append(\[R, I, N\], \[G\], ?K2)

- md:append(\[R, I, N\], \[G\], \[R, I, N, G\])

### md:append(\[I, N\], \[G\], ?L2)

- md:append(\[I, N\], \[G\], \[I, N, G\])

### md:append(\[N\], \[G\], ?M2)

- md:append(\[N\], \[G\], \[N, G\])

### md:append("\[\]", \[G\], ?N2)

- md:append("\[\]", \[G\], \[G\])

### md:join(\[`all(['L', 'O', 'V', 'E', 'L', 'A'])`, `one('C')`\], ?O)

- md:join(\[`all(['L', 'O', 'V', 'E', 'L', 'A'])`, `one('C')`\], \[L, O, V, E, L, A, C\])

### md:list(\[L, O, V, E, L, A\])

Yes.

### md:join(\[`one('C')`\], ?O2)

- md:join(\[`one('C')`\], \[C\])

### md:append(\[L, O, V, E, L, A\], \[C\], ?P2)

- md:append(\[L, O, V, E, L, A\], \[C\], \[L, O, V, E, L, A, C\])

### md:append(\[O, V, E, L, A\], \[C\], ?Q2)

- md:append(\[O, V, E, L, A\], \[C\], \[O, V, E, L, A, C\])

### md:append(\[V, E, L, A\], \[C\], ?R2)

- md:append(\[V, E, L, A\], \[C\], \[V, E, L, A, C\])

### md:append(\[E, L, A\], \[C\], ?S2)

- md:append(\[E, L, A\], \[C\], \[E, L, A, C\])

### md:append(\[L, A\], \[C\], ?T2)

- md:append(\[L, A\], \[C\], \[L, A, C\])

### md:append(\[A\], \[C\], ?U2)

- md:append(\[A\], \[C\], \[A, C\])

### md:append("\[\]", \[C\], ?V2)

- md:append("\[\]", \[C\], \[C\])

### md:join(\[`all(['L', 'O', 'V', 'E', 'L', 'A', 'C'])`, `one('E')`\], ?O)

- md:join(\[`all(['L', 'O', 'V', 'E', 'L', 'A', 'C'])`, `one('E')`\], \[L, O, V, E, L, A, C, E\])

### md:list(\[L, O, V, E, L, A, C\])

Yes.

### md:append(\[L, O, V, E, L, A, C\], \[E\], ?W2)

- md:append(\[L, O, V, E, L, A, C\], \[E\], \[L, O, V, E, L, A, C, E\])

### md:append(\[O, V, E, L, A, C\], \[E\], ?X2)

- md:append(\[O, V, E, L, A, C\], \[E\], \[O, V, E, L, A, C, E\])

### md:append(\[V, E, L, A, C\], \[E\], ?Y2)

- md:append(\[V, E, L, A, C\], \[E\], \[V, E, L, A, C, E\])

### md:append(\[E, L, A, C\], \[E\], ?Z2)

- md:append(\[E, L, A, C\], \[E\], \[E, L, A, C, E\])

### md:append(\[L, A, C\], \[E\], ?A3)

- md:append(\[L, A, C\], \[E\], \[L, A, C, E\])

### md:append(\[A, C\], \[E\], ?B3)

- md:append(\[A, C\], \[E\], \[A, C, E\])

### md:append(\[C\], \[E\], ?C3)

- md:append(\[C\], \[E\], \[C, E\])

### question 2(?D3, ?E3, ?F3)

- question 2(3, Greek, 11)

### letters(?G3, ?H3, ?I3)

- letters(3, Greek, 11)

### md:length(\[Ἀ, ρ, ι, σ, τ, ο, τ, έ, λ, η, ς\], ?J3)

- md:length(\[Ἀ, ρ, ι, σ, τ, ο, τ, έ, λ, η, ς\], 11)

### md:list(\[Ἀ, ρ, ι, σ, τ, ο, τ, έ, λ, η, ς\])

Yes.

### check 1 holds(?K3, ?L3, ?M3)

- check 1 holds(2, \[T, U, R, I, N, G\], A)
- check 1 holds(1, \[L, O, V, E, L, A, C, E\], A)

### md:length(\[T, U, R, I, N, G\], ?N3)

- md:length(\[T, U, R, I, N, G\], 6)

### md:list(\[T, U, R, I, N, G\])

Yes.

### md:length(\[T, u, r, i, n, g\], 6)

Yes.

### md:list(\[T, u, r, i, n, g\])

Yes.

### md:in(A, \[A, l, a, n\])

Yes.

### md:list(\[A, l, a, n\])

Yes.

### md:member(A, \[A, l, a, n\])

Yes.

### md:member(A, \[l, a, n\])

No.

### md:member(A, \[a, n\])

No.

### md:member(A, \[n\])

No.

### md:member(A, "\[\]")

No.

### md:in(a, \[T, U, R, I, N, G\])

No.

### md:member(a, \[T, U, R, I, N, G\])

No.

### md:member(a, \[U, R, I, N, G\])

No.

### md:member(a, \[R, I, N, G\])

No.

### md:member(a, \[I, N, G\])

No.

### md:member(a, \[N, G\])

No.

### md:member(a, \[G\])

No.

### md:member(a, "\[\]")

No.

### md:in(n, \[T, U, R, I, N, G\])

No.

### md:member(n, \[T, U, R, I, N, G\])

No.

### md:member(n, \[U, R, I, N, G\])

No.

### md:member(n, \[R, I, N, G\])

No.

### md:member(n, \[I, N, G\])

No.

### md:member(n, \[N, G\])

No.

### md:member(n, \[G\])

No.

### md:member(n, "\[\]")

No.

### md:length(\[L, O, V, E, L, A, C, E\], ?N3)

- md:length(\[L, O, V, E, L, A, C, E\], 8)

### md:list(\[L, O, V, E, L, A, C, E\])

Yes.

### md:length(\[L, o, v, e, l, a, c, e\], 8)

Yes.

### md:list(\[L, o, v, e, l, a, c, e\])

Yes.

### md:in(A, \[A, d, a\])

Yes.

### md:list(\[A, d, a\])

Yes.

### md:member(A, \[A, d, a\])

Yes.

### md:member(A, \[d, a\])

No.

### md:member(A, \[a\])

No.

### md:in(a, \[L, O, V, E, L, A, C, E\])

No.

### md:member(a, \[L, O, V, E, L, A, C, E\])

No.

### md:member(a, \[O, V, E, L, A, C, E\])

No.

### md:member(a, \[V, E, L, A, C, E\])

No.

### md:member(a, \[E, L, A, C, E\])

No.

### md:member(a, \[L, A, C, E\])

No.

### md:member(a, \[A, C, E\])

No.

### md:member(a, \[C, E\])

No.

### md:member(a, \[E\])

No.

### md:in(n, \[L, O, V, E, L, A, C, E\])

No.

### md:member(n, \[L, O, V, E, L, A, C, E\])

No.

### md:member(n, \[O, V, E, L, A, C, E\])

No.

### md:member(n, \[V, E, L, A, C, E\])

No.

### md:member(n, \[E, L, A, C, E\])

No.

### md:member(n, \[L, A, C, E\])

No.

### md:member(n, \[A, C, E\])

No.

### md:member(n, \[C, E\])

No.

### md:member(n, \[E\])

No.

### check 1 fails(?O3, ?P3, ?Q3)

No answers.

### check 1 holds(2, \[T, U, R, I, N, G\], A)

Yes.

### check 1 holds(1, \[L, O, V, E, L, A, C, E\], A)

Yes.

### listing(1, \[L, O, V, E, L, A, C, E\], A)

Yes.

### listing(2, \[T, U, R, I, N, G\], A)

Yes.

### letters(3, Greek, 11)

Yes.
