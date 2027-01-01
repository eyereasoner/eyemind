# Beetle and two finishes in Logical English

*A colour choice implies a new choice between two finishes without settling either one.*

[beetle-propagation-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-propagation-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-propagation-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-propagation-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-propagation-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-propagation-en-le) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-propagation-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-propagation-n3) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-propagation)

## The question

What can we say about the finish if green means matte and blue means glossy?

## Intuitive answer

That there is one, but not which. A green car is matte and a blue one is glossy, so one unknown turns into another.
What both finishes share is certain all the same: the car is varnished.

## Historical background

J. A. Robinson described machine deduction by resolution in 1965.
The survey [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/) explains his rule. Here two implications turn a pair of
colours into a pair of finishes.

## What we tell eyemind

A conclusion with `or` says that at least one of its sentences holds. `it is
certain that` asks what holds in every case, and `it is open whether` shows
a case without the sentence. Green implies matte and blue implies glossy.
Neither finish is certain, but one of them must hold. To ask about the two
together, give what they have in common a name. A matte car is varnished and
so is a glossy one.

```text
% A colour choice implies a new choice between two finishes without settling
% either one.

the target language is: prolog.

the templates are:
    *a car* is a vehicle.
    *a car* is green.
    *a car* is blue.
    *a car* is matte.
    *a car* is glossy.
    *a car* is varnished.

the knowledge base propagation includes:
% If the car is green it has a matte finish. If blue, it is glossy. What can
% we say about the finish?
beetle is a vehicle.

% One of the two holds, and nobody says which.
a car is green or the car is blue
    if the car is a vehicle.

% Each colour comes with its own finish.
a car is matte
    if the car is green.

a car is glossy
    if the car is blue.

% Either finish makes the car varnished.
a car is varnished
    if the car is matte.

a car is varnished
    if the car is glossy.

% What holds in every case is certain, and an open case shows a car without
% the property that is asked about.
query varnished is:
    it is certain that which car is varnished.

query matte is:
    it is open whether which car is matte, as in which case.

query glossy is:
    it is open whether which car is glossy, as in which case.
```

## What eyemind concludes

```text
% query varnished
it is certain that beetle is varnished.

% query matte
it is open whether beetle is matte, as in [beetle is blue, beetle is glossy, beetle is varnished, it is never the case that beetle is green, it is never the case that beetle is matte].

% query glossy
it is open whether beetle is glossy, as in [beetle is green, beetle is matte, beetle is varnished, it is never the case that beetle is blue, it is never the case that beetle is glossy].
```

## What the proof establishes

The car is certainly varnished. Each finish alone is open, and for each the
answer describes a car without it. The matte one is green and the glossy one
is blue.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-propagation-en.le
node bin/eyemind.js --prove-and-check examples/beetle-propagation-en.le
node bin/eyemind.js --explain examples/beetle-propagation-en.le
```

Add a rule that makes a blue car matte as well. The matte finish is now
certain.
