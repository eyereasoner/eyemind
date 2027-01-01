# Beetle and two guarantees in Logical English

*Both colours guarantee beauty and visibility through different chains of properties.*

[beetle-general-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-general-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-general-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-general-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-general-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-general-en-le) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-general-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-general-n3) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-general)

## The question

Can we tell whether the Beetle is beautiful and visible without knowing its colour?

## Intuitive answer

Yes, both. Whichever colour it has, the road leads to beautiful and to visible. Only the roads differ. It is like two
paths up the same hill: you need not know which one somebody took to know where they arrive. "Nice" is another matter,
because only the green path passes there.

## Historical background

Gentzen’s natural deduction in 1935 gave disjunction an elimination
rule. A conclusion reached from both alternatives survives the split.
The survey [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/) describes these rules. Here the two routes to beauty
even have different lengths.

## What we tell eyemind

A conclusion with `or` says that at least one of its sentences holds. `it is
certain that` asks what holds in every case, and `it is open whether` shows
a case without the sentence. One rule says that every car is green or blue.
Green implies nice, which implies beautiful. Blue implies beautiful
directly, and both colours imply visible.

```text
% Both colours guarantee beauty and visibility through different chains of
% properties.

the target language is: prolog.

the templates are:
    *a car* is a vehicle.
    *a car* is green.
    *a car* is blue.
    *a car* is nice.
    *a car* is beautiful.
    *a car* is visible.

the knowledge base general includes:
% Does every colour lead to the same two properties, even if one route takes
% an extra step?
beetle is a vehicle.

% One of the two holds, and nobody says which.
a car is green or the car is blue
    if the car is a vehicle.

% Green reaches beauty through nice, and blue reaches it directly.
a car is nice
    if the car is green.

a car is beautiful
    if the car is nice.

a car is beautiful
    if the car is blue.

a car is visible
    if the car is green.

a car is visible
    if the car is blue.

% What holds in every case is certain, and an open case shows a car without
% the property that is asked about.
query beautiful is:
    it is certain that which car is beautiful.

query visible is:
    it is certain that which car is visible.

query nice is:
    it is open whether which car is nice, as in which case.
```

## What eyemind concludes

```text
% query beautiful
it is certain that beetle is beautiful.

% query visible
it is certain that beetle is visible.

% query nice
it is open whether beetle is nice, as in [beetle is beautiful, beetle is blue, beetle is visible, it is never the case that beetle is green, it is never the case that beetle is nice].
```

## What the proof establishes

Both routes end at beautiful, and both colours lead to visible. Nice needs
green, so it stays open, and the last answer shows why. A blue car is
beautiful and visible without being nice.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-general-en.le
node bin/eyemind.js --prove-and-check examples/beetle-general-en.le
node bin/eyemind.js --explain examples/beetle-general-en.le
```

Remove the rule from nice to beautiful. Visibility is still certain, and
beauty no longer is.
