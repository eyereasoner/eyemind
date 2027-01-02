# Proof in Logic Markdown

## Answers

### means(?name, ?meaning)

- means(plain, \[scene, ranger, \[spots, child\]\])
- means(ambiguous, \[scene, ranger, \[using, binoculars, \[spots, child\]\]\])
- means(ambiguous, \[scene, ranger, \[spots, \[child, with, binoculars\]\]\])

### clear(?name)

- clear(plain)

## Check results

### means(?name, (scene, ?who, ?action))

- [x] means(plain, \[scene, ranger, \[spots, child\]\])
- [x] means(ambiguous, \[scene, ranger, \[using, binoculars, \[spots, child\]\]\])
- [x] means(ambiguous, \[scene, ranger, \[spots, \[child, with, binoculars\]\]\])

### clear(?name)

- [x] clear(plain)

## Steps

### question 1(plain, \[scene, ranger, \[spots, child\]\])

Clause 12, line 53:

?name = plain, ?meaning = \[scene, ranger, \[spots, child\]\]

- means(plain, \[scene, ranger, \[spots, child\]\])

### means(plain, \[scene, ranger, \[spots, child\]\])

Clause 8, line 28:

?name = plain, ?who = ranger, ?whom = child

- start(plain, ranger, child, "\[\]")

### start(plain, ranger, child, "\[\]")

Clause 7, line 22:

?name = plain, ?who = ranger, ?whom = child, ?rest = "\[\]"

- said(plain, \[the, ranger, spots, the, child\])
- person(ranger)
- person(child)

### question 1(ambiguous, \[scene, ranger, \[using, binoculars, \[spots, child\]\]\])

Clause 12, line 53:

?name = ambiguous, ?meaning = \[scene, ranger, \[using, binoculars, \[spots, child\]\]\]

- means(ambiguous, \[scene, ranger, \[using, binoculars, \[spots, child\]\]\])

### means(ambiguous, \[scene, ranger, \[using, binoculars, \[spots, child\]\]\])

Clause 9, line 34:

?name = ambiguous, ?who = ranger, ?whom = child, ?what = binoculars

- start(ambiguous, ranger, child, \[with, the, binoculars\])
- thing(binoculars)

### start(ambiguous, ranger, child, \[with, the, binoculars\])

Clause 7, line 22:

?name = ambiguous, ?who = ranger, ?whom = child, ?rest = \[with, the, binoculars\]

- said(ambiguous, \[the, ranger, spots, the, child, with, the, binoculars\])
- person(ranger)
- person(child)

### question 1(ambiguous, \[scene, ranger, \[spots, \[child, with, binoculars\]\]\])

Clause 12, line 53:

?name = ambiguous, ?meaning = \[scene, ranger, \[spots, \[child, with, binoculars\]\]\]

- means(ambiguous, \[scene, ranger, \[spots, \[child, with, binoculars\]\]\])

### means(ambiguous, \[scene, ranger, \[spots, \[child, with, binoculars\]\]\])

Clause 10, line 41:

?name = ambiguous, ?who = ranger, ?whom = child, ?what = binoculars

- start(ambiguous, ranger, child, \[with, the, binoculars\])
- thing(binoculars)

### start(incomplete, ranger, child, \[with, the\])

Clause 7, line 22:

?name = incomplete, ?who = ranger, ?whom = child, ?rest = \[with, the\]

- said(incomplete, \[the, ranger, spots, the, child, with, the\])
- person(ranger)
- person(child)

### question 2(plain)

Clause 14, line 54:

?name = plain

- clear(plain)

### clear(plain)

Clause 11, line 46:

?name = plain, ?words = \[the, ranger, spots, the, child\], ?meaning = ?A, `List0` = \[\[scene, ranger, \[spots, child\]\]\], `Total0` = 1

- said(plain, \[the, ranger, spots, the, child\])
- every ?A for means(plain, ?A): \[\[scene, ranger, \[spots, child\]\]\]
- 1 = count(\[\[scene, ranger, \[spots, child\]\]\])
- 1 = 1

### check 1 holds(plain, ranger, \[spots, child\])

Clause 16, line 60:

?name = plain, ?who = ranger, ?action = \[spots, child\], ?words = \[the, child\]

- means(plain, \[scene, ranger, \[spots, child\]\])
- said(plain, \[the, ranger, spots, the, child\])
- ranger = ranger
- child in \[the, child\]

### check 1 holds(ambiguous, ranger, \[using, binoculars, \[spots, child\]\])

Clause 16, line 60:

?name = ambiguous, ?who = ranger, ?action = \[using, binoculars, \[spots, child\]\], ?words = \[the, child, with, the, binoculars\]

- means(ambiguous, \[scene, ranger, \[using, binoculars, \[spots, child\]\]\])
- said(ambiguous, \[the, ranger, spots, the, child, with, the, binoculars\])
- ranger = ranger
- child in \[the, child, with, the, binoculars\]

### check 1 holds(ambiguous, ranger, \[spots, \[child, with, binoculars\]\])

Clause 16, line 60:

?name = ambiguous, ?who = ranger, ?action = \[spots, \[child, with, binoculars\]\], ?words = \[the, child, with, the, binoculars\]

- means(ambiguous, \[scene, ranger, \[spots, \[child, with, binoculars\]\]\])
- said(ambiguous, \[the, ranger, spots, the, child, with, the, binoculars\])
- ranger = ranger
- child in \[the, child, with, the, binoculars\]

### check 2 holds(plain)

Clause 20, line 66:

?name = plain, ?words = \[the, ranger, spots, the, child\]

- clear(plain)
- said(plain, \[the, ranger, spots, the, child\])
- with not in \[the, ranger, spots, the, child\]

## Derived facts

### question 1(?B, ?C)

- question 1(plain, \[scene, ranger, \[spots, child\]\])
- question 1(ambiguous, \[scene, ranger, \[using, binoculars, \[spots, child\]\]\])
- question 1(ambiguous, \[scene, ranger, \[spots, \[child, with, binoculars\]\]\])

### means(?B, ?C)

- means(plain, \[scene, ranger, \[spots, child\]\])
- means(ambiguous, \[scene, ranger, \[using, binoculars, \[spots, child\]\]\])
- means(ambiguous, \[scene, ranger, \[spots, \[child, with, binoculars\]\]\])

### start(?B, ?C, ?D, ?E)

- start(ambiguous, ranger, child, \[with, the, binoculars\])
- start(plain, ranger, child, "\[\]")
- start(incomplete, ranger, child, \[with, the\])

### question 2(?B)

- question 2(plain)

### clear(?B)

- clear(plain)

### check 1 holds(?B, ?C, ?D)

- check 1 holds(plain, ranger, \[spots, child\])
- check 1 holds(ambiguous, ranger, \[using, binoculars, \[spots, child\]\])
- check 1 holds(ambiguous, ranger, \[spots, \[child, with, binoculars\]\])

### check 1 fails(?B, ?C, ?D)

No answers.

### check 2 holds(?B)

- check 2 holds(plain)

### check 2 fails(?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(plain, \[scene, ranger, \[spots, child\]\])
- question 1(ambiguous, \[scene, ranger, \[using, binoculars, \[spots, child\]\]\])
- question 1(ambiguous, \[scene, ranger, \[spots, \[child, with, binoculars\]\]\])

### means(?C, ?D)

- means(plain, \[scene, ranger, \[spots, child\]\])
- means(ambiguous, \[scene, ranger, \[using, binoculars, \[spots, child\]\]\])
- means(ambiguous, \[scene, ranger, \[spots, \[child, with, binoculars\]\]\])

### start(?E, ?F, ?G, "\[\]")

- start(plain, ranger, child, "\[\]")

### start(?H, ?I, ?J, \[with, the, ?K\])

- start(ambiguous, ranger, child, \[with, the, binoculars\])

### question 2(?L)

- question 2(plain)

### clear(?M)

- clear(plain)

### means(ambiguous, ?N)

- means(ambiguous, \[scene, ranger, \[using, binoculars, \[spots, child\]\]\])
- means(ambiguous, \[scene, ranger, \[spots, \[child, with, binoculars\]\]\])

### md:count(\[\[scene, ranger, \[spots, \[child, with, binoculars\]\]\], \[scene, ranger, \[using, binoculars, \[spots, child\]\]\]\], ?O)

- md:count(\[\[scene, ranger, \[spots, \[child, with, binoculars\]\]\], \[scene, ranger, \[using, binoculars, \[spots, child\]\]\]\], 2)

### means(plain, ?N)

- means(plain, \[scene, ranger, \[spots, child\]\])

### md:count(\[\[scene, ranger, \[spots, child\]\]\], ?O)

- md:count(\[\[scene, ranger, \[spots, child\]\]\], 1)

### means(incomplete, ?N)

No answers.

### md:count("\[\]", ?O)

- md:count("\[\]", 0)

### check 1 holds(?P, ?Q, ?R)

- check 1 holds(plain, ranger, \[spots, child\])
- check 1 holds(ambiguous, ranger, \[using, binoculars, \[spots, child\]\])
- check 1 holds(ambiguous, ranger, \[spots, \[child, with, binoculars\]\])

### means(?S, \[scene, ?T, ?U\])

- means(plain, \[scene, ranger, \[spots, child\]\])
- means(ambiguous, \[scene, ranger, \[using, binoculars, \[spots, child\]\]\])
- means(ambiguous, \[scene, ranger, \[spots, \[child, with, binoculars\]\]\])

### md:in(child, \[the, child\])

Yes.

### md:list(\[the, child\])

Yes.

### md:member(child, \[the, child\])

Yes.

### md:member(child, \[child\])

Yes.

### md:member(child, "\[\]")

No.

### md:in(child, \[the, child, with, the, binoculars\])

Yes.

### md:list(\[the, child, with, the, binoculars\])

Yes.

### md:member(child, \[the, child, with, the, binoculars\])

Yes.

### md:member(child, \[child, with, the, binoculars\])

Yes.

### md:member(child, \[with, the, binoculars\])

No.

### md:member(child, \[the, binoculars\])

No.

### md:member(child, \[binoculars\])

No.

### check 1 fails(?V, ?W, ?X)

No answers.

### check 1 holds(plain, ranger, \[spots, child\])

Yes.

### check 1 holds(ambiguous, ranger, \[using, binoculars, \[spots, child\]\])

Yes.

### check 1 holds(ambiguous, ranger, \[spots, \[child, with, binoculars\]\])

Yes.

### check 2 holds(?Y)

- check 2 holds(plain)

### md:in(with, \[the, ranger, spots, the, child\])

No.

### md:list(\[the, ranger, spots, the, child\])

Yes.

### md:member(with, \[the, ranger, spots, the, child\])

No.

### md:member(with, \[ranger, spots, the, child\])

No.

### md:member(with, \[spots, the, child\])

No.

### md:member(with, \[the, child\])

No.

### md:member(with, \[child\])

No.

### md:member(with, "\[\]")

No.

### check 2 fails(?Z)

No answers.

### check 2 holds(plain)

Yes.

### means(ambiguous, \[scene, ranger, \[using, binoculars, \[spots, child\]\]\])

Yes.

### means(ambiguous, \[scene, ranger, \[spots, \[child, with, binoculars\]\]\])

Yes.

### means(plain, \[scene, ranger, \[spots, child\]\])

Yes.

### clear(plain)

Yes.

### clear(ambiguous)

No.

### clear(incomplete)

No.
