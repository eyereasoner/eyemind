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
