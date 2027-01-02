# The tutor that wins and loses in Logic Markdown

*The tutor is ahead in the whole class and behind in every group.*

[ai-tutor-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/ai-tutor-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/ai-tutor-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/ai-tutor-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/ai-tutor-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=ai-tutor-md)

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

The page adds up the groups, and then compares the methods three times: among those who started ahead, among those who started behind, and for everybody.

```markdown
<!-- Three papers praise a tutor with AI, and all numbers in them are right. Shows a sum per group, rates as fractions of whole numbers, and a
     reversal: Simpson's paradox, after E. H. Simpson (1951). All students are invented. -->

# Should we buy the tutor?

74 percent passed with the tutor, and 36 with the workbook. **Before you vote**, look at the groups.

## Facts

- cites("the review", "first paper")
- cites("the review", "second paper")
- cites("the review", "third paper")

- about("first paper", "class 2026")
- about("second paper", "class 2026")
- about("third paper", "class 2026")

Class, method, where the students started, how many passed, and how many there were.

- result("class 2026", tutor, ahead, 72, 90)
- result("class 2026", workbook, ahead, 9, 10)
- result("class 2026", tutor, behind, 2, 10)
- result("class 2026", workbook, behind, 27, 90)

What if both methods had the same mix of students?

- result("equal mix", tutor, ahead, 40, 50)
- result("equal mix", workbook, ahead, 45, 50)
- result("equal mix", tutor, behind, 10, 50)
- result("equal mix", workbook, behind, 15, 50)

- claims("the review", tutor)

## Rules

### total(?class, ?method, ?passed, ?students) if

- result(?class, ?method, ?group, ?some, ?size)
- ?passed = sum(?any for result(?class, ?method, ?start, ?any, ?all))
- ?students = sum(?all for result(?class, ?method, ?start, ?any, ?all))

Compare two fractions by multiplying crosswise.

### leads(?class, ?method, ?group) if

- result(?class, ?method, ?group, ?passed, ?students)
- result(?class, ?other, ?group, ?fewer, ?size)
- ?passed * ?size > ?fewer * ?students

### leads(?class, ?method, everybody) if

- total(?class, ?method, ?passed, ?students)
- total(?class, ?other, ?fewer, ?size)
- ?passed * ?size > ?fewer * ?students

### reversal(?class, ?method, ?other) if

- leads(?class, ?method, everybody)
- leads(?class, ?other, ahead)
- leads(?class, ?other, behind)
- ?method != ?other

### draws(?review, ?class) if

- cites(?review, ?paper)
- about(?paper, ?class)

### sources(?review, ?papers, ?classes) if

- claims(?review, ?method)
- ?papers = count(cites(?review, ?paper))
- ?classes = count(draws(?review, ?class))

### overlooks(?review, ?class) if

- claims(?review, ?method)
- cites(?review, ?paper)
- about(?paper, ?class)
- reversal(?class, ?method, ?other)

## Questions

- sources(?review, ?papers, ?classes)
- total("class 2026", ?method, ?passed, ?students)
- leads(?class, ?method, ?group)
- overlooks(?review, ?class)

## Checks

### leads(?class, ?method, ?group) only if

- count(leads(?class, ?any, ?group)) = 1

### total(?class, ?method, ?passed, ?students) only if

- ?students = 100
- ?passed < ?students

### overlooks(?review, ?class) only if

- leads(?class, tutor, everybody)
- count(leads(?class, workbook, ?group)) = 2

## Expectations

- [x] total("class 2026", tutor, 74, 100)
- [x] total("class 2026", workbook, 36, 100)
- [x] leads("class 2026", tutor, everybody)
- [x] leads("class 2026", workbook, ahead)
- [x] leads("class 2026", workbook, behind)
- [x] leads("equal mix", workbook, everybody)
- [x] sources("the review", 3, 1)
- [x] overlooks("the review", "class 2026")
- [ ] reversal("equal mix", workbook, workbook)
```

## What eyemind concludes

```text
### sources(?review, ?papers, ?classes)

- sources(the review, 3, 1)

### total("class 2026", ?method, ?passed, ?students)

- total(class 2026, tutor, 74, 100)
- total(class 2026, workbook, 36, 100)

### leads(?class, ?method, ?group)

- leads(class 2026, tutor, everybody)
- leads(class 2026, workbook, ahead)
- leads(class 2026, workbook, behind)
- leads(equal mix, workbook, ahead)
- leads(equal mix, workbook, behind)
- leads(equal mix, workbook, everybody)

### overlooks(?review, ?class)

- overlooks(the review, class 2026)
```

Three papers are about one class. The tutor leads for everybody, and the workbook leads in both groups. With an equal mix of students the workbook leads everywhere.

## What the proof establishes

The verdict is **checked**. The counts are right and the comparisons too. Which comparison answers your question is something you must decide yourself.

## Try it

```sh
node bin/eyemind.js examples/ai-tutor-md.md
node bin/eyemind.js --prove-and-check --to md examples/ai-tutor-md.md
```

Change `- about("third paper", "class 2026")` to `- about("third paper", "equal mix")`, and remove the expectations. The review then has two classes as a source, and still overlooks the reversal in the first.
