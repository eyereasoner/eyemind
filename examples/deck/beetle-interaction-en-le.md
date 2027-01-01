# Beetle and a shared alternative in Logical English

*Two alternatives share green, so the car must be green or eligible for an inspection.*

[beetle-interaction-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-interaction-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-interaction-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-interaction-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-interaction-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-interaction-en-le) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-interaction-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-interaction-n3) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-interaction)

## The question

Can two alternatives together imply a third pair?

## Intuitive answer

Yes. Picture the car without green. The first choice then makes it blue and the second one makes it striped, and blue
with stripes means an inspection. So the car is green, or it is inspected. Neither of the two is certain by itself,
but the pair is.

## Historical background

The case analysis found in Gentzen’s 1935 natural deduction is
described in [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/). Here the same case occurs in two premises,
which allows a short argument about colours and patterns.

## What we tell eyemind

A conclusion with `or` says that at least one of its sentences holds. `it is
certain that` asks what holds in every case, and `it is open whether` shows
a case without the sentence. The car is green or blue, and green or striped.
Blue and striped together require an inspection. We call a car accounted for
when it is green or inspected, and ask whether this one is.

```text
% Two alternatives share green, so the car must be green or eligible for an
% inspection.

the target language is: prolog.

the templates are:
    *a car* is a vehicle.
    *a car* is green.
    *a car* is blue.
    *a car* is striped.
    *a car* needs an inspection.
    *a car* is accounted for.

the knowledge base interaction includes:
% If the car is not green, what must the two choices agree on? Read each of
% them as an inclusive choice.
beetle is a vehicle.

% One of the two holds, and nobody says which.
a car is green or the car is blue
    if the car is a vehicle.

a car is green or the car is striped
    if the car is a vehicle.

% A blue car with stripes needs an inspection.
a car needs an inspection
    if the car is blue
    and the car is striped.

% A green car and an inspected one are both accounted for.
a car is accounted for
    if the car is green.

a car is accounted for
    if the car needs an inspection.

% What holds in every case is certain, and an open case shows a car without
% the property that is asked about.
query accounted is:
    it is certain that which car is accounted for.

query green is:
    it is open whether which car is green, as in which case.

query inspection is:
    it is open whether which car needs an inspection, as in which case.
```

## What eyemind concludes

```text
% query accounted
it is certain that beetle is accounted for.

% query green
it is open whether beetle is green, as in [beetle is accounted for, beetle is blue, beetle is striped, beetle needs an inspection, it is never the case that beetle is green].

% query inspection
it is open whether beetle needs an inspection, as in [beetle is accounted for, beetle is green, it is never the case that beetle is blue, it is never the case that beetle needs an inspection].
```

## What the proof establishes

The car is accounted for either way. If it is not green, it is both blue and
striped, and the inspection follows. The inspection alone stays open, because a
green car can satisfy both choices without stripes.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-interaction-en.le
node bin/eyemind.js --prove-and-check examples/beetle-interaction-en.le
node bin/eyemind.js --explain examples/beetle-interaction-en.le
```

Let the second choice be red or striped instead of green or striped. The
two choices lose their common alternative, and nothing is certain about the
inspection or its account.
