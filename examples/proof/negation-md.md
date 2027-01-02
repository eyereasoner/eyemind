# Proof in Logic Markdown

## Answers

### ready(?who)

- ready(Milo)
- ready(Rex)

### eager(?who)

- eager(Milo)
- eager(Rex)

### team(?number)

- team(2)

## Check results

### ready(?who)

- [x] ready(Milo)
- [x] ready(Rex)

### eager(?who)

- [x] eager(Milo)
- [x] eager(Rex)

## Steps

### question 1(Milo)

Clause 9, line 38:

?who = Milo

- ready(Milo)

### ready(Milo)

Clause 5, line 18:

?who = Milo

- player(Milo)
- not needs(Milo, rest)

### question 1(Rex)

Clause 9, line 38:

?who = Rex

- ready(Rex)

### ready(Rex)

Clause 5, line 18:

?who = Rex

- player(Rex)
- not needs(Rex, rest)

### needs(Luna, rest)

Clause 6, line 23:

?who = Luna

- tired(Luna)

### question 2(Milo)

Clause 11, line 39:

?who = Milo

- eager(Milo)

### eager(Milo)

Clause 7, line 27:

?who = Milo

- player(Milo)
- not tired(Milo)

### question 2(Rex)

Clause 11, line 39:

?who = Rex

- eager(Rex)

### eager(Rex)

Clause 7, line 27:

?who = Rex

- player(Rex)
- not tired(Rex)

### question 3(2)

Clause 13, line 40:

?number = 2

- team(2)

### team(2)

Clause 8, line 32:

?who = ?A, `List0` = \[Milo, Rex\], ?number = 2

- every ?A for ready(?A): \[Milo, Rex\]
- 2 = count(\[Milo, Rex\])

### check 1 holds(Milo)

Clause 15, line 46:

?who = Milo

- ready(Milo)
- player(Milo)
- not tired(Milo)

### check 1 holds(Rex)

Clause 15, line 46:

?who = Rex

- ready(Rex)
- player(Rex)
- not tired(Rex)

### check 2 holds(Milo)

Clause 19, line 51:

?who = Milo

- eager(Milo)
- ready(Milo)

### check 2 holds(Rex)

Clause 19, line 51:

?who = Rex

- eager(Rex)
- ready(Rex)

## Derived facts

### question 1(?B)

- question 1(Milo)
- question 1(Rex)

### ready(?B)

- ready(Milo)
- ready(Rex)

### needs(?B, ?C)

- needs(Luna, rest)

### question 2(?B)

- question 2(Milo)
- question 2(Rex)

### eager(?B)

- eager(Milo)
- eager(Rex)

### question 3(?B)

- question 3(2)

### team(?B)

- team(2)

### check 1 holds(?B)

- check 1 holds(Milo)
- check 1 holds(Rex)

### check 1 fails(?B)

No answers.

### check 2 holds(?B)

- check 2 holds(Milo)
- check 2 holds(Rex)

### check 2 fails(?B)

No answers.

## Calls

### question 1(?A)

- question 1(Milo)
- question 1(Rex)

### ready(?B)

- ready(Milo)
- ready(Rex)

### needs(Milo, rest)

No.

### needs(Luna, rest)

Yes.

### needs(Rex, rest)

No.

### question 2(?C)

- question 2(Milo)
- question 2(Rex)

### eager(?D)

- eager(Milo)
- eager(Rex)

### question 3(?E)

- question 3(2)

### team(?F)

- team(2)

### md:count(\[Milo, Rex\], ?G)

- md:count(\[Milo, Rex\], 2)

### check 1 holds(?H)

- check 1 holds(Milo)
- check 1 holds(Rex)

### check 1 fails(?I)

No answers.

### check 1 holds(Milo)

Yes.

### check 1 holds(Rex)

Yes.

### check 2 holds(?J)

- check 2 holds(Milo)
- check 2 holds(Rex)

### ready(Milo)

Yes.

### ready(Rex)

Yes.

### check 2 fails(?K)

No answers.

### check 2 holds(Milo)

Yes.

### check 2 holds(Rex)

Yes.

### ready(Luna)

No.

### team(2)

Yes.
