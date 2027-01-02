# Proof in Logic Markdown

## Answers

### found(?note, ?statement)

- found(note1, \[page, title, \[hello, English\]\])
- found(note1, \[page, author, Ann\])

### true(?statement)

- true(\[page, language, English\])

### writer(?note, ?someone)

- writer(note1, some someone(note1))

## Check results

### found(?note, (?subject, ?property, ?value))

- [x] found(note1, \[page, title, \[hello, English\]\])
- [x] found(note1, \[page, author, Ann\])

### true((?subject, ?property, ?value))

- [x] true(\[page, language, English\])

### writer(?note, ?someone)

- [x] writer(note1, some someone(note1))

## Steps

### question 1(note1, \[page, title, \[hello, English\]\])

Clause 6, line 38:

?note = note1, ?statement = \[page, title, \[hello, English\]\]

- found(note1, \[page, title, \[hello, English\]\])

### found(note1, \[page, title, \[hello, English\]\])

Clause 3, line 18:

?note = note1, ?statements = \[\[page, title, \[hello, English\]\], \[page, author, Ann\]\], ?statement = \[page, title, \[hello, English\]\]

- quoted(note1, \[\[page, title, \[hello, English\]\], \[page, author, Ann\]\])
- \[page, title, \[hello, English\]\] in \[\[page, title, \[hello, English\]\], \[page, author, Ann\]\]

### question 1(note1, \[page, author, Ann\])

Clause 6, line 38:

?note = note1, ?statement = \[page, author, Ann\]

- found(note1, \[page, author, Ann\])

### found(note1, \[page, author, Ann\])

Clause 3, line 18:

?note = note1, ?statements = \[\[page, title, \[hello, English\]\], \[page, author, Ann\]\], ?statement = \[page, author, Ann\]

- quoted(note1, \[\[page, title, \[hello, English\]\], \[page, author, Ann\]\])
- \[page, author, Ann\] in \[\[page, title, \[hello, English\]\], \[page, author, Ann\]\]

### question 2(\[page, language, English\])

Clause 8, line 39:

?statement = \[page, language, English\]

- true(\[page, language, English\])

### true(\[page, language, English\])

Clause 4, line 25:

?subject = page, ?property = language, ?value = English

- stated(page, language, English)

### question 3(note1, some someone(note1))

Clause 10, line 40:

?note = note1, ?someone = some someone(note1)

- writer(note1, some someone(note1))

### writer(note1, some someone(note1))

Clause 5, line 31:

?note = note1, ?statements = \[\[page, title, \[hello, English\]\], \[page, author, Ann\]\], ?someone = some someone(note1)

- quoted(note1, \[\[page, title, \[hello, English\]\], \[page, author, Ann\]\])

### check 1 holds(note1, page, title, \[hello, English\])

Clause 12, line 44:

?note = note1, ?subject = page, ?property = title, ?value = \[hello, English\], ?statements = \[\[page, title, \[hello, English\]\], \[page, author, Ann\]\], `Length0` = 2, `List0` = "\[\]", `Total0` = 0

- found(note1, \[page, title, \[hello, English\]\])
- quoted(note1, \[\[page, title, \[hello, English\]\], \[page, author, Ann\]\])
- 2 = length(\[\[page, title, \[hello, English\]\], \[page, author, Ann\]\])
- 2 \>= 1
- every "\[\]" for true(\[page, title, \[hello, English\]\]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(note1, page, author, Ann)

Clause 12, line 44:

?note = note1, ?subject = page, ?property = author, ?value = Ann, ?statements = \[\[page, title, \[hello, English\]\], \[page, author, Ann\]\], `Length0` = 2, `List0` = "\[\]", `Total0` = 0

- found(note1, \[page, author, Ann\])
- quoted(note1, \[\[page, title, \[hello, English\]\], \[page, author, Ann\]\])
- 2 = length(\[\[page, title, \[hello, English\]\], \[page, author, Ann\]\])
- 2 \>= 1
- every "\[\]" for true(\[page, author, Ann\]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(page, language, English)

Clause 16, line 50:

?subject = page, ?property = language, ?value = English

- true(\[page, language, English\])
- stated(page, language, English)

### check 3 holds(note1, some someone(note1))

Clause 20, line 54:

?note = note1, ?someone = some someone(note1), ?statements = \[\[page, title, \[hello, English\]\], \[page, author, Ann\]\]

- writer(note1, some someone(note1))
- quoted(note1, \[\[page, title, \[hello, English\]\], \[page, author, Ann\]\])

## Derived facts

### question 1(?A, ?B)

- question 1(note1, \[page, title, \[hello, English\]\])
- question 1(note1, \[page, author, Ann\])

### found(?A, ?B)

- found(note1, \[page, title, \[hello, English\]\])
- found(note1, \[page, author, Ann\])

### question 2(?A)

- question 2(\[page, language, English\])

### true(?A)

- true(\[page, language, English\])

### question 3(?A, ?B)

- question 3(note1, some someone(note1))

### writer(?A, ?B)

- writer(note1, some someone(note1))

### check 1 holds(?A, ?B, ?C, ?D)

- check 1 holds(note1, page, title, \[hello, English\])
- check 1 holds(note1, page, author, Ann)

### check 1 fails(?A, ?B, ?C, ?D)

No answers.

### check 2 holds(?A, ?B, ?C)

- check 2 holds(page, language, English)

### check 2 fails(?A, ?B, ?C)

No answers.

### check 3 holds(?A, ?B)

- check 3 holds(note1, some someone(note1))

### check 3 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(note1, \[page, title, \[hello, English\]\])
- question 1(note1, \[page, author, Ann\])

### found(?C, ?D)

- found(note1, \[page, title, \[hello, English\]\])
- found(note1, \[page, author, Ann\])

### md:in(?E, \[\[page, title, \[hello, English\]\], \[page, author, Ann\]\])

- md:in(\[page, title, \[hello, English\]\], \[\[page, title, \[hello, English\]\], \[page, author, Ann\]\])
- md:in(\[page, author, Ann\], \[\[page, title, \[hello, English\]\], \[page, author, Ann\]\])

### md:list(\[\[page, title, \[hello, English\]\], \[page, author, Ann\]\])

Yes.

### md:member(?F, \[\[page, title, \[hello, English\]\], \[page, author, Ann\]\])

- md:member(\[page, title, \[hello, English\]\], \[\[page, title, \[hello, English\]\], \[page, author, Ann\]\])
- md:member(\[page, author, Ann\], \[\[page, title, \[hello, English\]\], \[page, author, Ann\]\])

### md:member(?G, \[\[page, author, Ann\]\])

- md:member(\[page, author, Ann\], \[\[page, author, Ann\]\])

### md:member(?H, "\[\]")

No answers.

### question 2(?I)

- question 2(\[page, language, English\])

### true(?J)

- true(\[page, language, English\])

### question 3(?K, ?L)

- question 3(note1, some someone(note1))

### writer(?M, ?N)

- writer(note1, some someone(note1))

### check 1 holds(?O, ?P, ?Q, ?R)

- check 1 holds(note1, page, title, \[hello, English\])
- check 1 holds(note1, page, author, Ann)

### found(?S, \[?T, ?U, ?V\])

- found(note1, \[page, title, \[hello, English\]\])
- found(note1, \[page, author, Ann\])

### md:length(\[\[page, title, \[hello, English\]\], \[page, author, Ann\]\], ?W)

- md:length(\[\[page, title, \[hello, English\]\], \[page, author, Ann\]\], 2)

### true(\[page, title, \[hello, English\]\])

No.

### md:count("\[\]", ?X)

- md:count("\[\]", 0)

### true(\[page, author, Ann\])

No.

### check 1 fails(?Y, ?Z, ?A1, ?B1)

No answers.

### check 1 holds(note1, page, title, \[hello, English\])

Yes.

### check 1 holds(note1, page, author, Ann)

Yes.

### check 2 holds(?C1, ?D1, ?E1)

- check 2 holds(page, language, English)

### true(\[?F1, ?G1, ?H1\])

- true(\[page, language, English\])

### check 2 fails(?I1, ?J1, ?K1)

No answers.

### check 2 holds(page, language, English)

Yes.

### check 3 holds(?L1, ?M1)

- check 3 holds(note1, some someone(note1))

### check 3 fails(?N1, ?O1)

No answers.

### check 3 holds(note1, some someone(note1))

Yes.

### found(note1, \[page, title, \[hello, English\]\])

Yes.

### true(\[page, language, English\])

Yes.
