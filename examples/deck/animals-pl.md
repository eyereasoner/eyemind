# Classifying animals

*A rule makes both cats animals, and a call with no supporting fact simply fails.*

[animals-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/animals-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/animals-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/animals-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/animals-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=animals-pl)

## The question

Milo and Luna are cats, and every cat is an animal. Who is an animal, and
is Milo a dog?

## Intuitive answer

Milo and Luna are, and nothing says that Milo is a dog. What is in the small box "cats" is also in the big box
"animals". We find no reason to call Milo a dog, so the answer is empty. Strictly, that means "not that I know", and
not "certainly not".

## Historical background

Keith Clark presented work on negation as failure at a logic programming
workshop at Imperial College in 1976, and published it as "Negation as
Failure" in *Logic and Data Bases* in 1978. He showed that negation as
failure is correct with respect to the completion of the logic program.
The negation `not p` can differ from the logical negation of p: it says that
p cannot be shown. The failed dog call is read that way.
[Keith Clark, Wikipedia](https://en.wikipedia.org/wiki/Keith_Clark_(computer_scientist)) · [Negation as failure, Wikipedia](https://en.wikipedia.org/wiki/Negation_as_failure)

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
node bin/eyemind.js --check-proof examples/proof/animals-pl.jsonld examples/animals-pl.pl
```
