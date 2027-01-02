# Evidence that changes with time in Logic Markdown

*A correction changes what you think today, and not what you could know in March.*

[research-evidence-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/research-evidence-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/research-evidence-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/research-evidence-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/research-evidence-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=research-evidence-md)

## The question

A fictional research team asks whether reflective roofs lower peak indoor
temperatures. A pilot study reports cooling. An independent replication
reports an unclear effect, then issues a correction after fixing a
thermometer calibration error. How does the team's assessment change, and
which reports support each review?

## Intuitive answer

It goes from "first support" to "mixed" and then to "support that was repeated". A judgement belongs to a date. In
March you could not know about the correction of April. So each review looks only at what was there at the time. The
correction takes the place of the old report, but it does not erase it. You can still see why people doubted in March.

## Historical background

The term replication crisis was coined in the early 2010s, as researchers
became aware that many published findings did not hold up when repeated.
In 2015 the Reproducibility Project: Psychology, coordinated by Brian
Nosek, repeated 100 studies; of 97 original studies with significant
effects, 36% replicated successfully. The example reasons in the same way
about a fictional study: an assessment changes when a replication or a
correction arrives, while earlier reviews keep the evidence they had.
[Replication crisis, Wikipedia](https://en.wikipedia.org/wiki/Replication_crisis)

## What we tell eyemind

Every rule has the day of the review in it. A report is out when there is a newer one of the same study, and that one was there on that day.

```markdown
<!-- A made-up team studies whether white roofs keep a house cool. Shows facts with a date, `not` for the latest report of a study, and a
     count that decides the judgment at each review. -->

# What did we know in March?

A report can be corrected. Then the newest one counts, but only **from its own day on**.

## Facts

- review(2026-01-31)
- review(2026-02-10)
- review(2026-03-10)
- review(2026-04-10)

Report, study, what it found, and when.

- report("first report", pilot, cooler, 2026-02-10)
- report("second report", replication, unclear, 2026-03-10)
- report("corrected report", replication, cooler, 2026-04-10)

- finding(cooler)
- finding(unclear)

## Rules

### newer(?report, ?day) if

- report(?report, ?study, ?finding, ?date)
- report(?other, ?study, ?result, ?later)
- ?later > ?date
- review(?day)
- ?later <= ?day

### used(?day, ?report, ?study, ?finding) if

- review(?day)
- report(?report, ?study, ?finding, ?date)
- ?date <= ?day
- not newer(?report, ?day)

### studies(?day, ?finding, ?number) if

- review(?day)
- finding(?finding)
- ?number = count(used(?day, ?report, ?study, ?finding))

### judgment(?day, "no findings") if

- studies(?day, cooler, 0)
- studies(?day, unclear, 0)

### judgment(?day, "nothing clear yet") if

- studies(?day, cooler, 0)
- studies(?day, unclear, ?number)
- ?number > 0

### judgment(?day, "first support") if

- studies(?day, cooler, 1)
- studies(?day, unclear, 0)

### judgment(?day, mixed) if

- studies(?day, cooler, ?yes)
- studies(?day, unclear, ?number)
- ?yes > 0
- ?number > 0

### judgment(?day, "support that was repeated") if

- studies(?day, cooler, ?yes)
- studies(?day, unclear, 0)
- ?yes >= 2

## Questions

- judgment(?day, ?judgment)
- used(?day, ?report, ?study, ?finding)

## Checks

Each review has one judgment.

### review(?day) only if

- count(judgment(?day, ?any)) = 1

A study has one report in a review, and never one from the future.

### used(?day, ?report, ?study, ?finding) only if

- report(?report, ?study, ?finding, ?date)
- ?date <= ?day
- count(used(?day, ?any, ?study, ?some)) = 1

## Expectations

- [x] judgment(2026-01-31, "no findings")
- [x] judgment(2026-02-10, "first support")
- [x] judgment(2026-03-10, mixed)
- [x] judgment(2026-04-10, "support that was repeated")
- [x] used(2026-04-10, "corrected report", replication, cooler)
- [x] used(2026-03-10, "second report", replication, unclear)
- [x] studies(2026-03-10, cooler, 1)
```

## What eyemind concludes

```text
### judgment(?day, ?judgment)

- judgment(2026-01-31, no findings)
- judgment(2026-02-10, first support)
- judgment(2026-03-10, mixed)
- judgment(2026-04-10, support that was repeated)

### used(?day, ?report, ?study, ?finding)

- used(2026-02-10, first report, pilot, cooler)
- used(2026-03-10, first report, pilot, cooler)
- used(2026-03-10, second report, replication, unclear)
- used(2026-04-10, corrected report, replication, cooler)
- used(2026-04-10, first report, pilot, cooler)
```

The judgment goes from no findings to first support, then to mixed, and in April to support that was repeated. The review of March keeps its own evidence.

## What the proof establishes

The verdict is **checked**. For each review the checker confirms that no newer report was there. Whether two studies are enough is a choice of this page.

## Try it

```sh
node bin/eyemind.js examples/research-evidence-md.md
node bin/eyemind.js --prove-and-check --to md examples/research-evidence-md.md
```

Remove the corrected report and the expectations. April then still has the old evidence, and its judgment is mixed as well.
