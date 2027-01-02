# Proof in Logic Markdown

## Answers

### verdict(?who, ?provision, ?verdict)

- verdict(Milan, disability card, incomplete)
- verdict(Samira, parking, no)
- verdict(Zoë, disability card, no)
- verdict(Zoë, parking, yes)
- verdict(Milan, parking, yes)
- verdict(Samira, disability card, yes)

### lacks(?who, ?provision, ?part)

- lacks(Milan, disability card, transport)

### low(?who, ?provision, ?part)

- low(Samira, parking, walking)
- low(Zoë, disability card, transport)

## Check results

### verdict(?who, ?provision, ?verdict)

- [x] verdict(Milan, disability card, incomplete)
- [x] verdict(Samira, parking, no)
- [x] verdict(Zoë, disability card, no)
- [x] verdict(Zoë, parking, yes)
- [x] verdict(Milan, parking, yes)
- [x] verdict(Samira, disability card, yes)

### lacks(?who, ?provision, ?part)

- [x] lacks(Milan, disability card, transport)

## Steps

### question 1(Milan, disability card, incomplete)

Clause 24, line 74:

?who = Milan, ?provision = disability card, ?verdict = incomplete

- verdict(Milan, disability card, incomplete)

### verdict(Milan, disability card, incomplete)

Clause 21, line 56:

?who = Milan, ?provision = disability card

- incomplete(Milan, disability card)

### incomplete(Milan, disability card)

Clause 19, line 48:

?who = Milan, ?provision = disability card, ?part = transport

- lacks(Milan, disability card, transport)

### lacks(Milan, disability card, transport)

Clause 17, line 36:

?who = Milan, ?provision = disability card, ?part = transport, ?least = 2

- dossier(Milan)
- asks(disability card, transport, 2)
- not known(Milan, transport)

### question 1(Samira, parking, no)

Clause 24, line 74:

?who = Samira, ?provision = parking, ?verdict = no

- verdict(Samira, parking, no)

### verdict(Samira, parking, no)

Clause 22, line 60:

?who = Samira, ?provision = parking

- short(Samira, parking)
- not incomplete(Samira, parking)

### short(Samira, parking)

Clause 20, line 52:

?who = Samira, ?provision = parking, ?part = walking

- low(Samira, parking, walking)

### low(Samira, parking, walking)

Clause 18, line 42:

?provision = parking, ?part = walking, ?least = 3, ?who = Samira, ?points = 1

- asks(parking, walking, 3)
- score(Samira, walking, 1)
- ?points must be a number or a date
- ?least must be a number or a date
- 1 \< 3

### question 1(Zoë, disability card, no)

Clause 24, line 74:

?who = Zoë, ?provision = disability card, ?verdict = no

- verdict(Zoë, disability card, no)

### verdict(Zoë, disability card, no)

Clause 22, line 60:

?who = Zoë, ?provision = disability card

- short(Zoë, disability card)
- not incomplete(Zoë, disability card)

### short(Zoë, disability card)

Clause 20, line 52:

?who = Zoë, ?provision = disability card, ?part = transport

- low(Zoë, disability card, transport)

### low(Zoë, disability card, transport)

Clause 18, line 42:

?provision = disability card, ?part = transport, ?least = 2, ?who = Zoë, ?points = 1

- asks(disability card, transport, 2)
- score(Zoë, transport, 1)
- ?points must be a number or a date
- ?least must be a number or a date
- 1 \< 2

### question 1(Zoë, parking, yes)

Clause 24, line 74:

?who = Zoë, ?provision = parking, ?verdict = yes

- verdict(Zoë, parking, yes)

### verdict(Zoë, parking, yes)

Clause 23, line 65:

?who = Zoë, ?provision = parking, ?part = walking, ?least = 3

- dossier(Zoë)
- asks(parking, walking, 3)
- not short(Zoë, parking)
- not incomplete(Zoë, parking)

### question 1(Milan, parking, yes)

Clause 24, line 74:

?who = Milan, ?provision = parking, ?verdict = yes

- verdict(Milan, parking, yes)

### verdict(Milan, parking, yes)

Clause 23, line 65:

?who = Milan, ?provision = parking, ?part = walking, ?least = 3

- dossier(Milan)
- asks(parking, walking, 3)
- not short(Milan, parking)
- not incomplete(Milan, parking)

### question 1(Samira, disability card, yes)

Clause 24, line 74:

?who = Samira, ?provision = disability card, ?verdict = yes

- verdict(Samira, disability card, yes)

### verdict(Samira, disability card, yes)

Clause 23, line 65:

?who = Samira, ?provision = disability card, ?part = moving, ?least = 2

- dossier(Samira)
- asks(disability card, moving, 2)
- not short(Samira, disability card)
- not incomplete(Samira, disability card)

### known(Zoë, walking)

Clause 16, line 32:

?who = Zoë, ?part = walking, ?points = 3

- score(Zoë, walking, 3)

### known(Zoë, moving)

Clause 16, line 32:

?who = Zoë, ?part = moving, ?points = 2

- score(Zoë, moving, 2)

### known(Zoë, transport)

Clause 16, line 32:

?who = Zoë, ?part = transport, ?points = 1

- score(Zoë, transport, 1)

### known(Milan, walking)

Clause 16, line 32:

?who = Milan, ?part = walking, ?points = 4

- score(Milan, walking, 4)

### known(Milan, moving)

Clause 16, line 32:

?who = Milan, ?part = moving, ?points = 3

- score(Milan, moving, 3)

### known(Samira, walking)

Clause 16, line 32:

?who = Samira, ?part = walking, ?points = 1

- score(Samira, walking, 1)

### known(Samira, moving)

Clause 16, line 32:

?who = Samira, ?part = moving, ?points = 2

- score(Samira, moving, 2)

### known(Samira, transport)

Clause 16, line 32:

?who = Samira, ?part = transport, ?points = 3

- score(Samira, transport, 3)

### question 2(Milan, disability card, transport)

Clause 26, line 75:

?who = Milan, ?provision = disability card, ?part = transport

- lacks(Milan, disability card, transport)

### question 3(Samira, parking, walking)

Clause 28, line 76:

?who = Samira, ?provision = parking, ?part = walking

- low(Samira, parking, walking)

### question 3(Zoë, disability card, transport)

Clause 28, line 76:

?who = Zoë, ?provision = disability card, ?part = transport

- low(Zoë, disability card, transport)

### check 1 holds(Milan, disability card, incomplete)

Clause 30, line 82:

?who = Milan, ?provision = disability card, ?verdict = incomplete, ?any = ?A, `List0` = \[incomplete\], `Total0` = 1, ?part = ?B, ?least = ?C, `List1` = \[\[moving, 2\], \[transport, 2\]\], `Total1` = 2

- verdict(Milan, disability card, incomplete)
- dossier(Milan)
- every ?A for verdict(Milan, disability card, ?A): \[incomplete\]
- 1 = count(\[incomplete\])
- 1 = 1
- every \[?B, ?C\] for asks(disability card, ?B, ?C): \[\[moving, 2\], \[transport, 2\]\]
- 2 = count(\[\[moving, 2\], \[transport, 2\]\])
- 2 = 2

### check 1 holds(Samira, parking, no)

Clause 30, line 82:

?who = Samira, ?provision = parking, ?verdict = no, ?any = ?A, `List0` = \[no\], `Total0` = 1, ?part = ?B, ?least = ?C, `List1` = \[\[moving, 2\], \[walking, 3\]\], `Total1` = 2

- verdict(Samira, parking, no)
- dossier(Samira)
- every ?A for verdict(Samira, parking, ?A): \[no\]
- 1 = count(\[no\])
- 1 = 1
- every \[?B, ?C\] for asks(parking, ?B, ?C): \[\[moving, 2\], \[walking, 3\]\]
- 2 = count(\[\[moving, 2\], \[walking, 3\]\])
- 2 = 2

### check 1 holds(Zoë, disability card, no)

Clause 30, line 82:

?who = Zoë, ?provision = disability card, ?verdict = no, ?any = ?A, `List0` = \[no\], `Total0` = 1, ?part = ?B, ?least = ?C, `List1` = \[\[moving, 2\], \[transport, 2\]\], `Total1` = 2

- verdict(Zoë, disability card, no)
- dossier(Zoë)
- every ?A for verdict(Zoë, disability card, ?A): \[no\]
- 1 = count(\[no\])
- 1 = 1
- every \[?B, ?C\] for asks(disability card, ?B, ?C): \[\[moving, 2\], \[transport, 2\]\]
- 2 = count(\[\[moving, 2\], \[transport, 2\]\])
- 2 = 2

### check 1 holds(Zoë, parking, yes)

Clause 30, line 82:

?who = Zoë, ?provision = parking, ?verdict = yes, ?any = ?A, `List0` = \[yes\], `Total0` = 1, ?part = ?B, ?least = ?C, `List1` = \[\[moving, 2\], \[walking, 3\]\], `Total1` = 2

- verdict(Zoë, parking, yes)
- dossier(Zoë)
- every ?A for verdict(Zoë, parking, ?A): \[yes\]
- 1 = count(\[yes\])
- 1 = 1
- every \[?B, ?C\] for asks(parking, ?B, ?C): \[\[moving, 2\], \[walking, 3\]\]
- 2 = count(\[\[moving, 2\], \[walking, 3\]\])
- 2 = 2

### check 1 holds(Milan, parking, yes)

Clause 30, line 82:

?who = Milan, ?provision = parking, ?verdict = yes, ?any = ?A, `List0` = \[yes\], `Total0` = 1, ?part = ?B, ?least = ?C, `List1` = \[\[moving, 2\], \[walking, 3\]\], `Total1` = 2

- verdict(Milan, parking, yes)
- dossier(Milan)
- every ?A for verdict(Milan, parking, ?A): \[yes\]
- 1 = count(\[yes\])
- 1 = 1
- every \[?B, ?C\] for asks(parking, ?B, ?C): \[\[moving, 2\], \[walking, 3\]\]
- 2 = count(\[\[moving, 2\], \[walking, 3\]\])
- 2 = 2

### check 1 holds(Samira, disability card, yes)

Clause 30, line 82:

?who = Samira, ?provision = disability card, ?verdict = yes, ?any = ?A, `List0` = \[yes\], `Total0` = 1, ?part = ?B, ?least = ?C, `List1` = \[\[moving, 2\], \[transport, 2\]\], `Total1` = 2

- verdict(Samira, disability card, yes)
- dossier(Samira)
- every ?A for verdict(Samira, disability card, ?A): \[yes\]
- 1 = count(\[yes\])
- 1 = 1
- every \[?B, ?C\] for asks(disability card, ?B, ?C): \[\[moving, 2\], \[transport, 2\]\]
- 2 = count(\[\[moving, 2\], \[transport, 2\]\])
- 2 = 2

### check 2 holds(Milan, disability card, transport)

Clause 34, line 88:

?who = Milan, ?provision = disability card, ?part = transport, ?points = ?D, `List0` = "\[\]", `Total0` = 0

- lacks(Milan, disability card, transport)
- verdict(Milan, disability card, incomplete)
- every ?D for score(Milan, transport, ?D): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?E, ?F, ?G)

- question 1(Milan, disability card, incomplete)
- question 1(Samira, parking, no)
- question 1(Zoë, disability card, no)
- question 1(Zoë, parking, yes)
- question 1(Milan, parking, yes)
- question 1(Samira, disability card, yes)

### verdict(?E, ?F, ?G)

- verdict(Milan, disability card, incomplete)
- verdict(Samira, parking, no)
- verdict(Zoë, disability card, no)
- verdict(Zoë, parking, yes)
- verdict(Milan, parking, yes)
- verdict(Samira, disability card, yes)

### incomplete(?E, ?F)

- incomplete(Milan, disability card)

### short(?E, ?F)

- short(Samira, parking)
- short(Zoë, disability card)

### lacks(?E, ?F, ?G)

- lacks(Milan, disability card, transport)

### known(?E, ?F)

- known(Zoë, walking)
- known(Zoë, moving)
- known(Zoë, transport)
- known(Milan, walking)
- known(Milan, moving)
- known(Samira, walking)
- known(Samira, moving)
- known(Samira, transport)

### low(?E, ?F, ?G)

- low(Samira, parking, walking)
- low(Zoë, disability card, transport)

### question 2(?E, ?F, ?G)

- question 2(Milan, disability card, transport)

### question 3(?E, ?F, ?G)

- question 3(Samira, parking, walking)
- question 3(Zoë, disability card, transport)

### check 1 holds(?E, ?F, ?G)

- check 1 holds(Milan, disability card, incomplete)
- check 1 holds(Samira, parking, no)
- check 1 holds(Zoë, disability card, no)
- check 1 holds(Zoë, parking, yes)
- check 1 holds(Milan, parking, yes)
- check 1 holds(Samira, disability card, yes)

### check 1 fails(?E, ?F, ?G)

No answers.

### check 2 holds(?E, ?F, ?G)

- check 2 holds(Milan, disability card, transport)

### check 2 fails(?E, ?F, ?G)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(Milan, disability card, incomplete)
- question 1(Samira, parking, no)
- question 1(Zoë, disability card, no)
- question 1(Zoë, parking, yes)
- question 1(Milan, parking, yes)
- question 1(Samira, disability card, yes)

### verdict(?D, ?E, ?F)

- verdict(Milan, disability card, incomplete)
- verdict(Samira, parking, no)
- verdict(Zoë, disability card, no)
- verdict(Zoë, parking, yes)
- verdict(Milan, parking, yes)
- verdict(Samira, disability card, yes)

### incomplete(?G, ?H)

- incomplete(Milan, disability card)

### short(?I, ?J)

- short(Samira, parking)
- short(Zoë, disability card)

### incomplete(Samira, parking)

No.

### incomplete(Zoë, disability card)

No.

### short(Zoë, parking)

No.

### incomplete(Zoë, parking)

No.

### short(Zoë, disability card)

Yes.

### short(Milan, parking)

No.

### incomplete(Milan, parking)

No.

### short(Milan, disability card)

No.

### incomplete(Milan, disability card)

Yes.

### short(Samira, parking)

Yes.

### short(Samira, disability card)

No.

### incomplete(Samira, disability card)

No.

### lacks(?K, ?L, ?M)

- lacks(Milan, disability card, transport)

### known(Zoë, walking)

Yes.

### known(Zoë, moving)

Yes.

### known(Zoë, transport)

Yes.

### known(Milan, walking)

Yes.

### known(Milan, moving)

Yes.

### known(Milan, transport)

No.

### known(Samira, walking)

Yes.

### known(Samira, moving)

Yes.

### known(Samira, transport)

Yes.

### low(?N, ?O, ?P)

- low(Samira, parking, walking)
- low(Zoë, disability card, transport)

### question 2(?Q, ?R, ?S)

- question 2(Milan, disability card, transport)

### question 3(?T, ?U, ?V)

- question 3(Samira, parking, walking)
- question 3(Zoë, disability card, transport)

### check 1 holds(?W, ?X, ?Y)

- check 1 holds(Milan, disability card, incomplete)
- check 1 holds(Samira, parking, no)
- check 1 holds(Zoë, disability card, no)
- check 1 holds(Zoë, parking, yes)
- check 1 holds(Milan, parking, yes)
- check 1 holds(Samira, disability card, yes)

### verdict(Milan, disability card, ?Z)

- verdict(Milan, disability card, incomplete)

### md:count(\[incomplete\], ?A1)

- md:count(\[incomplete\], 1)

### md:count(\[\[moving, 2\], \[transport, 2\]\], ?B1)

- md:count(\[\[moving, 2\], \[transport, 2\]\], 2)

### verdict(Samira, parking, ?Z)

- verdict(Samira, parking, no)

### md:count(\[no\], ?A1)

- md:count(\[no\], 1)

### md:count(\[\[moving, 2\], \[walking, 3\]\], ?B1)

- md:count(\[\[moving, 2\], \[walking, 3\]\], 2)

### verdict(Zoë, disability card, ?Z)

- verdict(Zoë, disability card, no)

### verdict(Zoë, parking, ?Z)

- verdict(Zoë, parking, yes)

### md:count(\[yes\], ?A1)

- md:count(\[yes\], 1)

### verdict(Milan, parking, ?Z)

- verdict(Milan, parking, yes)

### verdict(Samira, disability card, ?Z)

- verdict(Samira, disability card, yes)

### check 1 fails(?C1, ?D1, ?E1)

No answers.

### check 1 holds(Milan, disability card, incomplete)

Yes.

### check 1 holds(Samira, parking, no)

Yes.

### check 1 holds(Zoë, disability card, no)

Yes.

### check 1 holds(Zoë, parking, yes)

Yes.

### check 1 holds(Milan, parking, yes)

Yes.

### check 1 holds(Samira, disability card, yes)

Yes.

### check 2 holds(?F1, ?G1, ?H1)

- check 2 holds(Milan, disability card, transport)

### verdict(Milan, disability card, incomplete)

Yes.

### md:count("\[\]", ?I1)

- md:count("\[\]", 0)

### check 2 fails(?J1, ?K1, ?L1)

No answers.

### check 2 holds(Milan, disability card, transport)

Yes.

### verdict(Zoë, parking, yes)

Yes.

### verdict(Zoë, disability card, no)

Yes.

### verdict(Milan, parking, yes)

Yes.

### verdict(Samira, parking, no)

Yes.

### verdict(Samira, disability card, yes)

Yes.

### lacks(Milan, disability card, transport)

Yes.

### low(Samira, parking, walking)

Yes.
