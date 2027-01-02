# Proof in Logic Markdown

## Answers

### grandparent(?old, ?young)

- grandparent([Alice], [Carol])

### child(?child, ?parent)

- child([Bob], [Alice])
- child([Carol], [Bob])

## Check results

### grandparent(?old, ?young)

- [x] grandparent([Alice], [Carol])

### child(?child, ?parent)

- [x] child([Bob], [Alice])
- [x] child([Carol], [Bob])

## Steps

### question 1([Alice], [Carol])

Clause 5, line 29:

?old = [Alice], ?young = [Carol]

- grandparent([Alice], [Carol])

### grandparent([Alice], [Carol])

Clause 3, line 16:

?old = [Alice], ?between = [Bob], ?young = [Carol]

- parent([Alice], [Bob])
- parent([Bob], [Carol])

### question 2([Bob], [Alice])

Clause 7, line 30:

?child = [Bob], ?parent = [Alice]

- child([Bob], [Alice])

### child([Bob], [Alice])

Clause 4, line 23:

?parent = [Alice], ?child = [Bob]

- parent([Alice], [Bob])

### question 2([Carol], [Bob])

Clause 7, line 30:

?child = [Carol], ?parent = [Bob]

- child([Carol], [Bob])

### child([Carol], [Bob])

Clause 4, line 23:

?parent = [Bob], ?child = [Carol]

- parent([Bob], [Carol])

### check 1 holds([Alice], [Carol])

Clause 9, line 36:

?old = [Alice], ?young = [Carol], ?between = [Bob]

- grandparent([Alice], [Carol])
- child([Carol], [Bob])
- child([Bob], [Alice])

### check 2 holds([Bob], [Alice])

Clause 13, line 43:

?child = [Bob], ?parent = [Alice], ?a = ?A, ?b = ?B, `List0` = \[\[[Bob], [Alice]\], \[[Carol], [Bob]\]\], `Total0` = 2, ?c = ?C, ?d = ?D, `List1` = \[\[[Alice], [Bob]\], \[[Bob], [Carol]\]\]

- child([Bob], [Alice])
- parent([Alice], [Bob])
- every \[?A, ?B\] for child(?A, ?B): \[\[[Bob], [Alice]\], \[[Carol], [Bob]\]\]
- 2 = count(\[\[[Bob], [Alice]\], \[[Carol], [Bob]\]\])
- every \[?C, ?D\] for parent(?C, ?D): \[\[[Alice], [Bob]\], \[[Bob], [Carol]\]\]
- 2 = count(\[\[[Alice], [Bob]\], \[[Bob], [Carol]\]\])

### check 2 holds([Carol], [Bob])

Clause 13, line 43:

?child = [Carol], ?parent = [Bob], ?a = ?A, ?b = ?B, `List0` = \[\[[Bob], [Alice]\], \[[Carol], [Bob]\]\], `Total0` = 2, ?c = ?C, ?d = ?D, `List1` = \[\[[Alice], [Bob]\], \[[Bob], [Carol]\]\]

- child([Carol], [Bob])
- parent([Bob], [Carol])
- every \[?A, ?B\] for child(?A, ?B): \[\[[Bob], [Alice]\], \[[Carol], [Bob]\]\]
- 2 = count(\[\[[Bob], [Alice]\], \[[Carol], [Bob]\]\])
- every \[?C, ?D\] for parent(?C, ?D): \[\[[Alice], [Bob]\], \[[Bob], [Carol]\]\]
- 2 = count(\[\[[Alice], [Bob]\], \[[Bob], [Carol]\]\])

## Derived facts

### question 1(?E, ?F)

- question 1([Alice], [Carol])

### grandparent(?E, ?F)

- grandparent([Alice], [Carol])

### question 2(?E, ?F)

- question 2([Bob], [Alice])
- question 2([Carol], [Bob])

### child(?E, ?F)

- child([Bob], [Alice])
- child([Carol], [Bob])

### check 1 holds(?E, ?F)

- check 1 holds([Alice], [Carol])

### check 1 fails(?E, ?F)

No answers.

### check 2 holds(?E, ?F)

- check 2 holds([Bob], [Alice])
- check 2 holds([Carol], [Bob])

### check 2 fails(?E, ?F)

No answers.

## Calls

### question 1(?A, ?B)

- question 1([Alice], [Carol])

### grandparent(?C, ?D)

- grandparent([Alice], [Carol])

### question 2(?E, ?F)

- question 2([Bob], [Alice])
- question 2([Carol], [Bob])

### child(?G, ?H)

- child([Bob], [Alice])
- child([Carol], [Bob])

### check 1 holds(?I, ?J)

- check 1 holds([Alice], [Carol])

### child([Carol], ?K)

- child([Carol], [Bob])

### child([Bob], [Alice])

Yes.

### check 1 fails(?L, ?M)

No answers.

### check 1 holds([Alice], [Carol])

Yes.

### check 2 holds(?N, ?O)

- check 2 holds([Bob], [Alice])
- check 2 holds([Carol], [Bob])

### md:count(\[\[[Bob], [Alice]\], \[[Carol], [Bob]\]\], ?P)

- md:count(\[\[[Bob], [Alice]\], \[[Carol], [Bob]\]\], 2)

### md:count(\[\[[Alice], [Bob]\], \[[Bob], [Carol]\]\], 2)

Yes.

### check 2 fails(?Q, ?R)

No answers.

### check 2 holds([Bob], [Alice])

Yes.

### check 2 holds([Carol], [Bob])

Yes.

### grandparent([Alice], [Carol])

Yes.

### child([Carol], [Bob])

Yes.

[Alice]: http://example.org/property-paths#alice
[Carol]: http://example.org/property-paths#carol
[Bob]: http://example.org/property-paths#bob
