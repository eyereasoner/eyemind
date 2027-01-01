# Counting a course's examiners

*A fresh examiner is introduced only when no known examiner already satisfies the rule.*

[examiners-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/examiners-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/examiners-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/examiners-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/examiners-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=examiners-pl)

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

`examiner/2` has two rules. The first uses negation for teachers who are not
students; the second ends with `fresh(Examiner)`, a witness made only when no
known fact already fits its head:

```prolog
examiner(Course, Examiner) :-
    participant(Course, Person),
    fresh(Examiner).
```

## What eyemind concludes

```text
% Answer 1
examiner(philosophy, russell).

% Answer 2
examiners(philosophy, 1).
```

Wittgenstein is a student, so only Russell is an examiner by the first rule.
He already satisfies the second rule's conclusion for the course, so no fresh
examiner is made and `aggregate_all(count, ...)` counts one. This is the
restricted chase of [arXiv:2607.28778](https://arxiv.org/abs/2607.28778): a
witness is introduced only when the conclusion does not already hold.

```js
struct('$pl:answer', 2, ['philosophy', 1])
```

## What the proof establishes

The saved proof is **checked**: Russell's examiner fact rests on there being
no `student(russell)`, and the count on the complete listing of examiners,
closed under the rules, the witness rule included.

## Try it

```sh
node bin/eyemind.js examples/examiners-pl.pl
node bin/eyemind.js --proof examples/examiners-pl.pl
node bin/eyemind.js --check-proof examples/proof/examiners-pl.jsonld examples/examiners-pl.pl
```
