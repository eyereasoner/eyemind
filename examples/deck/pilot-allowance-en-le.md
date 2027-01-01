# Pilot income supplement

[Source](https://github.com/eyereasoner/eyemind/blob/main/examples/pilot-allowance-en.le) · [Answers](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pilot-allowance-en.le) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pilot-allowance-en-le.jsonld) · [Check report](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pilot-allowance-en-le.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=pilot-allowance-en-le)

[All language versions](https://eyereasoner.github.io/eyemind/examples/deck/pilot-allowance-nl-le)

## The question

How much does the pilot pay below the income threshold, and what happens at the threshold?

## Intuitive answer

Whoever stays below the threshold gets the difference, here 12,345.68 euro cents, and at the threshold nothing. It
works like filling a glass up to a line: what is missing is poured in. If the glass is already full to the line, there
is nothing to pour, and the request is refused. eyemind counts in hundredths of a cent, so nothing is lost by
rounding.

## Historical background

The Dutch Participation Act introduced in 2015 uses an income supplement up to a social minimum. This fictional pilot illustrates a fixed threshold with the same arithmetic. [Participatiewet](https://nl.wikipedia.org/wiki/Participatiewet)

## What we tell eyemind

The threshold is 200000 euro cents. Income and supplement are stored as hundredths of a cent so the rule can subtract exactly.

## What eyemind concludes

```text
sample application receives the verdict granted.
threshold case receives the verdict refused.
sample application receives a supplement of 1234568 hundredths of a euro cent.
threshold case receives a supplement of 0 hundredths of a euro cent.
```

## What the proof establishes

The verdict **checked** confirms an award of 12345.68 euro cents for the sample application and a supplement of zero at the threshold.

## Try it

```sh
node bin/eyemind.js examples/pilot-allowance-en.le
node bin/eyemind.js --check-proof examples/proof/pilot-allowance-en-le.jsonld examples/pilot-allowance-en.le
```
