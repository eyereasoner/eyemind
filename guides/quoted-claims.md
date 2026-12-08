# Separating quoted claims from recorded measurements

*Updated 9 December 2026*

![Quill lays out the original report, the corrected report, and the separate measurement register. Checker asks which source the question is about.](../assets/guides/quoted-claims/01-sources.svg)

<p aria-hidden="true"><em>Quill lays out the original report, the corrected report, and the separate measurement register. Checker asks which source the question is about.</em></p>

An original report claims a walking score of 4 for Milan, and a corrected
report claims 6. The register records 6 in a separate statement. The
example lets you ask about the two reports and the register in the same
run while keeping their answers tied to the data each question reads.
[Open the quoted-report example in the Playground](https://eyereasoner.github.io/eyemind/playground/#example=quoted-report-en-le) ·
[Read the example deck](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-en-le)

## Keep the quotation boundary in the data

The companion Notation3 file gives each report its own graph inside braces.
The statement about the original report says that it quotes the graph.
The walking score inside the braces belongs to that quotation. The
recorded measurement is a separate triple outside the braces.

```text
ex:original ex:quotes { ex:milan ex:walkingScore 4 . } .
ex:corrected ex:quotes { ex:milan ex:walkingScore 6 . } .
ex:milan ex:walkingScore 6 .
```

![Mind opens a quoted report to read its claim. The separate register stays on Checker's desk.](../assets/guides/quoted-claims/02-boundary.svg)

<p aria-hidden="true"><em>Mind opens a quoted report to read its claim. The separate register stays on Checker's desk.</em></p>

The Logical English rule follows `ex:quotes` and asks whether the
selected graph `contains the triple` about Milan’s score. It concludes
what that report claims. The recorded-score template reads
`ex:walkingScore` from the outer data. The original `reports` query asks
which report claims a score of 4, while `recorded` asks what value the
register gives.

## Change a quotation and compare the answers

In the Playground, replace the body of `query reports is:` with this
question.

```text
which report claims a walking score of which score for ex:milan.
```

Run to see both reports and their values. Then edit the companion N3
input, changing 4 to 7 inside the original report’s braces. Run again.

![The original report now claims a different score. The recorded measurement still reads the same value.](../assets/guides/quoted-claims/03-edited-report.svg)

<p aria-hidden="true"><em>The original report now claims a different score. The recorded measurement still reads the same value.</em></p>

The report query now shows 7 for the original and 6 for the correction.
The measurement query reads 6 from the register. Ask the report query to
trace a claim to its source, or the measurement query for the value
that the model uses as the recorded score.

To check the unedited example, supply its proof and both of its inputs.

```sh
node bin/eyemind.js --check-proof examples/proof/quoted-report-en-le.js examples/quoted-report-en.le examples/data/quoted-report-en.n3
```

[Notation3 graph terms](notation3.md#graphs-as-terms) ·
[Logical English in ten languages](logical-english.md)
