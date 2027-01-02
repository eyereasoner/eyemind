# Counting a course's examiners in Logic Markdown

*A course needs some examiner, and eyemind makes one up only when no known teacher can do it.*

[examiners-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/examiners-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/examiners-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/examiners-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/examiners-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=examiners-md)

## The question

Russell and Wittgenstein teach the philosophy course, and Wittgenstein also
participates in it. Participants are students, a teacher who is not a
student is an examiner, and every course with a participant needs some
examiner. How many examiners does the course have?

## Intuitive answer

One, and that is Russell. Wittgenstein takes part in the course, so counts as a student, and a student is no examiner.
The course needs *some* examiner. But it has one already, so nobody needs to be invented. You only hire somebody when
the post is empty.

## Historical background

The chase has its origins in two papers of 1979, by Aho, Beeri and Ullman
and by Maier, Mendelzon and Sagiv. Its restricted, or standard, variant
creates a new value only if the rule is not already satisfied by an
existing element in its place. Küchenmeister, Ivliev, Arndt and Krötzsch
discuss it in "Stratified Negation in RDF Rules: A Correct Approach", where
they propose chain stratification for rules that combine fresh blank nodes
with negation. Here Russell already satisfies the rule's conclusion, so no
fresh examiner is made.
[Chase (algorithm)](https://en.wikipedia.org/wiki/Chase_(algorithm)) · [Küchenmeister et al., arXiv:2607.28778](https://arxiv.org/abs/2607.28778)

## What we tell eyemind

The condition `some ?someone` introduces an examiner without a name. It stands next to `not covered(?course)`, so
that happens only when no teacher is available.

```markdown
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
```

## What eyemind concludes

```text
### examiner(?course, ?person)

- examiner(philosophy, Russell)

### examiners(?course, ?number)

- examiners(philosophy, 1)
```

Russell is the only examiner, and the count is 1. Russell already does what the rule asks for, so eyemind introduces nobody.

## What the proof establishes

The verdict is **checked**. Russell is not among the students, and the checker confirms that the list of students is complete. The course is
covered, so the rule with `some` does not apply.

## Try it

```sh
node bin/eyemind.js examples/examiners-md.md
node bin/eyemind.js --prove-and-check --to md examples/examiners-md.md
```

Add `- participant(philosophy, Russell)` and remove the first expectation. No teacher is left, and the examiner becomes
`*someone 1*`: there must be one, and the page does not know who.
