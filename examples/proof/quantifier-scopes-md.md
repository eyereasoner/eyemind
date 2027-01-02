# Proof in Logic Markdown

## Answers

### credible(?source, ?who)

- credible(report, [someone](#watcher))

### greeted(?source, ?who)

No answers.

### unknown(?source)

- unknown(rumor)

## Check results

### unknown(?source)

- [x] unknown(rumor)

### credible(?source, ?who)

- [x] credible(report, [someone](#watcher))

## Steps

### question 1(report, [someone](#watcher))

Clause 7, line 36:

?source = report, ?who = [someone](#watcher)

- credible(report, [someone](#watcher))

### credible(report, [someone](#watcher))

Clause 4, line 19:

?source = report, ?who = [someone](#watcher)

- says(report, \[[someone](#watcher), saw, comet\])
- astronomer([someone](#watcher))

### question 3(rumor)

Clause 11, line 38:

?source = rumor

- unknown(rumor)

### unknown(rumor)

Clause 6, line 29:

?source = rumor, ?who = [someone](#waver), ?rest = \[waved, hello\]

- says(rumor, \[[someone](#waver), waved, hello\])
- not astronomer([someone](#waver))

### check 1 holds(rumor)

Clause 13, line 44:

?source = rumor, ?who = ?A, `List0` = "\[\]", `Total0` = 0, ?who_1 = ?B, `List1` = "\[\]", `Total1` = 0, ?a = ?C, `List2` = \[rumor\], `Total2` = 1, ?b = ?D, ?c = ?E, `List3` = \[\[report, [someone](#watcher)\]\], `Total3` = 1, ?d = ?F, ?e = ?G, `List4` = \[\[report, \[[someone](#watcher), saw, comet\]\], \[rumor, \[[someone](#waver), waved, hello\]\]\], `Total4` = 2

- unknown(rumor)
- every ?A for credible(rumor, ?A): \[\]
- 0 = count(\[\])
- 0 = 0
- every ?B for greeted(rumor, ?B): \[\]
- 0 = count(\[\])
- 0 = 0
- every ?C for unknown(?C): \[rumor\]
- 1 = count(\[rumor\])
- every \[?D, ?E\] for credible(?D, ?E): \[\[report, [someone](#watcher)\]\]
- 1 = count(\[\[report, [someone](#watcher)\]\])
- every \[?F, ?G\] for says(?F, ?G): \[\[report, \[[someone](#watcher), saw, comet\]\], \[rumor, \[[someone](#waver), waved, hello\]\]\]
- 2 = count(\[\[report, \[[someone](#watcher), saw, comet\]\], \[rumor, \[[someone](#waver), waved, hello\]\]\])
- 1 + 1 = 2

### check 2 holds(report, [someone](#watcher))

Clause 17, line 50:

?source = report, ?who = [someone](#watcher), ?sentence = \[[someone](#watcher), saw, comet\]

- credible(report, [someone](#watcher))
- says(report, \[[someone](#watcher), saw, comet\])
- [someone](#watcher) in \[[someone](#watcher), saw, comet\]
- comet in \[[someone](#watcher), saw, comet\]

## Derived facts

### question 1(?H, ?I)

- question 1(report, [someone](#watcher))

### credible(?H, ?I)

- credible(report, [someone](#watcher))

### question 2(?H, ?I)

No answers.

### greeted(?H, ?I)

No answers.

### question 3(?H)

- question 3(rumor)

### unknown(?H)

- unknown(rumor)

### check 1 holds(?H)

- check 1 holds(rumor)

### check 1 fails(?H)

No answers.

### check 2 holds(?H, ?I)

- check 2 holds(report, [someone](#watcher))

### check 2 fails(?H, ?I)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(report, [someone](#watcher))

### credible(?C, ?D)

- credible(report, [someone](#watcher))

### question 2(?E, ?F)

No answers.

### greeted(?G, ?H)

No answers.

### question 3(?I)

- question 3(rumor)

### unknown(?J)

- unknown(rumor)

### check 1 holds(?K)

- check 1 holds(rumor)

### credible(rumor, ?L)

No answers.

### md:count("\[\]", ?M)

- md:count("\[\]", 0)

### greeted(rumor, ?N)

No answers.

### md:count(\[rumor\], ?O)

- md:count(\[rumor\], 1)

### md:count(\[\[report, [someone](#watcher)\]\], ?P)

- md:count(\[\[report, [someone](#watcher)\]\], 1)

### md:count(\[\[report, \[[someone](#watcher), saw, comet\]\], \[rumor, \[[someone](#waver), waved, hello\]\]\], ?Q)

- md:count(\[\[report, \[[someone](#watcher), saw, comet\]\], \[rumor, \[[someone](#waver), waved, hello\]\]\], 2)

### check 1 fails(?R)

No answers.

### check 1 holds(rumor)

Yes.

### check 2 holds(?S, ?T)

- check 2 holds(report, [someone](#watcher))

### md:in([someone](#watcher), \[[someone](#watcher), saw, comet\])

Yes.

### md:list(\[[someone](#watcher), saw, comet\])

Yes.

### md:member([someone](#watcher), \[[someone](#watcher), saw, comet\])

Yes.

### md:member([someone](#watcher), \[saw, comet\])

No.

### md:member([someone](#watcher), \[comet\])

No.

### md:member([someone](#watcher), "\[\]")

No.

### md:in(comet, \[[someone](#watcher), saw, comet\])

Yes.

### md:member(comet, \[[someone](#watcher), saw, comet\])

Yes.

### md:member(comet, \[saw, comet\])

Yes.

### md:member(comet, \[comet\])

Yes.

### md:member(comet, "\[\]")

No.

### check 2 fails(?U, ?V)

No answers.

### check 2 holds(report, [someone](#watcher))

Yes.

### credible(report, [someone](#watcher))

Yes.

### greeted(rumor, [someone](#waver))

No.

### unknown(rumor)

Yes.
