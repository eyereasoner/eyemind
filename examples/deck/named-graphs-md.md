# Which report said that? in Logic Markdown

*Two reports give two scores, and each score keeps the name of its report.*

[named-graphs-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/named-graphs-md.md) · [data/named-graphs-md.trig](https://github.com/eyereasoner/eyemind/blob/main/examples/data/named-graphs-md.trig) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/named-graphs-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/named-graphs-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/named-graphs-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=named-graphs-md)

## The question

The original report lists Milan's walking score as 4. The correction
lists 6. Which graph supplied each score?

## Intuitive answer

The original report gave the 4, and the correction gave the 6. Each graph is a folder with a name on it. eyemind reads
the score *and* the name of the folder it was in. So the two numbers do not clash: they are what two documents say.

## Historical background

TriG became a W3C Recommendation in 2014. It represents RDF datasets
with named graphs alongside a default graph. The data in this example
uses the name of each report as its graph name. [W3C TriG Recommendation](https://www.w3.org/TR/2014/REC-trig-20140225/)

## What we tell eyemind

The third place of `score` holds the name of the graph. The data has one more score, 9, in no folder at all, and so the page does not read it.

```markdown
<!-- A report and its correction give another score. Shows `Data` with a last place for the name of the graph, in TriG, so that two
     documents can disagree. -->

# Who reported which score?

Each graph is **a folder with a name**. Read the score, and the name of the folder.

## Data

- score(?who, ?score, ?report) is [walking score]

## Rules

### different(?who, ?one, ?other) if

- score(?who, ?low, ?one)
- score(?who, ?high, ?other)
- ?low < ?high

## Questions

- score([Milan], ?score, ?report)
- different(?who, ?one, ?other)

## Checks

Within one report a person has one score.

### score(?who, ?score, ?report) only if

- count(score(?who, ?any, ?report)) = 1

### different(?who, ?one, ?other) only if

- ?one != ?other

## Expectations

- [x] score([Milan], 4, [original])
- [x] score([Milan], 6, [corrected])
- [ ] score([Milan], 9, [original])
- [x] different([Milan], [original], [corrected])
- [ ] different([Milan], [corrected], [original])

[walking score]: https://example.org/study/walkingScore
[Milan]: https://example.org/study/milan
[original]: https://example.org/study/original
[corrected]: https://example.org/study/corrected
```

## What eyemind concludes

```text
### score([Milan], ?score, ?report)

- score([Milan], 4, [original])
- score([Milan], 6, [corrected])

### different(?who, ?one, ?other)

- different([Milan], [original], [corrected])
```

The original report gave the 4, and the correction gave the 6. They differ, and that is no contradiction.

## What the proof establishes

The verdict is **checked**. It says what stands in which report. It does not say which report is right.

## Try it

```sh
node bin/eyemind.js examples/named-graphs-md.md examples/data/named-graphs-md.trig
node bin/eyemind.js --prove-and-check --to md examples/named-graphs-md.md examples/data/named-graphs-md.trig
```

Remove `?report` from the item under `## Data`, and keep only the question `score([Milan], ?score)`. Without rules, checks and expectations there are three scores, 4, 6 and 9, and nobody knows from where.
