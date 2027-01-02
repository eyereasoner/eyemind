# A text invoice in Logic Markdown

*Calculate first, put a number on each line, and the report is in the right order.*

[report-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/report-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/report-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/report-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/report-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=report-md)

## The question

How can numeric calculations become an ordered report?

## Intuitive answer

Calculate first and write afterwards. Each product gives a line: six times 0.50 is 3. Put a number on each line
that says where it belongs, like page numbers on loose sheets. It no longer matters in which order the lines are
found, because they are sorted at the end.

## Historical background

Cwm, a forward-chaining reasoner in Python for Notation3, has a `--strings`
option, which dumps each string `:s` to standard output ordered by `:k`
wherever `:k log:outputString :s` holds. The lines of this page work the
same way: the first value of each line is its number, and the answers come in
that order.
[Cwm, W3C](https://www.w3.org/2000/10/swap/doc/cwm.html) · [Cwm command line help](https://www.w3.org/2000/10/swap/doc/CwmHelp)

## What we tell eyemind

Every line of the report is a list, with its number in front. The heading has number 0, and the total comes one after the last item.

```markdown
<!-- Two kinds of fruit with a price and a quantity. Shows a report with a heading, a line for each fruit and a total, each with a number
     that puts it in its place. -->

# How do you put a report in order?

Rules find lines in any order. So write a **number** on each line, as on loose sheets.

## Facts

Position, fruit, price and quantity.

- item(1, pear, 0.75, 4)
- item(2, apple, 0.50, 6)

## Rules

### cost(?position, ?fruit, ?cost) if

- item(?position, ?fruit, ?price, ?quantity)
- ?cost = ?price * ?quantity

### line(0, (fruit, number, each, together)) if

- item(?position, ?fruit, ?price, ?quantity)

### line(?position, (?fruit, ?quantity, ?price, ?cost)) if

- item(?position, ?fruit, ?price, ?quantity)
- cost(?position, ?fruit, ?cost)

The total comes after the last item.

### line(?last, (total, "", "", ?total)) if

- ?last = count(item(?position, ?fruit, ?price, ?quantity)) + 1
- ?total = sum(?cost for cost(?position, ?fruit, ?cost))

## Questions

- line(?number, ?text)

## Checks

Each number is used once, and no line is missing.

### line(?number, ?text) only if

- count(line(?number, ?any)) = 1
- ?number < count(line(?n, ?any))
- length(?text) = 4

## Expectations

- [x] line(1, (pear, 4, 0.75, 3))
- [x] line(2, (apple, 6, 0.50, 3))
- [x] line(3, (total, "", "", 6))
```

## What eyemind concludes

```text
### line(?number, ?text)

- line(0, (fruit, number, each, together))
- line(1, (pear, 4, 0.75, 3))
- line(2, (apple, 6, 0.5, 3))
- line(3, (total, "", "", 6))
```

Both the apples and the pears cost 3, and together 6. The lines stand in the order of their numbers.

## What the proof establishes

The verdict is **checked**. The checker multiplies and adds again. It confirms the lines, not how they look on paper.

## Try it

```sh
node bin/eyemind.js examples/report-md.md
node bin/eyemind.js --prove-and-check --to md examples/report-md.md
```

Add `- item(3, plum, 0.20, 10)` and remove the expectations. The plums get line 3, and the total moves to line 4.
