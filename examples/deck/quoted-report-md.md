# What does the report claim? in Logic Markdown

*A claim stays between quotation marks, and the measurement stands outside.*

[quoted-report-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/quoted-report-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/quoted-report-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/quoted-report-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/quoted-report-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=quoted-report-md)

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

A quoted statement is a list with three values. The rule `claims` looks inside it, and always says which report it is from.

```markdown
<!-- Two reports say something about Milan, and there is a measurement. Shows a statement as a list, so that a page can hold what somebody
     says without saying it too. -->

# Who claims what?

You can read a sentence between quotation marks **without believing it**.

## Facts

What the reports say.

- quotes(original, (Milan, "walking score", 4))
- quotes(corrected, (Milan, "walking score", 6))

What was measured.

- measured(Milan, "walking score", 6)

## Rules

### claims(?report, ?who, ?what, ?value) if

- quotes(?report, (?who, ?what, ?value))

### wrong(?report, ?value, ?real) if

- claims(?report, ?who, ?what, ?value)
- measured(?who, ?what, ?real)
- ?value != ?real

### right(?report) if

- claims(?report, ?who, ?what, ?value)
- measured(?who, ?what, ?value)

## Questions

- claims(?report, Milan, "walking score", 4)
- measured(Milan, "walking score", ?score)
- wrong(?report, ?claimed, ?measured)
- right(?report)

## Checks

### wrong(?report, ?value, ?real) only if

- count(right(?report)) = 0
- abs(?value - ?real) > 0

A claim is no measurement.

### claims(?report, ?who, ?what, ?value) only if

- quotes(?report, ?statement)
- count(measured(?who, ?what, ?any)) = 1

## Expectations

- [x] claims(original, Milan, "walking score", 4)
- [ ] measured(Milan, "walking score", 4)
- [x] wrong(original, 4, 6)
- [x] right(corrected)
- [ ] right(original)
```

## What eyemind concludes

```text
### claims(?report, Milan, "walking score", 4)

- claims(original, Milan, walking score, 4)

### measured(Milan, "walking score", ?score)

- measured(Milan, walking score, 6)

### wrong(?report, ?claimed, ?measured)

- wrong(original, 4, 6)

### right(?report)

- right(corrected)
```

The original report claims 4, and 6 was measured. So that report is wrong, and the corrected one is right.

## What the proof establishes

The verdict is **checked**. The 4 is nowhere a measurement, only something that a report says.

## Try it

```sh
node bin/eyemind.js examples/quoted-report-md.md
node bin/eyemind.js --prove-and-check --to md examples/quoted-report-md.md
```

Remove the measurement, and with it the rules about `wrong` and `right`, the questions about them, the checks and the expectations. The reports still claim what they claim, and nothing is known about who is right.
