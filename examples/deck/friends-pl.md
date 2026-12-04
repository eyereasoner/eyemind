# Friends

*A rule derives that Milo is a friend because he likes a cat.*

[friends-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/friends-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/friends-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/friends-pl.js) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/friends-pl.js) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=friends-pl)

## The question

Milo likes Luna, and Luna is a cat. In this program a friend is someone who
likes a cat. Who is a friend, and is Luna one too?

## What we tell eyemind

One rule, whose head `is_a(Person, friend)` shares its predicate with the
fact `is_a(luna, cat)`:

```prolog
is_a(Person, friend) :-
    likes(Person, Friend),
    is_a(Friend, cat).
```

## What eyemind concludes

```text
% Answer 1
is_a(milo, friend).

% Answer 2
likes(milo, luna).
```

Milo is a friend. The queries `likes(Who, luna)` and `likes(milo, What)`
both find the one fact. The goal checks confirm that Milo is the only
friend and that Luna is not one: nothing in the program makes the relation
mutual.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['milo'])
```

## What the proof establishes

The saved proof is **checked**: Milo's friendship replays one firing of the
rule from the two facts, and the count and the negation rest on the
complete listing of `is_a` facts.

## Try it

```sh
node bin/eyemind.js examples/friends-pl.pl
node bin/eyemind.js --proof examples/friends-pl.pl
node bin/eyemind.js --check-proof examples/proof/friends-pl.js examples/friends-pl.pl
```
