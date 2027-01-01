# Beetle with nested alternatives in Logical English

*Recursive proof by cases covers blue and all eight leaves of the green branch to show that the beetle is beautiful.*

[beetle12-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle12-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle12-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle12-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle12-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle12-en-le) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-n3)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-pl-le)

## The question

The beetle is a car, so it is green or blue. Blue entails beauty. Green
leads to nice or pretty, and each of those branches twice more. Does every
possible case entail beauty?

## Intuitive answer

Yes. Picture a path that forks again and again. Blue leads to beautiful at once. The green side splits three times and
ends in eight places, and every one of them is called beautiful. Whichever way you turn, you end up there. So you need
not know the way to know the end.

## Historical background

Gentzen's natural deduction made proof by cases an explicit rule. The
subproofs under each case can themselves use that rule. The beetle example
builds this nesting into its rules and checks the conclusion down to the
terminal alternatives.
[Gentzen, Untersuchungen über das logische Schließen I](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## What we tell eyemind

A conclusion with `or` says that at least one of its sentences holds. `it is
certain that` asks what holds in every case, and `it is open whether` shows
a case without the sentence. A green car is nice or pretty, and each of
these splits twice more. The eight ends of the tree each have a rule for
beauty, and so does blue.

```text
% Recursive proof by cases covers blue and all eight leaves of the green
% branch to show that the beetle is beautiful.
% See https://en.wikipedia.org/wiki/Disjunction_elimination

the target language is: prolog.

the templates are:
    *a car* is a vehicle.
    *a car* is green.
    *a car* is blue.
    *a car* is nice.
    *a car* is nice1.
    *a car* is nice2.
    *a car* is pretty.
    *a car* is pretty1.
    *a car* is pretty2.
    *a car* is nice11.
    *a car* is nice12.
    *a car* is nice21.
    *a car* is nice22.
    *a car* is pretty11.
    *a car* is pretty12.
    *a car* is pretty21.
    *a car* is pretty22.
    *a car* is beautiful.

the knowledge base beetle cases includes:
% Blue leads straight to beauty. Green opens a tree of choices. Does every
% path lead to beauty?
beetle is a vehicle.

% One of the two holds, and nobody says which.
a car is green or the car is blue
    if the car is a vehicle.

% Green splits in two, each half splits again, and so on.
a car is nice or the car is pretty
    if the car is green.

a car is nice1 or the car is nice2
    if the car is nice.

a car is nice11 or the car is nice12
    if the car is nice1.

a car is nice21 or the car is nice22
    if the car is nice2.

a car is pretty1 or the car is pretty2
    if the car is pretty.

a car is pretty11 or the car is pretty12
    if the car is pretty1.

a car is pretty21 or the car is pretty22
    if the car is pretty2.

% Every end of the tree is beautiful, and so is blue.
a car is beautiful
    if the car is nice11.

a car is beautiful
    if the car is nice12.

a car is beautiful
    if the car is nice21.

a car is beautiful
    if the car is nice22.

a car is beautiful
    if the car is pretty11.

a car is beautiful
    if the car is pretty12.

a car is beautiful
    if the car is pretty21.

a car is beautiful
    if the car is pretty22.

a car is beautiful
    if the car is blue.

% What holds in every case is certain, and an open case shows a car without
% the property that is asked about.
query beautiful is:
    it is certain that which car is beautiful.

query nice is:
    it is open whether which car is nice, as in which case.
```

## What eyemind concludes

```text
% query beautiful
it is certain that beetle is beautiful.

% query nice
it is open whether beetle is nice, as in [beetle is beautiful, beetle is green, beetle is pretty, beetle is pretty1, beetle is pretty11, beetle is pretty21, it is never the case that beetle is nice].
```

## What the proof establishes

The proof supposes a car that is not beautiful. That rules out blue and all
eight ends, and then every branch up to green. No colour is left. The second
answer describes a green car that is not nice.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle12-en.le
node bin/eyemind.js --prove-and-check examples/beetle12-en.le
node bin/eyemind.js --explain examples/beetle12-en.le
```

Delete the rule that makes a `:Nice22` car beautiful. Its sibling still leads
to beauty, but one case is now left open and beauty is no longer concluded.
