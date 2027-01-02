# Proof in Logic Markdown

## Answers

### conflict(?animal, ?what)

- conflict(Tweety, flies)
- conflict(Batsy, has wings)
- conflict(Mythic, flies)

### safely(?animal, ?what, ?answer)

- safely(Tweety, has wings, yes)
- safely(Falco, flies, yes)
- safely(Falco, has wings, yes)
- safely(Opus, flies, no)
- safely(Batsy, flies, yes)
- safely(Nemo, swims, yes)
- safely(Nemo, has wings, no)
- safely(Mythic, has wings, yes)

### moves(?animal, ?how)

- moves(Falco, flying)
- moves(Batsy, flying)
- moves(Opus, walking)

## Check results

### safely(?animal, ?what, ?answer)

- [x] safely(Tweety, has wings, yes)
- [x] safely(Falco, flies, yes)
- [x] safely(Falco, has wings, yes)
- [x] safely(Opus, flies, no)
- [x] safely(Batsy, flies, yes)
- [x] safely(Nemo, swims, yes)
- [x] safely(Nemo, has wings, no)
- [x] safely(Mythic, has wings, yes)

### conflict(?animal, ?what)

- [x] conflict(Tweety, flies)
- [x] conflict(Batsy, has wings)
- [x] conflict(Mythic, flies)

### moves(?animal, ?how)

- [x] moves(Falco, flying)
- [x] moves(Batsy, flying)
- [x] moves(Opus, walking)

## Steps

### question 1(Tweety, flies)

Clause 24, line 68:

?animal = Tweety, ?what = flies

- conflict(Tweety, flies)

### conflict(Tweety, flies)

Clause 20, line 46:

?animal = Tweety, ?what = flies

- evidence(Tweety, flies, yes)
- evidence(Tweety, flies, no)

### evidence(Tweety, flies, yes)

Clause 18, line 37:

?animal = Tweety, ?kind = bird, ?what = flies, ?answer = yes

- is(Tweety, bird)
- usual(bird, flies, yes)

### evidence(Tweety, flies, no)

Clause 18, line 37:

?animal = Tweety, ?kind = penguin, ?what = flies, ?answer = no

- is(Tweety, penguin)
- usual(penguin, flies, no)

### question 1(Batsy, has wings)

Clause 24, line 68:

?animal = Batsy, ?what = has wings

- conflict(Batsy, has wings)

### conflict(Batsy, has wings)

Clause 20, line 46:

?animal = Batsy, ?what = has wings

- evidence(Batsy, has wings, yes)
- evidence(Batsy, has wings, no)

### evidence(Batsy, has wings, yes)

Clause 18, line 37:

?animal = Batsy, ?kind = bat, ?what = has wings, ?answer = yes

- is(Batsy, bat)
- usual(bat, has wings, yes)

### evidence(Batsy, has wings, no)

Clause 18, line 37:

?animal = Batsy, ?kind = mammal, ?what = has wings, ?answer = no

- is(Batsy, mammal)
- usual(mammal, has wings, no)

### question 1(Mythic, flies)

Clause 24, line 68:

?animal = Mythic, ?what = flies

- conflict(Mythic, flies)

### conflict(Mythic, flies)

Clause 20, line 46:

?animal = Mythic, ?what = flies

- evidence(Mythic, flies, yes)
- evidence(Mythic, flies, no)

### evidence(Mythic, flies, yes)

Clause 18, line 37:

?animal = Mythic, ?kind = bird, ?what = flies, ?answer = yes

- is(Mythic, bird)
- usual(bird, flies, yes)

### evidence(Mythic, flies, no)

Clause 19, line 42:

?animal = Mythic, ?what = flies, ?answer = no

- seen(Mythic, flies, no)

### evidence(Tweety, has wings, yes)

Clause 18, line 37:

?animal = Tweety, ?kind = bird, ?what = has wings, ?answer = yes

- is(Tweety, bird)
- usual(bird, has wings, yes)

### evidence(Falco, flies, yes)

Clause 18, line 37:

?animal = Falco, ?kind = bird, ?what = flies, ?answer = yes

- is(Falco, bird)
- usual(bird, flies, yes)

### evidence(Falco, has wings, yes)

Clause 18, line 37:

?animal = Falco, ?kind = bird, ?what = has wings, ?answer = yes

- is(Falco, bird)
- usual(bird, has wings, yes)

### evidence(Opus, flies, no)

Clause 18, line 37:

?animal = Opus, ?kind = penguin, ?what = flies, ?answer = no

- is(Opus, penguin)
- usual(penguin, flies, no)

### evidence(Batsy, flies, yes)

Clause 18, line 37:

?animal = Batsy, ?kind = bat, ?what = flies, ?answer = yes

- is(Batsy, bat)
- usual(bat, flies, yes)

### evidence(Nemo, swims, yes)

Clause 18, line 37:

?animal = Nemo, ?kind = fish, ?what = swims, ?answer = yes

- is(Nemo, fish)
- usual(fish, swims, yes)

### evidence(Nemo, has wings, no)

Clause 18, line 37:

?animal = Nemo, ?kind = fish, ?what = has wings, ?answer = no

- is(Nemo, fish)
- usual(fish, has wings, no)

### evidence(Mythic, has wings, yes)

Clause 18, line 37:

?animal = Mythic, ?kind = bird, ?what = has wings, ?answer = yes

- is(Mythic, bird)
- usual(bird, has wings, yes)

### question 2(Tweety, has wings, yes)

Clause 26, line 69:

?animal = Tweety, ?what = has wings, ?answer = yes

- safely(Tweety, has wings, yes)

### safely(Tweety, has wings, yes)

Clause 21, line 53:

?animal = Tweety, ?what = has wings, ?answer = yes

- evidence(Tweety, has wings, yes)
- not conflict(Tweety, has wings)

### question 2(Falco, flies, yes)

Clause 26, line 69:

?animal = Falco, ?what = flies, ?answer = yes

- safely(Falco, flies, yes)

### safely(Falco, flies, yes)

Clause 21, line 53:

?animal = Falco, ?what = flies, ?answer = yes

- evidence(Falco, flies, yes)
- not conflict(Falco, flies)

### question 2(Falco, has wings, yes)

Clause 26, line 69:

?animal = Falco, ?what = has wings, ?answer = yes

- safely(Falco, has wings, yes)

### safely(Falco, has wings, yes)

Clause 21, line 53:

?animal = Falco, ?what = has wings, ?answer = yes

- evidence(Falco, has wings, yes)
- not conflict(Falco, has wings)

### question 2(Opus, flies, no)

Clause 26, line 69:

?animal = Opus, ?what = flies, ?answer = no

- safely(Opus, flies, no)

### safely(Opus, flies, no)

Clause 21, line 53:

?animal = Opus, ?what = flies, ?answer = no

- evidence(Opus, flies, no)
- not conflict(Opus, flies)

### question 2(Batsy, flies, yes)

Clause 26, line 69:

?animal = Batsy, ?what = flies, ?answer = yes

- safely(Batsy, flies, yes)

### safely(Batsy, flies, yes)

Clause 21, line 53:

?animal = Batsy, ?what = flies, ?answer = yes

- evidence(Batsy, flies, yes)
- not conflict(Batsy, flies)

### question 2(Nemo, swims, yes)

Clause 26, line 69:

?animal = Nemo, ?what = swims, ?answer = yes

- safely(Nemo, swims, yes)

### safely(Nemo, swims, yes)

Clause 21, line 53:

?animal = Nemo, ?what = swims, ?answer = yes

- evidence(Nemo, swims, yes)
- not conflict(Nemo, swims)

### question 2(Nemo, has wings, no)

Clause 26, line 69:

?animal = Nemo, ?what = has wings, ?answer = no

- safely(Nemo, has wings, no)

### safely(Nemo, has wings, no)

Clause 21, line 53:

?animal = Nemo, ?what = has wings, ?answer = no

- evidence(Nemo, has wings, no)
- not conflict(Nemo, has wings)

### question 2(Mythic, has wings, yes)

Clause 26, line 69:

?animal = Mythic, ?what = has wings, ?answer = yes

- safely(Mythic, has wings, yes)

### safely(Mythic, has wings, yes)

Clause 21, line 53:

?animal = Mythic, ?what = has wings, ?answer = yes

- evidence(Mythic, has wings, yes)
- not conflict(Mythic, has wings)

### question 3(Falco, flying)

Clause 28, line 70:

?animal = Falco, ?how = flying

- moves(Falco, flying)

### moves(Falco, flying)

Clause 22, line 58:

?animal = Falco

- safely(Falco, flies, yes)

### question 3(Batsy, flying)

Clause 28, line 70:

?animal = Batsy, ?how = flying

- moves(Batsy, flying)

### moves(Batsy, flying)

Clause 22, line 58:

?animal = Batsy

- safely(Batsy, flies, yes)

### question 3(Opus, walking)

Clause 28, line 70:

?animal = Opus, ?how = walking

- moves(Opus, walking)

### moves(Opus, walking)

Clause 23, line 62:

?animal = Opus

- safely(Opus, flies, no)

### check 1 holds(Tweety, has wings, yes)

Clause 30, line 76:

?animal = Tweety, ?what = has wings, ?answer = yes, ?kind = bird, ?any = ?A, `List0` = \[yes\], `Total0` = 1

- safely(Tweety, has wings, yes)
- is(Tweety, bird)
- every ?A for evidence(Tweety, has wings, ?A): \[yes\]
- 1 = count(\[yes\])
- 1 = 1

### check 1 holds(Falco, flies, yes)

Clause 30, line 76:

?animal = Falco, ?what = flies, ?answer = yes, ?kind = bird, ?any = ?A, `List0` = \[yes\], `Total0` = 1

- safely(Falco, flies, yes)
- is(Falco, bird)
- every ?A for evidence(Falco, flies, ?A): \[yes\]
- 1 = count(\[yes\])
- 1 = 1

### check 1 holds(Falco, has wings, yes)

Clause 30, line 76:

?animal = Falco, ?what = has wings, ?answer = yes, ?kind = bird, ?any = ?A, `List0` = \[yes\], `Total0` = 1

- safely(Falco, has wings, yes)
- is(Falco, bird)
- every ?A for evidence(Falco, has wings, ?A): \[yes\]
- 1 = count(\[yes\])
- 1 = 1

### check 1 holds(Opus, flies, no)

Clause 30, line 76:

?animal = Opus, ?what = flies, ?answer = no, ?kind = penguin, ?any = ?A, `List0` = \[no\], `Total0` = 1

- safely(Opus, flies, no)
- is(Opus, penguin)
- every ?A for evidence(Opus, flies, ?A): \[no\]
- 1 = count(\[no\])
- 1 = 1

### check 1 holds(Batsy, flies, yes)

Clause 30, line 76:

?animal = Batsy, ?what = flies, ?answer = yes, ?kind = mammal, ?any = ?A, `List0` = \[yes\], `Total0` = 1

- safely(Batsy, flies, yes)
- is(Batsy, mammal)
- every ?A for evidence(Batsy, flies, ?A): \[yes\]
- 1 = count(\[yes\])
- 1 = 1

### check 1 holds(Nemo, swims, yes)

Clause 30, line 76:

?animal = Nemo, ?what = swims, ?answer = yes, ?kind = fish, ?any = ?A, `List0` = \[yes\], `Total0` = 1

- safely(Nemo, swims, yes)
- is(Nemo, fish)
- every ?A for evidence(Nemo, swims, ?A): \[yes\]
- 1 = count(\[yes\])
- 1 = 1

### check 1 holds(Nemo, has wings, no)

Clause 30, line 76:

?animal = Nemo, ?what = has wings, ?answer = no, ?kind = fish, ?any = ?A, `List0` = \[no\], `Total0` = 1

- safely(Nemo, has wings, no)
- is(Nemo, fish)
- every ?A for evidence(Nemo, has wings, ?A): \[no\]
- 1 = count(\[no\])
- 1 = 1

### check 1 holds(Mythic, has wings, yes)

Clause 30, line 76:

?animal = Mythic, ?what = has wings, ?answer = yes, ?kind = bird, ?any = ?A, `List0` = \[yes\], `Total0` = 1

- safely(Mythic, has wings, yes)
- is(Mythic, bird)
- every ?A for evidence(Mythic, has wings, ?A): \[yes\]
- 1 = count(\[yes\])
- 1 = 1

### check 2 holds(Tweety, flies)

Clause 34, line 81:

?animal = Tweety, ?what = flies, ?any = ?B, `List0` = \[no, yes\], `Total0` = 2

- conflict(Tweety, flies)
- every ?B for evidence(Tweety, flies, ?B): \[no, yes\]
- 2 = count(\[no, yes\])
- 2 = 2

### check 2 holds(Batsy, has wings)

Clause 34, line 81:

?animal = Batsy, ?what = has wings, ?any = ?B, `List0` = \[no, yes\], `Total0` = 2

- conflict(Batsy, has wings)
- every ?B for evidence(Batsy, has wings, ?B): \[no, yes\]
- 2 = count(\[no, yes\])
- 2 = 2

### check 2 holds(Mythic, flies)

Clause 34, line 81:

?animal = Mythic, ?what = flies, ?any = ?B, `List0` = \[no, yes\], `Total0` = 2

- conflict(Mythic, flies)
- every ?B for evidence(Mythic, flies, ?B): \[no, yes\]
- 2 = count(\[no, yes\])
- 2 = 2

### check 3 holds(Falco, flying)

Clause 38, line 85:

?animal = Falco, ?how = flying, ?any = ?C, `List0` = \[flying\], `Total0` = 1

- moves(Falco, flying)
- every ?C for moves(Falco, ?C): \[flying\]
- 1 = count(\[flying\])
- 1 = 1
- not conflict(Falco, flies)

### check 3 holds(Batsy, flying)

Clause 38, line 85:

?animal = Batsy, ?how = flying, ?any = ?C, `List0` = \[flying\], `Total0` = 1

- moves(Batsy, flying)
- every ?C for moves(Batsy, ?C): \[flying\]
- 1 = count(\[flying\])
- 1 = 1
- not conflict(Batsy, flies)

### check 3 holds(Opus, walking)

Clause 38, line 85:

?animal = Opus, ?how = walking, ?any = ?C, `List0` = \[walking\], `Total0` = 1

- moves(Opus, walking)
- every ?C for moves(Opus, ?C): \[walking\]
- 1 = count(\[walking\])
- 1 = 1
- not conflict(Opus, flies)

## Derived facts

### question 1(?D, ?E)

- question 1(Tweety, flies)
- question 1(Batsy, has wings)
- question 1(Mythic, flies)

### conflict(?D, ?E)

- conflict(Tweety, flies)
- conflict(Batsy, has wings)
- conflict(Mythic, flies)

### evidence(?D, ?E, ?F)

- evidence(Tweety, flies, yes)
- evidence(Tweety, has wings, yes)
- evidence(Tweety, flies, no)
- evidence(Falco, flies, yes)
- evidence(Falco, has wings, yes)
- evidence(Opus, flies, no)
- evidence(Batsy, has wings, no)
- evidence(Batsy, flies, yes)
- evidence(Batsy, has wings, yes)
- evidence(Nemo, swims, yes)
- evidence(Nemo, has wings, no)
- evidence(Mythic, flies, yes)
- evidence(Mythic, has wings, yes)
- evidence(Mythic, flies, no)

### question 2(?D, ?E, ?F)

- question 2(Tweety, has wings, yes)
- question 2(Falco, flies, yes)
- question 2(Falco, has wings, yes)
- question 2(Opus, flies, no)
- question 2(Batsy, flies, yes)
- question 2(Nemo, swims, yes)
- question 2(Nemo, has wings, no)
- question 2(Mythic, has wings, yes)

### safely(?D, ?E, ?F)

- safely(Tweety, has wings, yes)
- safely(Falco, flies, yes)
- safely(Falco, has wings, yes)
- safely(Opus, flies, no)
- safely(Batsy, flies, yes)
- safely(Nemo, swims, yes)
- safely(Nemo, has wings, no)
- safely(Mythic, has wings, yes)

### question 3(?D, ?E)

- question 3(Falco, flying)
- question 3(Batsy, flying)
- question 3(Opus, walking)

### moves(?D, ?E)

- moves(Falco, flying)
- moves(Batsy, flying)
- moves(Opus, walking)

### check 1 holds(?D, ?E, ?F)

- check 1 holds(Tweety, has wings, yes)
- check 1 holds(Falco, flies, yes)
- check 1 holds(Falco, has wings, yes)
- check 1 holds(Opus, flies, no)
- check 1 holds(Batsy, flies, yes)
- check 1 holds(Nemo, swims, yes)
- check 1 holds(Nemo, has wings, no)
- check 1 holds(Mythic, has wings, yes)

### check 1 fails(?D, ?E, ?F)

No answers.

### check 2 holds(?D, ?E)

- check 2 holds(Tweety, flies)
- check 2 holds(Batsy, has wings)
- check 2 holds(Mythic, flies)

### check 2 fails(?D, ?E)

No answers.

### check 3 holds(?D, ?E)

- check 3 holds(Falco, flying)
- check 3 holds(Batsy, flying)
- check 3 holds(Opus, walking)

### check 3 fails(?D, ?E)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Tweety, flies)
- question 1(Batsy, has wings)
- question 1(Mythic, flies)

### conflict(?C, ?D)

- conflict(Tweety, flies)
- conflict(Batsy, has wings)
- conflict(Mythic, flies)

### evidence(?E, ?F, yes)

- evidence(Tweety, flies, yes)
- evidence(Tweety, has wings, yes)
- evidence(Falco, flies, yes)
- evidence(Falco, has wings, yes)
- evidence(Batsy, flies, yes)
- evidence(Batsy, has wings, yes)
- evidence(Nemo, swims, yes)
- evidence(Mythic, flies, yes)
- evidence(Mythic, has wings, yes)

### evidence(Tweety, flies, no)

Yes.

### evidence(Tweety, has wings, no)

No.

### evidence(Falco, flies, no)

No.

### evidence(Falco, has wings, no)

No.

### evidence(Batsy, flies, no)

No.

### evidence(Batsy, has wings, no)

Yes.

### evidence(Nemo, swims, no)

No.

### evidence(Mythic, flies, no)

Yes.

### evidence(Mythic, has wings, no)

No.

### question 2(?G, ?H, ?I)

- question 2(Tweety, has wings, yes)
- question 2(Falco, flies, yes)
- question 2(Falco, has wings, yes)
- question 2(Opus, flies, no)
- question 2(Batsy, flies, yes)
- question 2(Nemo, swims, yes)
- question 2(Nemo, has wings, no)
- question 2(Mythic, has wings, yes)

### safely(?J, ?K, ?L)

- safely(Tweety, has wings, yes)
- safely(Falco, flies, yes)
- safely(Falco, has wings, yes)
- safely(Opus, flies, no)
- safely(Batsy, flies, yes)
- safely(Nemo, swims, yes)
- safely(Nemo, has wings, no)
- safely(Mythic, has wings, yes)

### evidence(?M, ?N, ?O)

- evidence(Tweety, flies, yes)
- evidence(Tweety, has wings, yes)
- evidence(Tweety, flies, no)
- evidence(Falco, flies, yes)
- evidence(Falco, has wings, yes)
- evidence(Opus, flies, no)
- evidence(Batsy, has wings, no)
- evidence(Batsy, flies, yes)
- evidence(Batsy, has wings, yes)
- evidence(Nemo, swims, yes)
- evidence(Nemo, has wings, no)
- evidence(Mythic, flies, yes)
- evidence(Mythic, has wings, yes)
- evidence(Mythic, flies, no)

### conflict(Tweety, flies)

Yes.

### conflict(Tweety, has wings)

No.

### conflict(Falco, flies)

No.

### conflict(Falco, has wings)

No.

### conflict(Opus, flies)

No.

### conflict(Batsy, has wings)

Yes.

### conflict(Batsy, flies)

No.

### conflict(Nemo, swims)

No.

### conflict(Nemo, has wings)

No.

### conflict(Mythic, flies)

Yes.

### conflict(Mythic, has wings)

No.

### question 3(?P, ?Q)

- question 3(Falco, flying)
- question 3(Batsy, flying)
- question 3(Opus, walking)

### moves(?R, ?S)

- moves(Falco, flying)
- moves(Batsy, flying)
- moves(Opus, walking)

### safely(?T, flies, yes)

- safely(Falco, flies, yes)
- safely(Batsy, flies, yes)

### safely(?U, flies, no)

- safely(Opus, flies, no)

### check 1 holds(?V, ?W, ?X)

- check 1 holds(Tweety, has wings, yes)
- check 1 holds(Falco, flies, yes)
- check 1 holds(Falco, has wings, yes)
- check 1 holds(Opus, flies, no)
- check 1 holds(Batsy, flies, yes)
- check 1 holds(Nemo, swims, yes)
- check 1 holds(Nemo, has wings, no)
- check 1 holds(Mythic, has wings, yes)

### evidence(Tweety, has wings, ?Y)

- evidence(Tweety, has wings, yes)

### md:count(\[yes\], ?Z)

- md:count(\[yes\], 1)

### evidence(Falco, flies, ?Y)

- evidence(Falco, flies, yes)

### evidence(Falco, has wings, ?Y)

- evidence(Falco, has wings, yes)

### evidence(Opus, flies, ?Y)

- evidence(Opus, flies, no)

### md:count(\[no\], ?Z)

- md:count(\[no\], 1)

### evidence(Batsy, flies, ?Y)

- evidence(Batsy, flies, yes)

### evidence(Nemo, swims, ?Y)

- evidence(Nemo, swims, yes)

### evidence(Nemo, has wings, ?Y)

- evidence(Nemo, has wings, no)

### evidence(Mythic, has wings, ?Y)

- evidence(Mythic, has wings, yes)

### check 1 fails(?A1, ?B1, ?C1)

No answers.

### check 1 holds(Tweety, has wings, yes)

Yes.

### check 1 holds(Falco, flies, yes)

Yes.

### check 1 holds(Falco, has wings, yes)

Yes.

### check 1 holds(Opus, flies, no)

Yes.

### check 1 holds(Batsy, flies, yes)

Yes.

### check 1 holds(Nemo, swims, yes)

Yes.

### check 1 holds(Nemo, has wings, no)

Yes.

### check 1 holds(Mythic, has wings, yes)

Yes.

### check 2 holds(?D1, ?E1)

- check 2 holds(Tweety, flies)
- check 2 holds(Batsy, has wings)
- check 2 holds(Mythic, flies)

### evidence(Tweety, flies, ?F1)

- evidence(Tweety, flies, yes)
- evidence(Tweety, flies, no)

### md:count(\[no, yes\], ?G1)

- md:count(\[no, yes\], 2)

### evidence(Batsy, has wings, ?F1)

- evidence(Batsy, has wings, no)
- evidence(Batsy, has wings, yes)

### evidence(Mythic, flies, ?F1)

- evidence(Mythic, flies, yes)
- evidence(Mythic, flies, no)

### check 2 fails(?H1, ?I1)

No answers.

### check 2 holds(Tweety, flies)

Yes.

### check 2 holds(Batsy, has wings)

Yes.

### check 2 holds(Mythic, flies)

Yes.

### check 3 holds(?J1, ?K1)

- check 3 holds(Falco, flying)
- check 3 holds(Batsy, flying)
- check 3 holds(Opus, walking)

### moves(Falco, ?L1)

- moves(Falco, flying)

### md:count(\[flying\], ?M1)

- md:count(\[flying\], 1)

### moves(Batsy, ?L1)

- moves(Batsy, flying)

### moves(Opus, ?L1)

- moves(Opus, walking)

### md:count(\[walking\], ?M1)

- md:count(\[walking\], 1)

### check 3 fails(?N1, ?O1)

No answers.

### check 3 holds(Falco, flying)

Yes.

### check 3 holds(Batsy, flying)

Yes.

### check 3 holds(Opus, walking)

Yes.

### safely(Falco, flies, yes)

Yes.

### safely(Tweety, has wings, yes)

Yes.

### moves(Opus, walking)

Yes.

### moves(Batsy, flying)

Yes.

### moves(Tweety, walking)

No.

### safely(Nemo, flies, no)

No.
