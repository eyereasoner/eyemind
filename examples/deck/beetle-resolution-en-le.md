# Beetle and explicit exclusions in Logical English

*An explicit exclusion eliminates blue and then pretty, leaving green and nice.*

[beetle-resolution-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-resolution-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-resolution-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-resolution-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-resolution-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-resolution-en-le) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-resolution-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-resolution-n3) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-resolution)

## The question

How does ruling out beauty settle two successive choices?

## Intuitive answer

By crossing things out, as a detective does. The car is not beautiful. Blue cars are, so it is not blue, and then it
must be green. A green car is nice or pretty. Pretty cars are beautiful too, so it is not pretty, and then it must be
nice. One "no" settles both choices.

## Historical background

The resolution principle described by Robinson in 1965 also works
when one premise contains a single literal. The account in [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/)
explains why removing the complementary pair leaves a valid conclusion.
Here that step applies to colours and then to qualities.

## What we tell eyemind

A conclusion with `or` says that at least one of its sentences holds. With
`it is never the case that`, a sentence is false. `it is certain that` asks
what holds in every case. That is more than leaving beauty out. It rules out
whatever would lead there. A green car is nice or pretty.

```text
% An explicit exclusion eliminates blue and then pretty, leaving green and
% nice.

the target language is: prolog.

the templates are:
    *a car* is a vehicle.
    *a car* is green.
    *a car* is blue.
    *a car* is nice.
    *a car* is pretty.
    *a car* is beautiful.

the knowledge base resolution includes:
% This car is never beautiful. Which other properties does that rule out, and
% which does it establish?
beetle is a vehicle.

% One of the two holds, and nobody says which.
a car is green or the car is blue
    if the car is a vehicle.

a car is nice or the car is pretty
    if the car is green.

% Two properties would make the car beautiful, and it is not.
a car is beautiful
    if the car is blue.

a car is beautiful
    if the car is pretty.

it is never the case that beetle is beautiful.

% What holds in every case is certain.
query green is:
    it is certain that which car is green.

query nice is:
    it is certain that which car is nice.

query never blue is:
    it is certain that it is never the case that which car is blue.

query never pretty is:
    it is certain that it is never the case that which car is pretty.
```

## What eyemind concludes

```text
% query green
it is certain that beetle is green.

% query nice
it is certain that beetle is nice.

% query never blue
it is certain that it is never the case that beetle is blue.

% query never pretty
it is certain that it is never the case that beetle is pretty.
```

## What the proof establishes

Blue and pretty would both make the car beautiful, so neither holds. Not blue
leaves green, and green without pretty leaves nice. Without the denial, the
lack of a proof of beauty would rule out nothing.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-resolution-en.le
node bin/eyemind.js --prove-and-check examples/beetle-resolution-en.le
node bin/eyemind.js --explain examples/beetle-resolution-en.le
```

Delete the sentence with `never`. The colour and the quality are both
open again.
