# Four corners of a Beetle in Logical English

*Two unknown choices make an inspection certain, and a question shows the case that leaves the paint test open.*

[beetle-corners-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-corners-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-corners-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-corners-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-corners-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-corners-en-le) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-corners-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/beetle-corners-n3) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/beetle-corners)

## The question

A Beetle is green or blue, and matte or glossy. Nobody knows which. What
can we be sure of, and what would we have to look at the car for?

## Intuitive answer

That the car is new and must be inspected. An old car would be rusty, and this one is not, so it is new. And every
combination of colour and finish leads to an inspection. For the paint test we do have to go and look, because a green
and glossy car can do without.

## Historical background

Gerhard Gentzen's natural deduction of 1935 has a rule for reasoning from
"A or B": what follows from each of the two follows from the
disjunction. See the
[Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/natural-deduction/).
In 1961 Martin Davis, George Logemann and Donald Loveland made the search
through such cases practical for a machine. Their
[procedure](https://en.wikipedia.org/wiki/DPLL_algorithm) first follows
every statement that leaves one possibility, and splits the problem in two
only when none is left. This example is decided in the same way.

That a statement can deny as well as assert is the starting point of
[RDF Surfaces](https://w3c-cg.github.io/rdfsurfaces/), which follows
Pat Hayes' 2009 lecture BLOGIC and the existential graphs of Charles
Sanders Peirce. A negative surface there says that what is on it is false.

## What we tell eyemind

A conclusion with `or` says that at least one of its sentences holds. With
`it is never the case that`, a sentence is false. `it is certain that` asks
what holds in every case, and `it is open whether` shows a case without the
sentence. Every corner of the table of colours and finishes leads to an
inspection, and two of them through a paint test.

```text
% Two unknown choices make an inspection certain, and a question shows the
% case that leaves the paint test open.

the target language is: prolog.

the templates are:
    *a car* is a vehicle.
    *a car* is green.
    *a car* is blue.
    *a car* is matte.
    *a car* is glossy.
    *a car* is old.
    *a car* is new.
    *a car* is rusty.
    *a car* needs a paint test.
    *a car* needs an inspection.

the knowledge base corners includes:
% A beetle is green or blue, and matte or glossy. Nobody knows which. What can
% we be sure of, and what would we have to look at the car for?
beetle is a vehicle.

% One of the two holds, and nobody says which.
a car is green or the car is blue
    if the car is a vehicle.

a car is matte or the car is glossy
    if the car is a vehicle.

% The four corners each need an inspection. Two of them get there by a paint
% test.
a car needs a paint test
    if the car is green
    and the car is matte.

a car needs a paint test
    if the car is blue
    and the car is glossy.

a car needs an inspection
    if the car needs a paint test.

a car needs an inspection
    if the car is green
    and the car is glossy.

a car needs an inspection
    if the car is blue
    and the car is matte.

% An old car would be rusty, and this one is not.
it is never the case that beetle is rusty.

a car is rusty
    if the car is old.

a car is old or the car is new
    if the car is a vehicle.

% What holds in every case is certain, and an open case shows a car without
% the property that is asked about.
query inspection is:
    it is certain that which car needs an inspection.

query new is:
    it is certain that which car is new.

query never old is:
    it is certain that it is never the case that which car is old.

query paint is:
    it is open whether which car needs a paint test, as in which case.
```

## What eyemind concludes

```text
% query inspection
it is certain that beetle needs an inspection.

% query new
it is certain that beetle is new.

% query never old
it is certain that it is never the case that beetle is old.

% query paint
it is open whether beetle needs a paint test, as in [beetle is glossy, beetle is green, beetle needs an inspection, it is never the case that beetle is blue, it is never the case that beetle is matte, it is never the case that beetle needs a paint test].
```

## What the proof establishes

The inspection is certain, although no single choice explains it. The car is
new, because an old one would be rusty and it is not. The last answer is a
case without a paint test, a green and glossy car. A case that satisfies every
rule shows that the question is open, which is more than failing to find an
answer.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-corners-en.le
node bin/eyemind.js --prove-and-check examples/beetle-corners-en.le
node bin/eyemind.js --explain examples/beetle-corners-en.le
```

Remove the rule for a blue and matte car. The inspection is no longer
certain. Ask `it is open whether` a car needs an
inspection to see which car escapes it.
