<!-- Russell and Wittgenstein teach philosophy, and Wittgenstein also follows the course.
     A teacher who is no student examines it. Every course with a participant needs some
     examiner. Shows `some` together with `not`: an unknown examiner only where no one is known.
     The scenario follows https://arxiv.org/abs/2607.28778 -->

# Who examines the course?

Russell and Wittgenstein both teach philosophy. Wittgenstein also follows the
course, and a student cannot be an examiner.

## Facts

- teacher(philosophy, Russell)
- teacher(philosophy, Wittgenstein)
- participant(philosophy, Wittgenstein)

## Rules

### student(?person) if

- participant(?course, ?person)

### available(?course, ?person) if

- teacher(?course, ?person)
- not student(?person)

### covered(?course) if

- available(?course, ?person)

An available teacher is an examiner.

### examiner(?course, ?person) if

- available(?course, ?person)

A course with a participant always has some examiner. We only need an unknown one
when no teacher is available.

### examiner(?course, ?someone) if

- participant(?course, ?person)
- not covered(?course)
- some ?someone

### examiners(?course, ?number) if

- participant(?course, ?person)
- ?number = count(examiner(?course, ?someone))

## Questions

- examiner(?course, ?person)
- examiners(?course, ?number)

## Checks

Nobody examines a course and follows one.

### examiner(?course, ?person) only if

- participant(?course, ?anybody)
- not student(?person)

## Expectations

- [x] examiner(philosophy, Russell)
- [ ] examiner(philosophy, Wittgenstein)
- [x] examiners(philosophy, 1)
