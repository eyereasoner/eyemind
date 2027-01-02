# Three out of five in Logic Markdown

*Count the ticks on a checklist, and three of five is enough.*

[three-out-of-five-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/three-out-of-five-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/three-out-of-five-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/three-out-of-five-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/three-out-of-five-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=three-out-of-five-md)

## The question

A submission qualifies if it meets at least three of five checklist
criteria. Some records also contain criteria outside the checklist. Which
submissions qualify, and how many checklist criteria does each one meet?

## Intuitive answer

The sample qualifies with 3 and the complete submission with 5. The near miss has 2, and the empty one has 0. Take the
checklist and count the ticks. Only what is on the list counts, so the extra criteria of the sample are nice but give
no points.

## Historical background

Warren McCulloch and Walter Pitts proposed the artificial neuron in their
1943 paper "A Logical Calculus of the Ideas Immanent in Nervous Activity",
a threshold logic unit with binary inputs that fires when its input
reaches a threshold. The qualifying rule here is such a threshold: it
counts the checklist criteria a submission meets and compares the count
with three.
[Artificial neuron](https://en.wikipedia.org/wiki/Artificial_neuron)

## What we tell eyemind

The rule `counts` keeps only the ticks that are on the checklist. A count of nothing is 0, so the empty submission has a score too.

```markdown
<!-- Submissions and the criteria that they meet. Shows a count of what is on the checklist, also when it is zero, and a limit. -->

# Who meets three of the five?

Ticks for other things are nice, but they **do not count**.

## Facts

- checklist(1)
- checklist(2)
- checklist(3)
- checklist(4)
- checklist(5)

- submission(sample)
- submission("near miss")
- submission(complete)
- submission(empty)

- meets(sample, 1)
- meets(sample, 3)
- meets(sample, 4)
- meets(sample, 6)
- meets(sample, 7)
- meets("near miss", 1)
- meets("near miss", 3)
- meets("near miss", 6)
- meets(complete, 1)
- meets(complete, 2)
- meets(complete, 3)
- meets(complete, 4)
- meets(complete, 5)

- needed(3)

## Rules

### counts(?who, ?criterion) if

- meets(?who, ?criterion)
- checklist(?criterion)

### score(?who, ?score) if

- submission(?who)
- ?score = count(counts(?who, ?criterion))

### qualified(?who) if

- score(?who, ?score)
- needed(?needed)
- ?score >= ?needed

For the checks: what is not there.

### missing(?who, ?criterion) if

- submission(?who)
- checklist(?criterion)
- not meets(?who, ?criterion)

## Questions

- score(?who, ?score)
- qualified(?who)

## Checks

What is missing and what is there make five together.

### score(?who, ?score) only if

- ?score + count(missing(?who, ?criterion)) = 5

Who qualifies misses at most two.

### qualified(?who) only if

- count(missing(?who, ?criterion)) <= 2

## Expectations

- [x] score(sample, 3)
- [x] score("near miss", 2)
- [x] score(complete, 5)
- [x] score(empty, 0)
- [x] qualified(sample)
- [ ] qualified("near miss")
```

## What eyemind concludes

```text
### score(?who, ?score)

- score(complete, 5)
- score(empty, 0)
- score(near miss, 2)
- score(sample, 3)

### qualified(?who)

- qualified(complete)
- qualified(sample)
```

The sample has five ticks, but only three of them count. That is just enough. The near miss has two.

## What the proof establishes

The verdict is **checked**. The checker confirms that each count is complete, so no tick was missed.

## Try it

```sh
node bin/eyemind.js examples/three-out-of-five-md.md
node bin/eyemind.js --prove-and-check --to md examples/three-out-of-five-md.md
```

Change `needed(3)` to `needed(2)` and remove the expectations. The near miss qualifies. The second check then reports a mistake, because it still says at most two.
