# Beetle in Logical English

*A car is green or blue, and proof by cases shows that the beetle is beautiful.*

[beetle-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-en-le) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-n3)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/beetle-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/beetle-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/beetle-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/beetle-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/beetle-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/beetle-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/beetle-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/beetle-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/beetle-pl-le)

## The question

The beetle is a car, and every car is green or blue. Green things are
beautiful, and blue things are beautiful. Is the beetle beautiful?

## Intuitive answer

Yes, whatever its colour. If it is green, it is beautiful. If it is blue, it is beautiful as well. So you need not go
outside to look. That it is green is another matter, because it could just as well be blue.

## Historical background

Proof by cases became an explicit inference rule in Gerhard Gentzen's 1935
natural deduction. In this example both colours lead to the same conclusion,
which makes the rule visible in a single split.
[Gentzen, Untersuchungen über das logische Schließen I](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## What we tell eyemind

A conclusion with `or` says that at least one of its sentences holds. `it is
certain that` asks what holds in every case, and `it is open whether` shows
a case without the sentence. Each colour has a rule that makes the car
beautiful.

```text
% A car is green or blue, and proof by cases shows that the beetle is
% beautiful.
% See https://en.wikipedia.org/wiki/Disjunction_elimination

the target language is: prolog.

the templates are:
    *a car* is a vehicle.
    *a car* is green.
    *a car* is blue.
    *a car* is beautiful.

the knowledge base beetle includes:
% Green would make the beetle beautiful. So would blue. Can we prove beauty
% and leave the colour open?
beetle is a vehicle.

% One of the two holds, and nobody says which.
a car is green or the car is blue
    if the car is a vehicle.

% Each colour is enough.
a car is beautiful
    if the car is green.

a car is beautiful
    if the car is blue.

% What holds in every case is certain, and an open case shows a car without
% the property that is asked about.
query beautiful is:
    it is certain that which car is beautiful.

query green is:
    it is open whether which car is green, as in which case.
```

## What eyemind concludes

```text
% query beautiful
it is certain that beetle is beautiful.

% query green
it is open whether beetle is green, as in [beetle is beautiful, beetle is blue, it is never the case that beetle is green].
```

## What the proof establishes

Beauty holds in every case, so it is certain. The
second answer describes a beautiful car that is not green.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-en.le
node bin/eyemind.js --prove-and-check examples/beetle-en.le
node bin/eyemind.js --explain examples/beetle-en.le
```

Remove the rule that makes a blue car beautiful. Green alone no longer
covers both cases, and beauty is no longer concluded.
