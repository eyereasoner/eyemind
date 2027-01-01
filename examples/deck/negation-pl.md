# Players who need no rest

*Negation as failure selects the players with no recorded need for rest, after the rule it depends on has finished.*

[negation-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/negation-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/negation-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/negation-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/negation-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=negation-pl)

## The question

Milo, Luna and Rex are players, and Luna is tired. A tired player needs
rest, and a player is ready when nothing says they need rest. Who is ready,
and how many are?

## Intuitive answer

Milo and Rex, so two. Luna is tired and needs rest. Nobody is listed as "ready". You are ready when there is no reason
to rest. So first find out who needs rest, all of them, and only then look who is left. In the other order you might
send Luna onto the field.

## Historical background

Negation as failure could already be implemented in Planner, but its
semantics remained an open issue until 1978, when Keith Clark showed it
correct with respect to the completion of a program, in a paper published
in *Logic and Data Bases*. The completion semantics is
closely related to the closed world assumption. Prolog provides it as
`\+/1`, which this example uses to select the players with no recorded
need for rest.
[Negation as failure](https://en.wikipedia.org/wiki/Negation_as_failure) · [Prolog](https://en.wikipedia.org/wiki/Prolog)

## What we tell eyemind

The ready rule negates `needs/2`, and comes before the rule that derives it:

```prolog
is_a(Player, 'ready-player') :-
    is_a(Player, player),
    \+ (needs(Player, rest)).
needs(Player, rest) :-
    is_a(Player, 'tired-player').
```

The order in the file does not matter: `\+` is decided only after every
rule for `needs/2` has finished, so the rest rule cannot be bypassed. An
eager player is one not listed as tired.

## What eyemind concludes

```text
% Answer 1
is_a(milo, 'ready-player').
is_a(rex, 'ready-player').

% Answer 3
answer(3, []).

% Answer 4
no_answer(4).

% Answer 5
answer(5, [
    binding("Result", 2)
]).
```

Query 3, `\+ (needs(milo, rest))`, succeeds with no bindings; query 4,
`\+ (needs(luna, rest))`, has no answer, since Luna needs rest. Milo and Rex
are also the eager players, and all six goal checks report `true`.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 3, [])
```

## What the proof establishes

The saved proof is **checked**: each ready player rests on the complete
listing of `needs/2`, which has no entry for them, and Luna's need for rest
on her `tired-player` fact.

## Try it

```sh
node bin/eyemind.js examples/negation-pl.pl
node bin/eyemind.js --proof examples/negation-pl.pl
node bin/eyemind.js --check-proof examples/proof/negation-pl.jsonld examples/negation-pl.pl
```
