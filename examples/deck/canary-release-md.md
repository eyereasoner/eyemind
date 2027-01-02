# Checking a canary release in Logic Markdown

*A trial release answers fast enough but makes too many errors, so go back.*

[canary-release-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/canary-release-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/canary-release-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/canary-release-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/canary-release-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=canary-release-md)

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

Each test has its own rule. A release can be fast and still be wrong too often.

```markdown
<!-- A new version of a service first gets a small part of the requests, like a canary in a mine.
     Shows a rate, limits, and two tests that are decided apart. Nothing is deployed. -->

# Do we keep the new version?

It served 5000 requests, and 75 went wrong. Most answers came within 180 milliseconds.

## Facts

- requests(canary42, 5000)
- errors(canary42, 75)
- latency(canary42, 180)

- budget(0.01)
- slowest(200)

## Rules

### rate(?release, ?rate) if

- errors(?release, ?errors)
- requests(?release, ?requests)
- ?rate = ?errors / ?requests

### fast(?release) if

- latency(?release, ?milliseconds)
- slowest(?limit)
- ?milliseconds < ?limit

### rollback(?release, "too many errors") if

- rate(?release, ?rate)
- budget(?limit)
- ?rate > ?limit

### rollback(?release, "too slow") if

- requests(?release, ?requests)
- not fast(?release)

## Questions

- rate(?release, ?rate)
- fast(?release)
- rollback(?release, ?reason)

## Checks

Count instead of divide: how many errors does the budget allow?

### rollback(?release, ?reason) only if

- requests(?release, ?requests)
- errors(?release, ?errors)
- ?errors > ?requests / 100

### rate(?release, ?rate) only if

- requests(?release, ?requests)
- errors(?release, ?errors)
- ?requests * ?rate = ?errors

## Expectations

- [x] rate(canary42, 0.015)
- [x] fast(canary42)
- [x] rollback(canary42, "too many errors")
- [ ] rollback(canary42, "too slow")
```

## What eyemind concludes

```text
### rate(?release, ?rate)

- rate(canary42, 0.015)

### fast(?release)

- fast(canary42)

### rollback(?release, ?reason)

- rollback(canary42, too many errors)
```

One in 67 requests goes wrong, which is more than one in a hundred. So the advice is to go back, although the version is fast.

## What the proof establishes

The verdict is **checked**. The checker repeats the division and the comparisons. The page gives advice and changes nothing by itself.

## Try it

```sh
node bin/eyemind.js examples/canary-release-md.md
node bin/eyemind.js --prove-and-check --to md examples/canary-release-md.md
```

Change the errors to `errors(canary42, 45)` and remove the expectations. Nothing speaks against the new version any more.
