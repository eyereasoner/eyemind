# Beetle with impossible alternatives in Logical English

*Ruling out beautiful cars eliminates blue and pretty in succession, so the beetle must be green and nice.*

[beetle6-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle6-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle6-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle6-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle6-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle6-en-le) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-n3)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-pl-le)

## The question

Every car is green or blue. Green things are nice or pretty, and blue and
pretty things are beautiful. Cars cannot be beautiful. Does it follow that
the beetle is nice? Which properties does the beetle have?

## Intuitive answer

Yes. It is green and nice, and not pretty. Cross things out, as a detective does. Cars are not beautiful. Blue would
make it beautiful, so it is not blue, and then it is green. A green one is nice or pretty. Pretty would make it
beautiful too, so it is nice.

## Historical background

The disjunctive syllogism is a classical inference pattern. Modern natural
deduction can express it by examining the alternatives and ruling out an
inconsistent one. Here an impossibility travels back through a chain of
consequences before the program eliminates either alternative.
[Gentzen, Untersuchungen über das logische Schließen I](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## What we tell eyemind

A conclusion with `or` says that at least one of its sentences holds. With
`it is never the case that`, a sentence is false. `it is certain that` asks
what holds in every case. No car is beautiful, so whatever would make it
beautiful is false as well.

```text
% Ruling out beautiful cars eliminates blue and pretty in succession, so the
% beetle must be green and nice.
% See https://en.wikipedia.org/wiki/Disjunctive_syllogism

the target language is: prolog.

the templates are:
    *a car* is a vehicle.
    *a car* is green.
    *a car* is blue.
    *a car* is nice.
    *a car* is pretty.
    *a car* is beautiful.

the knowledge base beetle cases includes:
% A car is never beautiful here. Can we use that information twice, first to
% settle the colour and then to settle a property of that colour?
beetle is a vehicle.

% One of the two holds, and nobody says which.
a car is green or the car is blue
    if the car is a vehicle.

a car is nice or the car is pretty
    if the car is green.

% Two properties would make a car beautiful, and no car is.
a car is beautiful
    if the car is blue.

a car is beautiful
    if the car is pretty.

it is never the case that a car is beautiful
    if the car is a vehicle.

% What holds in every case is certain.
query nice is:
    it is certain that which car is nice.

query green is:
    it is certain that which car is green.

query never pretty is:
    it is certain that it is never the case that which car is pretty.
```

## What eyemind concludes

```text
% query nice
it is certain that beetle is nice.

% query green
it is certain that beetle is green.

% query never pretty
it is certain that it is never the case that beetle is pretty.
```

## What the proof establishes

Denying beauty rules out blue, so the Beetle is green. Green opens the choice
between nice and pretty, and the same denial rules out pretty. Nice remains.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle6-en.le
node bin/eyemind.js --prove-and-check examples/beetle6-en.le
node bin/eyemind.js --explain examples/beetle6-en.le
```

Remove the rule with `never`. Neither elimination can start, and there is
no answer left.
