# Beetle and the missing corner in Logical English

*Three of the four combinations lead to an inspection, and the open case names the car that escapes.*

[beetle-limit-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-limit-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-limit-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-limit-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-limit-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-limit-en-le) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-limit-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-limit-n3) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-limit)

## The question

Three of the four combinations of colour and finish require an inspection.
Must we inspect the car now? If not, which car would escape?

## Intuitive answer

No, we need not. Three doors lead to the inspection, but there is a fourth: a blue and glossy car walks past. One such
car is enough to say that the inspection is not certain, and eyemind shows it to us.

## Historical background

The survey [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/) describes how a program can look for a proof and
for a counterexample. The [procedure](https://en.wikipedia.org/wiki/DPLL_algorithm) that Martin Davis, George Logemann and
Donald Loveland introduced in 1961 settles one property at a time. When it ends
without a contradiction, the properties it settled describe an example.
Here that example is the car we were missing.

## What we tell eyemind

A conclusion with `or` says that at least one of its sentences holds. `it is
certain that` asks what holds in every case, and `it is open whether` shows
a case without the sentence. There are two colours and two finishes, and
nobody says which this car has. Three rules require an inspection. No rule
mentions a car that is both blue and glossy. We ask whether the inspection
is certain, and also for a case in which it is not needed.

```text
% Three of the four combinations lead to an inspection, and the open case
% names the car that escapes.

the target language is: prolog.

the templates are:
    *a car* is a vehicle.
    *a car* is green.
    *a car* is blue.
    *a car* is matte.
    *a car* is glossy.
    *a car* needs an inspection.

the knowledge base limit includes:
% Three of the four combinations of colour and finish require an inspection.
% Is that enough to require one now?
beetle is a vehicle.

% One of the two holds, and nobody says which.
a car is green or the car is blue
    if the car is a vehicle.

a car is matte or the car is glossy
    if the car is a vehicle.

% There is no rule for a blue and glossy car.
a car needs an inspection
    if the car is green
    and the car is matte.

a car needs an inspection
    if the car is green
    and the car is glossy.

a car needs an inspection
    if the car is blue
    and the car is matte.

% What holds in every case is certain, and an open case shows a car without
% the property that is asked about.
query inspection is:
    it is certain that which car needs an inspection.

query escape is:
    it is open whether which car needs an inspection, as in which case.
```

## What eyemind concludes

```text
% query inspection
% no answers

% query escape
it is open whether beetle needs an inspection, as in [beetle is blue, beetle is glossy, it is never the case that beetle is green, it is never the case that beetle is matte, it is never the case that beetle needs an inspection].
```

## What the proof establishes

The inspection is open. The answer is a car that satisfies every rule and
needs no inspection, blue and glossy. That says more than the lack of a
proof, because the checker has followed the rules for that very car.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-limit-en.le
node bin/eyemind.js --prove-and-check examples/beetle-limit-en.le
node bin/eyemind.js --explain examples/beetle-limit-en.le
```

Add the fourth rule, for a blue and glossy car. The inspection becomes
certain, as in
[all four corners](https://eyereasoner.github.io/eyemind/examples/deck/beetle-covered-n3).
