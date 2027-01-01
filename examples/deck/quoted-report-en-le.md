# What does the report claim?

*A reported claim stays inside its quotation. The recorded measurement is given separately.*

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/quoted-report-en.le) · [N3 data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/quoted-report-en.n3) · [Answers](https://github.com/eyereasoner/eyemind/blob/main/examples/output/quoted-report-en.le) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/quoted-report-en-le.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/quoted-report-en-le.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=quoted-report-en-le)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-pl-le)

## The question

Two reports make different claims about Milan's walking score. Which one
claims his score was 4? What score was recorded as the measurement?

## Intuitive answer

The original report claims 4, and what was measured is 6. A report is a sentence between quotation marks. You can read
what it says without believing it. So look inside the quotation for who claims what, and outside it for what was
recorded.

## Historical background

The double quotation mark began in the margin. Scribes of the fifteenth
century put a sign in the outside margin of the page, beside every line of
an important passage, which was not always a quotation. The marks came to
say: these are someone else's words. The reports here need that distinction.
A report can claim a score of 4 while the measurement says something else.
[Quotation mark](https://en.wikipedia.org/wiki/Quotation_mark) · [Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266)

## What we tell eyemind

Each report quotes an N3 graph written with braces. The LE rule finds
that graph and uses `contains the triple` to look for the reported
score. The recorded score comes from a triple outside the braces.

## What eyemind concludes

```text
ex:original claims a walking score of 4 for ex:milan.
ex:milan has a recorded walking score of 6.
```

```js
struct('le:answer', 'reports', iri('https://example.org/study/original'))
struct('le:answer', 'recorded', 6)
```

## What the proof establishes

The **checked** proof finds 4 inside the original report's quoted graph.
It finds the recorded score of 6 in the outer data.

## Try it

```sh
node bin/eyemind.js --explain examples/quoted-report-en.le examples/data/quoted-report-en.n3
node bin/eyemind.js --check-proof examples/proof/quoted-report-en-le.jsonld examples/quoted-report-en.le examples/data/quoted-report-en.n3
```
