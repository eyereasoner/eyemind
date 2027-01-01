# Beetle and a loop in Logical English

*A loop passes on a guarantee while an unrelated loop establishes no property.*

[beetle-cycle-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-cycle-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-cycle-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-cycle-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-cycle-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-cycle-en-le) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-cycle-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-cycle-n3) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-cycle)

## The question

Can circular implications manufacture a fact?

## Intuitive answer

No. "It is large because it is heavy, and heavy because it is large" gives no reason for either. Two people who only
vouch for each other do not convince anyone. A chain that starts at something known does work: green or blue, the car
ends up visible.

## Historical background

[Krom’s 1967 procedure](https://en.wikipedia.org/wiki/2-satisfiability) for binary clauses repeatedly combines implications.
It stops when no new clause is available. The two loops here illustrate
why revisiting a link need not add a new fact.

## What we tell eyemind

A conclusion with `or` says that at least one of its sentences holds. `it is
certain that` asks what holds in every case, and `it is open whether` shows
a case without the sentence. Green implies bright and bright implies green.
Bright and blue each imply visible. A second loop connects large and heavy,
and nothing else leads to either one.

```text
% A loop passes on a guarantee while an unrelated loop establishes no
% property.

the target language is: prolog.

the templates are:
    *a car* is a vehicle.
    *a car* is green.
    *a car* is blue.
    *a car* is bright.
    *a car* is visible.
    *a car* is large.
    *a car* is heavy.

the knowledge base cycle includes:
% Green leads back to itself through bright. Large and heavy also imply each
% other. Which loop has evidence behind it?
beetle is a vehicle.

% One of the two holds, and nobody says which.
a car is green or the car is blue
    if the car is a vehicle.

% This loop is reached from a colour.
a car is bright
    if the car is green.

a car is green
    if the car is bright.

a car is visible
    if the car is bright.

a car is visible
    if the car is blue.

% Nothing leads into this loop.
a car is heavy
    if the car is large.

a car is large
    if the car is heavy.

% What holds in every case is certain, and an open case shows a car without
% the property that is asked about.
query visible is:
    it is certain that which car is visible.

query heavy is:
    it is certain that which car is heavy.

query bright is:
    it is open whether which car is bright, as in which case.
```

## What eyemind concludes

```text
% query visible
it is certain that beetle is visible.

% query heavy
% no answers

% query bright
it is open whether beetle is bright, as in [beetle is blue, beetle is visible, it is never the case that beetle is bright, it is never the case that beetle is green].
```

## What the proof establishes

Green reaches visible through bright and blue reaches it directly. Large
and heavy support only each other. No rule can establish either one, so
nothing is concluded about them. Bright is open, since a blue car need not
be bright.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-cycle-en.le
node bin/eyemind.js --prove-and-check examples/beetle-cycle-en.le
node bin/eyemind.js --explain examples/beetle-cycle-en.le
```

Remove the rule from bright to visible. The loop cannot replace that
missing link, and visible is no longer certain.
