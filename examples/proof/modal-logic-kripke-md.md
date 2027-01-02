# Proof in Logic Markdown

## Answers

### necessary(w0, ?word)

- necessary(w0, clear)

### possible(w0, ?word)

- possible(w0, clear)
- possible(w0, repaired)

### possible(w1, ?word)

- possible(w1, clear)

### reachable(w0, ?word)

- reachable(w0, clear)
- reachable(w0, repaired)

## Check results

### necessary(?place, ?word)

- [x] necessary(w0, clear)
- [x] necessary(w1, clear)
- [x] necessary(w2, clear)
- [x] necessary(w2, repaired)
- [x] necessary(w3, clear)

### possible(?place, ?word)

- [x] possible(w0, clear)
- [x] possible(w0, repaired)
- [x] possible(w1, clear)
- [x] possible(w2, clear)
- [x] possible(w2, repaired)
- [x] possible(w3, clear)

## Steps

### question 1(clear)

Clause 18, line 59:

?word = clear

- necessary(w0, clear)

### necessary(w0, clear)

Clause 16, line 44:

?place = w0, ?word = clear

- place(w0)
- word(clear)
- not avoidable(w0, clear)

### place(w0)

Clause 13, line 27:

?from = w0, ?to = w1

- road(w0, w1)

### necessary(w1, clear)

Clause 16, line 44:

?place = w1, ?word = clear

- place(w1)
- word(clear)
- not avoidable(w1, clear)

### place(w1)

Clause 13, line 27:

?from = w1, ?to = w1

- road(w1, w1)

### necessary(w2, clear)

Clause 16, line 44:

?place = w2, ?word = clear

- place(w2)
- word(clear)
- not avoidable(w2, clear)

### place(w2)

Clause 13, line 27:

?from = w2, ?to = w2

- road(w2, w2)

### necessary(w2, repaired)

Clause 16, line 44:

?place = w2, ?word = repaired

- place(w2)
- word(repaired)
- not avoidable(w2, repaired)

### necessary(w3, clear)

Clause 16, line 44:

?place = w3, ?word = clear

- place(w3)
- word(clear)
- not avoidable(w3, clear)

### place(w3)

Clause 13, line 27:

?from = w3, ?to = w3

- road(w3, w3)

### avoidable(w0, repaired)

Clause 15, line 38:

?place = w0, ?next = w1, ?word = repaired

- road(w0, w1)
- word(repaired)
- not is(w1, repaired)

### avoidable(w1, repaired)

Clause 15, line 38:

?place = w1, ?next = w1, ?word = repaired

- road(w1, w1)
- word(repaired)
- not is(w1, repaired)

### avoidable(w3, repaired)

Clause 15, line 38:

?place = w3, ?next = w3, ?word = repaired

- road(w3, w3)
- word(repaired)
- not is(w3, repaired)

### question 2(clear)

Clause 20, line 60:

?word = clear

- possible(w0, clear)

### possible(w0, clear)

Clause 14, line 31:

?place = w0, ?next = w1, ?word = clear

- road(w0, w1)
- is(w1, clear)

### question 2(repaired)

Clause 20, line 60:

?word = repaired

- possible(w0, repaired)

### possible(w0, repaired)

Clause 14, line 31:

?place = w0, ?next = w2, ?word = repaired

- road(w0, w2)
- is(w2, repaired)

### possible(w1, clear)

Clause 14, line 31:

?place = w1, ?next = w1, ?word = clear

- road(w1, w1)
- is(w1, clear)

### possible(w2, clear)

Clause 14, line 31:

?place = w2, ?next = w2, ?word = clear

- road(w2, w2)
- is(w2, clear)

### possible(w2, repaired)

Clause 14, line 31:

?place = w2, ?next = w2, ?word = repaired

- road(w2, w2)
- is(w2, repaired)

### possible(w3, clear)

Clause 14, line 31:

?place = w3, ?next = w3, ?word = clear

- road(w3, w3)
- is(w3, clear)

### question 3(clear)

Clause 22, line 61:

?word = clear

- possible(w1, clear)

### question 4(clear)

Clause 24, line 62:

?word = clear

- reachable(w0, clear)

### reachable(w0, clear)

Clause 17, line 52:

?place = w0, ?next = w1, ?word = clear

- road(w0, w1)
- necessary(w1, clear)

### question 4(repaired)

Clause 24, line 62:

?word = repaired

- reachable(w0, repaired)

### reachable(w0, repaired)

Clause 17, line 52:

?place = w0, ?next = w2, ?word = repaired

- road(w0, w2)
- necessary(w2, repaired)

### reachable(w1, clear)

Clause 17, line 52:

?place = w1, ?next = w1, ?word = clear

- road(w1, w1)
- necessary(w1, clear)

### reachable(w2, clear)

Clause 17, line 52:

?place = w2, ?next = w2, ?word = clear

- road(w2, w2)
- necessary(w2, clear)

### reachable(w2, repaired)

Clause 17, line 52:

?place = w2, ?next = w2, ?word = repaired

- road(w2, w2)
- necessary(w2, repaired)

### reachable(w3, clear)

Clause 17, line 52:

?place = w3, ?next = w3, ?word = clear

- road(w3, w3)
- necessary(w3, clear)

### check 1 holds(w0, clear)

Clause 26, line 68:

?place = w0, ?word = clear, `List0` = "\[\]", `Total0` = 0

- necessary(w0, clear)
- possible(w0, clear)
- every "\[\]" for avoidable(w0, clear): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(w1, clear)

Clause 26, line 68:

?place = w1, ?word = clear, `List0` = "\[\]", `Total0` = 0

- necessary(w1, clear)
- possible(w1, clear)
- every "\[\]" for avoidable(w1, clear): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(w2, clear)

Clause 26, line 68:

?place = w2, ?word = clear, `List0` = "\[\]", `Total0` = 0

- necessary(w2, clear)
- possible(w2, clear)
- every "\[\]" for avoidable(w2, clear): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(w2, repaired)

Clause 26, line 68:

?place = w2, ?word = repaired, `List0` = "\[\]", `Total0` = 0

- necessary(w2, repaired)
- possible(w2, repaired)
- every "\[\]" for avoidable(w2, repaired): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(w3, clear)

Clause 26, line 68:

?place = w3, ?word = clear, `List0` = "\[\]", `Total0` = 0

- necessary(w3, clear)
- possible(w3, clear)
- every "\[\]" for avoidable(w3, clear): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(w0, clear)

Clause 30, line 73:

?place = w0, ?word = clear, ?next = w1

- possible(w0, clear)
- road(w0, w1)
- is(w1, clear)

### check 2 holds(w0, repaired)

Clause 30, line 73:

?place = w0, ?word = repaired, ?next = w2

- possible(w0, repaired)
- road(w0, w2)
- is(w2, repaired)

### check 2 holds(w1, clear)

Clause 30, line 73:

?place = w1, ?word = clear, ?next = w1

- possible(w1, clear)
- road(w1, w1)
- is(w1, clear)

### check 2 holds(w2, clear)

Clause 30, line 73:

?place = w2, ?word = clear, ?next = w2

- possible(w2, clear)
- road(w2, w2)
- is(w2, clear)

### check 2 holds(w2, repaired)

Clause 30, line 73:

?place = w2, ?word = repaired, ?next = w2

- possible(w2, repaired)
- road(w2, w2)
- is(w2, repaired)

### check 2 holds(w3, clear)

Clause 30, line 73:

?place = w3, ?word = clear, ?next = w3

- possible(w3, clear)
- road(w3, w3)
- is(w3, clear)

## Derived facts

### question 1(?A)

- question 1(clear)

### necessary(?A, ?B)

- necessary(w0, clear)
- necessary(w1, clear)
- necessary(w2, clear)
- necessary(w2, repaired)
- necessary(w3, clear)

### place(?A)

- place(w0)
- place(w1)
- place(w2)
- place(w3)

### avoidable(?A, ?B)

- avoidable(w0, repaired)
- avoidable(w1, repaired)
- avoidable(w3, repaired)

### question 2(?A)

- question 2(clear)
- question 2(repaired)

### possible(?A, ?B)

- possible(w0, clear)
- possible(w0, repaired)
- possible(w1, clear)
- possible(w2, clear)
- possible(w2, repaired)
- possible(w3, clear)

### question 3(?A)

- question 3(clear)

### question 4(?A)

- question 4(clear)
- question 4(repaired)

### reachable(?A, ?B)

- reachable(w0, clear)
- reachable(w0, repaired)
- reachable(w1, clear)
- reachable(w2, clear)
- reachable(w2, repaired)
- reachable(w3, clear)

### check 1 holds(?A, ?B)

- check 1 holds(w0, clear)
- check 1 holds(w1, clear)
- check 1 holds(w2, clear)
- check 1 holds(w2, repaired)
- check 1 holds(w3, clear)

### check 1 fails(?A, ?B)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds(w0, clear)
- check 2 holds(w0, repaired)
- check 2 holds(w1, clear)
- check 2 holds(w2, clear)
- check 2 holds(w2, repaired)
- check 2 holds(w3, clear)

### check 2 fails(?A, ?B)

No answers.

## Calls

### question 1(?A)

- question 1(clear)

### necessary(w0, ?B)

- necessary(w0, clear)

### place(?C)

- place(w0)
- place(w1)
- place(w2)
- place(w3)

### avoidable(w0, clear)

No.

### avoidable(w0, repaired)

Yes.

### avoidable(w1, clear)

No.

### avoidable(w1, repaired)

Yes.

### avoidable(w2, clear)

No.

### avoidable(w2, repaired)

No.

### avoidable(w3, clear)

No.

### avoidable(w3, repaired)

Yes.

### question 2(?D)

- question 2(clear)
- question 2(repaired)

### possible(w0, ?E)

- possible(w0, clear)
- possible(w0, repaired)

### question 3(?F)

- question 3(clear)

### possible(w1, ?G)

- possible(w1, clear)

### question 4(?H)

- question 4(clear)
- question 4(repaired)

### reachable(w0, ?I)

- reachable(w0, clear)
- reachable(w0, repaired)

### necessary(w1, ?J)

- necessary(w1, clear)

### necessary(w2, ?J)

- necessary(w2, clear)
- necessary(w2, repaired)

### necessary(w3, ?J)

- necessary(w3, clear)

### check 1 holds(?K, ?L)

- check 1 holds(w0, clear)
- check 1 holds(w1, clear)
- check 1 holds(w2, clear)
- check 1 holds(w2, repaired)
- check 1 holds(w3, clear)

### necessary(?M, ?N)

- necessary(w0, clear)
- necessary(w1, clear)
- necessary(w2, clear)
- necessary(w2, repaired)
- necessary(w3, clear)

### possible(w0, clear)

Yes.

### md:count("\[\]", ?O)

- md:count("\[\]", 0)

### possible(w1, clear)

Yes.

### possible(w2, clear)

Yes.

### possible(w2, repaired)

Yes.

### possible(w3, clear)

Yes.

### check 1 fails(?P, ?Q)

No answers.

### check 1 holds(w0, clear)

Yes.

### check 1 holds(w1, clear)

Yes.

### check 1 holds(w2, clear)

Yes.

### check 1 holds(w2, repaired)

Yes.

### check 1 holds(w3, clear)

Yes.

### check 2 holds(?R, ?S)

- check 2 holds(w0, clear)
- check 2 holds(w0, repaired)
- check 2 holds(w1, clear)
- check 2 holds(w2, clear)
- check 2 holds(w2, repaired)
- check 2 holds(w3, clear)

### possible(?T, ?U)

- possible(w0, clear)
- possible(w0, repaired)
- possible(w1, clear)
- possible(w2, clear)
- possible(w2, repaired)
- possible(w3, clear)

### check 2 fails(?V, ?W)

No answers.

### check 2 holds(w0, clear)

Yes.

### check 2 holds(w0, repaired)

Yes.

### check 2 holds(w1, clear)

Yes.

### check 2 holds(w2, clear)

Yes.

### check 2 holds(w2, repaired)

Yes.

### check 2 holds(w3, clear)

Yes.

### necessary(w0, clear)

Yes.

### possible(w0, repaired)

Yes.

### necessary(w0, repaired)

No.

### possible(w1, repaired)

No.

### reachable(w0, repaired)

Yes.
