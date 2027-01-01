# Beetle and all four corners in Logical English

*Every combination of colour and finish leads to an inspection, which is certain although both stay open.*

[beetle-covered-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-covered-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-covered-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-covered-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-covered-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-covered-en-le) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-covered-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-covered-n3) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-covered)

## The question

Every combination of colour and finish now requires an inspection. Can we
settle the question without choosing a colour or a finish?

## Intuitive answer

Yes. Try to find a car that escapes: green and matte, green and glossy, blue and matte, blue and glossy. Each of them
has to be inspected, and there is no fifth. So the inspection is certain, and nobody needs to look at the car.

## Historical background

Gentzen’s natural deduction in 1935 gave a rule for reasoning by cases.
A premise common to both cases can remain in force while we examine
each alternative. One can keep the colour fixed while looking at the
two finishes, and then do the same for the other colour.
[Automated Reasoning, Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/reasoning-automated/)

## What we tell eyemind

A conclusion with `or` says that at least one of its sentences holds. `it is
certain that` asks what holds in every case, and `it is open whether` shows
a case without the sentence. This is the program of [the missing
corner](https://eyereasoner.github.io/eyemind/examples/deck/beetle-limit-n3)
with one more rule. Every cell in the table gives the same requirement. |
Colour | Matte | Glossy | | --- | --- | --- | | Green | Inspection |
Inspection | | Blue | Inspection | Inspection |

```text
% Every combination of colour and finish leads to an inspection, which is
% certain although both stay open.

the target language is: prolog.

the templates are:
    *a car* is a vehicle.
    *a car* is green.
    *a car* is blue.
    *a car* is matte.
    *a car* is glossy.
    *a car* needs an inspection.

the knowledge base covered includes:
% The fourth combination now requires an inspection too. Can we settle the
% question without looking at the car?
beetle is a vehicle.

% One of the two holds, and nobody says which.
a car is green or the car is blue
    if the car is a vehicle.

a car is matte or the car is glossy
    if the car is a vehicle.

% Every colour and every finish.
a car needs an inspection
    if the car is green
    and the car is matte.

a car needs an inspection
    if the car is green
    and the car is glossy.

a car needs an inspection
    if the car is blue
    and the car is matte.

a car needs an inspection
    if the car is blue
    and the car is glossy.

% What holds in every case is certain, and an open case shows a car without
% the property that is asked about.
query inspection is:
    it is certain that which car needs an inspection.

query escape is:
    it is open whether which car needs an inspection, as in which case.

query green is:
    it is open whether which car is green, as in which case.
```

## What eyemind concludes

```text
% query inspection
it is certain that beetle needs an inspection.

% query escape
% no answers

% query green
it is open whether beetle is green, as in [beetle is blue, it is never the case that beetle is green].
```

## What the proof establishes

The proof supposes that no inspection is needed. With each of the four rules
that excludes one combination of colour and finish. No combination is left,
so the inspection is certain and the second question has no answer. The
colour stays open.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-covered-en.le
node bin/eyemind.js --prove-and-check examples/beetle-covered-en.le
node bin/eyemind.js --explain examples/beetle-covered-en.le
```

Delete just the rule for a blue and glossy car. That car escapes the
inspection, and the question is open again.
