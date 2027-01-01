# Can an AI tutor win overall and lose in every group?

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/ai-tutor-en.le) · [Answers](https://github.com/eyereasoner/eyemind/blob/main/examples/output/ai-tutor-en.le) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/ai-tutor-en-le.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/ai-tutor-en-le.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=ai-tutor-en-le)

## The question

Your school is about to replace its workbooks. An AI research assistant
has read three papers and written this summary.

> Three independent studies favour the AI tutor. The pass rate was 74%
> with the tutor and 36% with the workbook. The tutor came out ahead
> for students at both starting levels.

**Both percentages are exactly right.** Before you vote, what would you
ask the assistant to show you?

This is a fictional review. All 200 students and all three papers are invented.

## Intuitive answer

Ask it to show the groups separately, and to show that the three studies really are three. All three papers turn out
to be about the same class. And within each group the workbook does better. The tutor leads overall because it was
used mostly by students who were ahead already. A school that admits only good pupils has good marks too, but that
does not show that it teaches well.

## Historical background

In 1951, E. H. Simpson published a paper on interpreting tables of counts.
The puzzle now called [Simpson’s paradox](https://plato.stanford.edu/entries/paradox-simpson/)
arises when combining groups changes the direction of a comparison.
Here a research assistant can quote the right numbers and still get
the direction wrong for every group it describes.

## What we tell eyemind

First, follow the citations. The preprint, journal article and follow-up
analysis all use the same students, identified by `class 2026`. The three
papers give us **one class**. Counting the students once gives this table.

| Starting score | Passed with AI tutor | Passed with workbook |
| --- | ---: | ---: |
| Higher | 72 of 90 (80%) | 9 of 10 (90%) |
| Lower | 2 of 10 (20%) | 27 of 90 (30%) |
| **Everyone** | **74 of 100 (74%)** | **36 of 100 (36%)** |

Cover the bottom row and work it out yourself. The `observed` scenario
gives eyemind just the first two rows.

The program records what the assistant claims in a separate sentence.

```text
the AI review claims that the tutor leads at both starting levels.
```

Which method leads depends on the counts. The same Logical English rule
compares pass rates in each group and in the whole class.

```text
a method leads in a group
    if the method has A passes among B students in the group
    and another method has C passes among D students in the group
    and the other method is different from the method
    and A * D > C * B.
```

In Logical English, “another method” introduces a second variable. The
explicit inequality requires it to refer to a different method, even if
the same method has two rows in a group. The last line compares two
fractions without rounding. For the higher
group, the workbook wins because 9 × 90 is greater than 72 × 10.

## What eyemind concludes

**Read across either starting group.** The workbook leads by ten
percentage points. **Read across the bottom row.** The tutor leads by 38.

Where did the lead come from? Of the 100 tutor users, 90 started in the
higher group. Of the 100 workbook users, only 10 did. The overall rates
give very different weights to the students who started ahead.

These are the answers for the observed class.

```text
the AI review draws on class 2026.
the tutor has 74 passes among 100 students in the whole class.
the workbook has 36 passes among 100 students in the whole class.
the tutor leads in the whole class.
the workbook leads in the higher group.
the workbook leads in the lower group.
the AI review overlooks a reversal.
```

## What the proof establishes

The checker verifies which cohort each cited paper uses, the totals,
the comparisons and the conflict with the review’s claim. It ends with
`verdict('checked')`.

The proof starts from structured records supplied by a person. eyemind
does not read the papers or verify how those records were extracted.
The counts alone cannot tell us what would happen if a particular
student switched methods.

A better research question for the school is **what happens if we give
each method the same mix of starting scores?**

## Try it

Run the example in the Playground and compare `observed` with `balanced`.
The second scenario keeps every within-group pass rate exactly as it was.

| Starting score | AI tutor | Workbook |
| --- | ---: | ---: |
| Higher | 40 of 50 | 45 of 50 |
| Lower | 10 of 50 | 15 of 50 |

The workbook now leads **60% to 50% overall**. The reversal disappears
even though neither method improved in either group. This is a hypothetical
comparison with equal weights.

Use `--explain` to follow the totals back to the counts, or check the
saved proof for both scenarios.

```sh
node bin/eyemind.js examples/ai-tutor-en.le
node bin/eyemind.js --explain examples/ai-tutor-en.le
node bin/eyemind.js --check-proof examples/proof/ai-tutor-en-le.jsonld examples/ai-tutor-en.le
```
