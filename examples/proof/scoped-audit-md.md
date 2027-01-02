# Proof in Logic Markdown

## Answers

### consented(?record, ?person)

- consented(approved, Alice)
- consented(archive, Bob)

### review(?record, ?person)

- review(incomplete, Bob)

## Check results

### review(?record, ?person)

- [x] review(incomplete, Bob)

## Steps

### question 1(approved, Alice)

Clause 7, line 31:

?record = approved, ?person = Alice

- consented(approved, Alice)

### consented(approved, Alice)

Clause 5, line 20:

?record = approved, ?person = Alice

- says(approved, Alice, consent, yes)

### question 1(archive, Bob)

Clause 7, line 31:

?record = archive, ?person = Bob

- consented(archive, Bob)

### consented(archive, Bob)

Clause 5, line 20:

?record = archive, ?person = Bob

- says(archive, Bob, consent, yes)

### question 2(incomplete, Bob)

Clause 9, line 32:

?record = incomplete, ?person = Bob

- review(incomplete, Bob)

### review(incomplete, Bob)

Clause 6, line 24:

?record = incomplete, ?person = Bob

- says(incomplete, Bob, role, editor)
- not consented(incomplete, Bob)

### check 1 holds(incomplete, Bob)

Clause 11, line 38:

?record = incomplete, ?person = Bob, `List0` = "\[\]", `Total0` = 0

- review(incomplete, Bob)
- says(incomplete, Bob, role, editor)
- every "\[\]" for says(incomplete, Bob, consent, yes): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?A, ?B)

- question 1(approved, Alice)
- question 1(archive, Bob)

### consented(?A, ?B)

- consented(approved, Alice)
- consented(archive, Bob)

### question 2(?A, ?B)

- question 2(incomplete, Bob)

### review(?A, ?B)

- review(incomplete, Bob)

### check 1 holds(?A, ?B)

- check 1 holds(incomplete, Bob)

### check 1 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(approved, Alice)
- question 1(archive, Bob)

### consented(?C, ?D)

- consented(approved, Alice)
- consented(archive, Bob)

### question 2(?E, ?F)

- question 2(incomplete, Bob)

### review(?G, ?H)

- review(incomplete, Bob)

### consented(approved, Alice)

Yes.

### consented(incomplete, Bob)

No.

### check 1 holds(?I, ?J)

- check 1 holds(incomplete, Bob)

### md:count("\[\]", ?K)

- md:count("\[\]", 0)

### check 1 fails(?L, ?M)

No answers.

### check 1 holds(incomplete, Bob)

Yes.

### review(incomplete, Bob)

Yes.

### review(approved, Alice)

No.
