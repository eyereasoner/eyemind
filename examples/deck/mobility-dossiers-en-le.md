# Mobility dossiers

*One assessment model for a reserved parking space and an EU Disability Card.*

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/mobility-dossiers-en.le) · [Answers](https://github.com/eyereasoner/eyemind/blob/main/examples/output/mobility-dossiers-en.le) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/mobility-dossiers-en-le.jsonld) · [Check report](https://github.com/eyereasoner/eyemind/blob/main/examples/check/mobility-dossiers-en-le.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=mobility-dossiers-en-le)

[All language versions](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-nl-le)

## The question

Which mobility scores does each dossier hold? For which provision is the
dossier eligible under the demo rules? Which required score is missing?

## Intuitive answer

Each dossier has its own scores, and they decide which provision fits. A provision is a list of demands, each with a
minimum. Lay the dossier next to the list. If a score is too low, the answer is no. If a score is *missing*, the
answer is not no, but "incomplete", and the page says which score we still need.

## Historical background

A 1998 EU recommendation laid the basis for mutual recognition of parking
cards for people with disabilities. Directive (EU) 2024/2841 introduced a
European Disability Card and a renewed European Parking Card. The demo uses
fictional scores and thresholds to show how one assessment model can handle
several provisions.
[Directive (EU) 2024/2841](https://eur-lex.europa.eu/eli/dir/2024/2841/oj/nld)

## What we tell eyemind

Each scenario holds one fictional dossier with at most one score per
component. The criteria link a provision to a component and a minimum score.
The provisions and their requirements are facts, so the same set of rules can
assess another provision as soon as you add criteria for it. The dossiers,
scores and thresholds are made up for the demo.

| Component | Reserved parking space | EU Disability Card |
| --- | ---: | ---: |
| Walking distance | 3 | |
| Independent movement | 2 | 2 |
| Use of transport | | 2 |

A dossier is incomplete as soon as a required score is missing. For a
complete dossier, one score below the threshold gives the verdict
`not eligible`. When every required score reaches its threshold, the verdict
is `eligible`.

## What eyemind concludes

```text
% query scores with scenario dossier-Milan
dossier-Milan has for walking distance a score of 4.
dossier-Milan has for independent movement a score of 3.

% query assessment with scenario dossier-Milan
dossier-Milan receives for EU Disability Card the verdict incomplete.
dossier-Milan receives for reserved parking space the verdict eligible.

% query missing-scores with scenario dossier-Milan
dossier-Milan lacks for EU Disability Card the score for use of transport.
```

## What the proof establishes

The report says **checked**. The proof accounts for the scores, verdicts and
missing data that follow from the demo criteria and scenarios given.

## Try it

```sh
node bin/eyemind.js examples/mobility-dossiers-en.le
node bin/eyemind.js --check-proof examples/proof/mobility-dossiers-en-le.jsonld examples/mobility-dossiers-en.le
```
