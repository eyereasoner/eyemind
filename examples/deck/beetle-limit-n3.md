# Beetle and the missing corner in Notation3

*Three of the four combinations lead to an inspection, and the open case names the car that escapes.*

[beetle-limit-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-limit-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-limit-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-limit-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-limit-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-limit-n3) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-limit-md) · [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/beetle-limit-en-le) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-limit)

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

There are two colours and two finishes, and nobody says which this car has.
Three rules require an inspection. No rule mentions a car that is both blue
and glossy. We ask whether the inspection is certain, and also for a case
in which it is not needed.

```n3
# Three of the four combinations lead to an inspection, and the open case
# names the car that escapes.

@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

# Three of the four combinations of colour and finish require an inspection.
# Is that enough to require one now?
:beetle a :Car .

# One of the two holds, and nobody says which.
{ ?car a :Car } => { { ?car a :Green } log:or { ?car a :Blue } } .
{ ?car a :Car } => { { ?car a :Matte } log:or { ?car a :Glossy } } .

# There is no rule for a blue and glossy car.
{ ?car a :Green, :Matte } => { ?car a :Inspect } .
{ ?car a :Green, :Glossy } => { ?car a :Inspect } .
{ ?car a :Blue, :Matte } => { ?car a :Inspect } .

# What holds in every case is concluded, and an open case shows a car without
# the property that is asked about.
{ { ?car a :Inspect } log:certain true } log:query { ?car a :Inspect } .
{ { ?car a :Inspect } log:openCase ?case } log:query { { ?car a :Inspect } log:openCase ?case } .
```

## What eyemind concludes

```n3
@prefix : <https://example.org/beetle#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

{ :beetle a :Inspect } log:openCase { { :beetle a :Green } log:never true. { :beetle a :Inspect } log:never true. { :beetle a :Matte } log:never true. :beetle a :Blue. :beetle a :Glossy } .
```

## What the proof establishes

The inspection is open. The answer is a car that satisfies every rule and
needs no inspection, blue and glossy. That says more than the lack of a
proof, because the checker has followed the rules for that very car.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-limit-n3.n3
node bin/eyemind.js --prove-and-check examples/beetle-limit-n3.n3
```

Add the fourth rule, for a blue and glossy car. The inspection becomes
certain, as in
[all four corners](https://eyereasoner.github.io/eyemind/examples/deck/beetle-covered-n3).
