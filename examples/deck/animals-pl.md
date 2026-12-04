# Classifying animals

*A rule makes both cats animals, and a call with no supporting fact simply fails.*

[animals-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/animals-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/animals-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/animals-pl.js) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/animals-pl.js) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=animals-pl)

## The question

Milo and Luna are cats, and every cat is an animal. Who is an animal, and
is Milo a dog?

## What we tell eyemind

Two facts say that Milo and Luna are cats, and one rule says that every cat
is an animal:

```prolog
is_a(Animal, animal) :-
    is_a(Animal, cat).
```

## What eyemind concludes

```text
% Answer 1
is_a(milo, animal).
is_a(luna, animal).

% Answer 3
no_answer(3).

% Goal check 7
check_result(7, true).
```

Both cats are animals. Nothing says that Milo is a dog, so the third query has
no answer, and the last goal check, `\+ is_a(milo, dog)`, holds by negation
as failure: the dog fact cannot be derived, which is not the same as knowing
that Milo is not a dog. Another goal check counts exactly two animals with
`aggregate_all(count, ...)`.

```js
struct('$pl:answer', 1, ['luna'])
```

## What the proof establishes

The saved proof is **checked**: each animal fact replays the rule's firing
from its cat fact, and the count and the negation rest on the complete listing
of `is_a` facts.

## Try it

```sh
node bin/eyemind.js examples/animals-pl.pl
node bin/eyemind.js --proof examples/animals-pl.pl
node bin/eyemind.js --check-proof examples/proof/animals-pl.js examples/animals-pl.pl
```
