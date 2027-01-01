# Evolving research evidence in Logical English

*Reconstruct each review from the studies and report versions available on its date.*

[research-evidence-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/research-evidence-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/research-evidence-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/research-evidence-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/research-evidence-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=research-evidence-en-le)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-pl-le)

---

## The question

A fictional research team asks whether reflective roofs lower peak indoor
temperatures. A pilot study reports cooling. An independent replication
reports an unclear effect, then issues a correction after fixing a
thermometer calibration error. How does the team's assessment change, and
which reports support each review?

---

## Intuitive answer

It goes from "first support" to "mixed" and then to "support that was repeated". A judgement belongs to a date. In
March you could not know about the correction of April. So each review looks only at what was there at the time. The
correction takes the place of the old report, but it does not erase it. You can still see why people doubted in March.

---

## Historical background

The term replication crisis was coined in the early 2010s, as researchers
became aware that many published findings did not hold up when repeated.
In 2015 the Reproducibility Project: Psychology, coordinated by Brian
Nosek, repeated 100 studies; of 97 original studies with significant
effects, 36% replicated successfully. The example reasons in the same way
about a fictional study: an assessment changes when a replication or a
correction arrives, while earlier reviews keep the evidence they had.
[Replication crisis, Wikipedia](https://en.wikipedia.org/wiki/Replication_crisis)

---

## What we tell eyemind

Keep each report as a dated fact, including the original and the corrected
replication reports. A review uses a report if it was published by the review
date and there is no later report for the same study published by that date.
The record has at most one report per study per day.

The example's review policy gives the two independent studies equal weight.
It counts the selected studies reporting cooling and those reporting an
unclear effect. With no unclear findings, one cooling study gives preliminary
support and two give replicated support. Cooling alongside an unclear effect
gives mixed findings. Zero cooling studies give either inconclusive findings
or no findings, depending on whether any reports are available.

---

## What eyemind concludes

| Review date | Reports used | Assessment |
| --- | --- | --- |
| 2026-01-31 | None | No findings |
| 2026-02-10 | Pilot | Preliminary support |
| 2026-03-10 | Pilot and original replication | Mixed findings |
| 2026-04-10 | Pilot and corrected replication | Replicated support |

The reports query records the exact version and finding for each study. This
is the April replication answer as a term in the check report.

```js
struct('le:answer', 'reports', 'publication record', 'corrected report', 'cooling', 'roof replication', date(2026, 4, 10))
```

---

## What the proof establishes

The saved proof is **checked** against the compiled Logic Script program.
It verifies that each review selected the correct reports from the
publication record and applied the example's review policy to those reports.

---

## Try it

```sh
node bin/eyemind.js examples/research-evidence-en.le
node bin/eyemind.js --program examples/research-evidence-en.le > /tmp/research-evidence-en-le.js
node bin/eyemind.js --check-proof examples/proof/research-evidence-en-le.jsonld examples/research-evidence-en.le
node bin/eyemind.js --explain examples/research-evidence-en.le
```

Move the correction to `2026-04-11` and run the example again. The April 10
review then still has mixed findings. The expected-answer checks flag both the
changed assessment and the changed selection of reports.
