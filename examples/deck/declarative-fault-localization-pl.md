# Declarative fault localization

*Calling a faulty list-maximum rule on shorter lists finds the smallest call that goes wrong.*

[declarative-fault-localization-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/declarative-fault-localization-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/declarative-fault-localization-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/declarative-fault-localization-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/declarative-fault-localization-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=declarative-fault-localization-pl)

## The question

A rule for the maximum of a list returns 1 for `[1, 5, 3]`. Where is the
fault: in the base case, or in one of the recursive clauses, and on which
smallest list does it first show? What does a corrected rule return?

## Intuitive answer

In one of the recursive clauses, and it first shows on [5, 3]. Try it on shorter and shorter lists. For [3] the answer
is right. For [5, 3] it says 3, while 5 is larger. So the mistake is in the one step between these two. A plumber
works like that too: close off parts until you know where it leaks. The corrected rule gives 5.

## Historical background

Ehud Shapiro developed algorithmic program debugging during his PhD
research at Yale University; his thesis was selected as a 1982 ACM
Distinguished Dissertation and published by MIT Press in 1983. The debugger
asks whether the results of a computation and its subcomputations are
correct, and uses the answers to discard correct parts of the program until
the bug is isolated. Here the same questions are written as goals: the base
case answers correctly, the pair `[5, 3]` already answers wrongly from a
correct subcall, so the fault is in the clause that handles a larger head.
[Algorithmic program debugging](https://en.wikipedia.org/wiki/Algorithmic_program_debugging)

## What we tell eyemind

The faulty rule has one clause for each comparison branch; the second keeps
the smaller candidate:

```prolog
buggy_list_max([X], X).
buggy_list_max([X | Rest], M) :- buggy_list_max(Rest, Before), X > Before, M = Before.
buggy_list_max([X | Rest], X) :- buggy_list_max(Rest, Before), X =< Before.
```

`fixed_list_max/2` keeps `X` in that branch. Both are tabled, and
`answer/4` calls the faulty rule on the list, its tail and its last element,
and the corrected rule on the list.

## What eyemind concludes

```text
% Answer 1
answer(1, 3, 3, 5).
```

The faulty rule answers 1 for the list and 3 for `[5, 3]`, where 5 is
right, while the base case `[3]` gives 3. The corrected rule answers 5. The
goal checks confirm that `aggregate_all(max(Value), ...)` over the sample
values agrees with it, that it handles a tie, and that it does not answer 1.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, [1, 3, 3, 5])
```

## What the proof establishes

The saved proof is **checked**: each list call follows the clauses that
answered it, the maximum rests on the complete listing of the sample values,
and the negated check on the corrected rule having no answer 1.

## Try it

```sh
node bin/eyemind.js examples/declarative-fault-localization-pl.pl
node bin/eyemind.js --proof examples/declarative-fault-localization-pl.pl
node bin/eyemind.js --check-proof examples/proof/declarative-fault-localization-pl.jsonld examples/declarative-fault-localization-pl.pl
```
