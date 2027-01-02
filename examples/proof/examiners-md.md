# Proof in Logic Markdown

## Answers

### examiner(?course, ?person)

- examiner(philosophy, Russell)

### examiners(?course, ?number)

- examiners(philosophy, 1)

## Check results

### examiner(?course, ?person)

- [x] examiner(philosophy, Russell)

## Steps

### question 1(philosophy, Russell)

Clause 10, line 54:

?course = philosophy, ?person = Russell

- examiner(philosophy, Russell)

### examiner(philosophy, Russell)

Clause 7, line 34:

?course = philosophy, ?person = Russell

- available(philosophy, Russell)

### available(philosophy, Russell)

Clause 5, line 23:

?course = philosophy, ?person = Russell

- teacher(philosophy, Russell)
- not student(Russell)

### covered(philosophy)

Clause 6, line 28:

?course = philosophy, ?person = Russell

- available(philosophy, Russell)

### student(Wittgenstein)

Clause 4, line 19:

?course = philosophy, ?person = Wittgenstein

- participant(philosophy, Wittgenstein)

### question 2(philosophy, 1)

Clause 12, line 55:

?course = philosophy, ?number = 1

- examiners(philosophy, 1)

### examiners(philosophy, 1)

Clause 9, line 47:

?course = philosophy, ?person = Wittgenstein, ?someone = ?A, `List0` = \[Russell\], ?number = 1

- participant(philosophy, Wittgenstein)
- every ?A for examiner(philosophy, ?A): \[Russell\]
- 1 = count(\[Russell\])

### check 1 holds(philosophy, Russell)

Clause 14, line 61:

?course = philosophy, ?person = Russell, ?anybody = Wittgenstein

- examiner(philosophy, Russell)
- participant(philosophy, Wittgenstein)
- not student(Russell)

## Derived facts

### question 1(?B, ?C)

- question 1(philosophy, Russell)

### examiner(?B, ?C)

- examiner(philosophy, Russell)

### available(?B, ?C)

- available(philosophy, Russell)

### covered(?B)

- covered(philosophy)

### student(?B)

- student(Wittgenstein)

### question 2(?B, ?C)

- question 2(philosophy, 1)

### examiners(?B, ?C)

- examiners(philosophy, 1)

### check 1 holds(?B, ?C)

- check 1 holds(philosophy, Russell)

### check 1 fails(?B, ?C)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(philosophy, Russell)

### examiner(?C, ?D)

- examiner(philosophy, Russell)

### available(?E, ?F)

- available(philosophy, Russell)

### covered(philosophy)

Yes.

### student(Russell)

No.

### student(Wittgenstein)

Yes.

### question 2(?G, ?H)

- question 2(philosophy, 1)

### examiners(?I, ?J)

- examiners(philosophy, 1)

### examiner(philosophy, ?K)

- examiner(philosophy, Russell)

### md:count(\[Russell\], ?L)

- md:count(\[Russell\], 1)

### check 1 holds(?M, ?N)

- check 1 holds(philosophy, Russell)

### check 1 fails(?O, ?P)

No answers.

### check 1 holds(philosophy, Russell)

Yes.

### examiner(philosophy, Russell)

Yes.

### examiner(philosophy, Wittgenstein)

No.

### examiners(philosophy, 1)

Yes.
