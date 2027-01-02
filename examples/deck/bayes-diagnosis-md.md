# Bayes diagnosis in Logic Markdown

*Weigh three faults of a printer that jams and is offline.*

[bayes-diagnosis-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/bayes-diagnosis-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/bayes-diagnosis-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/bayes-diagnosis-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/bayes-diagnosis-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=bayes-diagnosis-md)

## The question

A printer reports a **paper jam** and it is also **offline**. Three faults
could be behind it: a real paper jam, a lost network connection, or a power
problem. The numbers in this example are made up to illustrate the method;
they are not real fault statistics.

**How likely is each fault, given what we see, and can the computer show
every number it used?**

## Intuitive answer

Most likely it is a real paper jam, with a chance of almost one in two. To see why, imagine 1000 broken printers and count.

- 200 of them have a real paper jam. Most of these report a jam, but few go offline. About 18 show both symptoms.
- 300 lost the network. Nearly all are offline, but few report a jam. About 14 show both.
- 500 have a power problem. Nearly all are offline, and hardly any reports a jam. About 5 show both.

So about 37 printers look like ours, and 18 of them have a paper jam. That is almost one in two. Power problems are
the most common fault, but they rarely look like *this*. eyemind does the same count with exact numbers and shows each step.

## Historical background

Thomas Bayes's essay on inverse probability was published in 1763 after his
death, communicated by Richard Price. Its question was how observations can
inform an unknown probability. The printer example uses the modern discrete
form to weigh possible causes against two observed symptoms.
[Bayes, An Essay towards Solving a Problem in the Doctrine of Chances](https://doi.org/10.1098/rstl.1763.0053)

## What we tell eyemind

Multiply how often a fault happens by how often it shows each sign. That is its weight. Then divide by all weights together.

```markdown
<!-- Three possible faults, with made-up percentages. Shows weights that are multiplied, a total, and each weight as a part of
     that total. -->

# What is wrong with the printer?

It reports a paper jam **and** it is offline. Power problems happen most often. But do they look like this?

## Facts

Fault, how often it happens, how often it then reports a jam, and how often it is then offline. All in percent, and made up.

- fault("paper jam", 20, 90, 10)
- fault("network loss", 30, 5, 95)
- fault("power loss", 50, 1, 99)

## Rules

Of all printers, how many have this fault and show both signs?

### weight(?fault, ?weight) if

- fault(?fault, ?often, ?jam, ?offline)
- ?weight = ?often * ?jam * ?offline

### total(?total) if

- ?total = sum(?weight for weight(?fault, ?weight))

The chance is its part of the total.

### chance(?fault, ?weight, ?total, ?chance) if

- weight(?fault, ?weight)
- total(?total)
- ?chance = round(1000000 * ?weight / ?total) / 1000000

### likely(?fault) if

- weight(?fault, ?weight)
- ?weight = max(?any for weight(?other, ?any))

For the check.

### beaten(?fault) if

- weight(?fault, ?weight)
- weight(?other, ?more)
- ?more > ?weight

## Questions

- chance(?fault, ?weight, ?total, ?chance)
- likely(?fault)

## Checks

All chances together are 1, and the percentages of the faults make 100.

### total(?total) only if

- abs(sum(?chance for chance(?fault, ?weight, ?total, ?chance)) - 1) < 0.00001
- sum(?often for fault(?fault, ?often, ?jam, ?offline)) = 100

No fault is more likely than the first choice.

### likely(?fault) only if

- count(beaten(?fault)) = 0

## Expectations

- [x] chance("paper jam", 18000, 37200, 0.483871)
- [x] chance("network loss", 14250, 37200, 0.383065)
- [x] chance("power loss", 4950, 37200, 0.133065)
- [x] likely("paper jam")
```

## What eyemind concludes

```text
### chance(?fault, ?weight, ?total, ?chance)

- chance(network loss, 14250, 37200, 0.383065)
- chance(paper jam, 18000, 37200, 0.483871)
- chance(power loss, 4950, 37200, 0.133065)

### likely(?fault)

- likely(paper jam)
```

A real paper jam is the most likely, with almost one in two. Power loss happens most often, but it seldom reports a jam.

## What the proof establishes

The verdict is **checked**. The weights are whole numbers, so they are exact. The chances are rounded to six places.

## Try it

```sh
node bin/eyemind.js examples/bayes-diagnosis-md.md
node bin/eyemind.js --prove-and-check --to md examples/bayes-diagnosis-md.md
```

Change the 1 of `"power loss"` to 5. A power loss is then the most likely, with a chance of 0.434.
