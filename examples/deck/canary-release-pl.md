# Checking a canary release

*Float arithmetic and comparisons recommend a rollback when a canary's error rate exceeds its budget.*

[canary-release-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/canary-release-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/canary-release-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/canary-release-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/canary-release-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=canary-release-pl)

## The question

A canary release served 5,000 requests with 75 errors, and its
95th-percentile latency was 180 ms. The error budget is 1 percent and the
latency limit 200 ms. Should the release be rolled back? The measurements
and thresholds are illustrative, and the answer is a recommendation; nothing
is deployed.

## Intuitive answer

Yes. Of 5,000 requests 75 went wrong. That is 1.5 percent, where 1 percent is allowed. It is fast enough, but speed
does not make up for mistakes. A miner took a canary along to notice trouble early. Here a small group of users does
that before everybody gets the new version.

## Historical background

Miners once carried canaries in cages into coal mines: a toxic gas leak
would affect the bird before the miners. Danilo Sato's 2014 article
describes canary release as a technique to reduce the risk of a new
software version by giving it to a small group of users first, with
rollback routing users back to the old version. The example decides that
rollback from the canary's error rate.
[CanaryRelease, Danilo Sato, martinfowler.com](https://martinfowler.com/bliki/CanaryRelease.html)

## What we tell eyemind

The error rate is a float division, and the budget is a float comparison:

```prolog
error_rate(Release, Rate) :-
  canary(Release, Requests, Errors, _p95latency),
  (Rate is Errors / Requests).

error_budget_exceeded(Release) :-
  error_rate(Release, Rate),
  threshold(Release, maximum_error_rate, Maximum),
  (Rate > Maximum).
```

`latency_ok/1` compares the latency with its limit on its own, and
`status/2` reports `rollback_recommended` when the budget is exceeded.

## What eyemind concludes

```text
% Answer 1
error_rate(canary42, 0.015).

% Answer 2
latencyCheck(canary42, ok).

% Answer 3
status(canary42, rollback_recommended).
```

The error rate is 1.5 percent, above the budget, so rollback is recommended,
although the latency passes. The goal checks confirm the rate within
1.0e-12, the latency, the exceeded budget and the recommendation.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 2, ['canary42', 'ok'])
```

## What the proof establishes

The saved proof is **checked**: the rate is recomputed from the canary's
counts, and each comparison from the rate and the thresholds it was made
with.

## Try it

```sh
node bin/eyemind.js examples/canary-release-pl.pl
node bin/eyemind.js --proof examples/canary-release-pl.pl
node bin/eyemind.js --check-proof examples/proof/canary-release-pl.jsonld examples/canary-release-pl.pl
```
