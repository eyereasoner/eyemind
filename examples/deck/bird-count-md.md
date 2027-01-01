# Two mornings in the garden in Logic Markdown

*Compare bird counts by species and garden across two days.*

[bird-count-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/bird-count-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/bird-count-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/bird-count-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/bird-count-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=bird-count-md)

## The question

Where did a second morning bring a higher count of the same species?

## Intuitive answer

In the courtyard for the robin, from 1 to 4, and in the orchard for the blue tit, from 2 to 5. Put the two lists next
to each other and compare the same bird in the same garden. In the orchard the robins went down. A higher number of
another bird, or in another garden, says nothing.

## Historical background

The Cornell Lab of Ornithology and the National Audubon Society launched
the [Great Backyard Bird Count](https://www.birdcount.org/about/) in 1998.
This small fictional survey borrows the practice of recording birds by
species and place. Two mornings alone cannot establish a population trend.

## What we tell eyemind

Both occurrences of `sighting` use the same garden and bird variables.
A missing Sunday observation leaves a pair incomplete. It contributes no
comparison.

```markdown
<!-- A garden group counts birds on two mornings. Joining the counts on
     species and garden finds where a species was seen in greater numbers. -->

# Two mornings in the garden

Which counts went up? Compare **the same species in the same garden** on both days.
The counts are illustrative.

## Facts

Each line gives the garden, the species, the day and how many birds were seen.

- sighting(Orchard, Blue tit, Saturday, 2)
- sighting(Orchard, Blue tit, Sunday, 5)
- sighting(Orchard, Robin, Saturday, 3)
- sighting(Orchard, Robin, Sunday, 1)
- sighting(Courtyard, Robin, Saturday, 1)
- sighting(Courtyard, Robin, Sunday, 4)
- sighting(Courtyard, Blue tit, Saturday, 6)

## Rules

### increase(?garden, ?bird, ?before, ?after) if

- sighting(?garden, ?bird, Saturday, ?before)
- sighting(?garden, ?bird, Sunday, ?after)
- ?after > ?before

## Questions

- increase(?garden, ?bird, ?before, ?after)
- increase(Orchard, Robin, ?before, ?after)

## Checks

Forget the days. The first number is the smallest count of that species in that
garden, the second is the largest, and they differ.

### increase(?garden, ?bird, ?before, ?after) only if

- ?before = min(?count for sighting(?garden, ?bird, ?day, ?count))
- ?after = max(?count for sighting(?garden, ?bird, ?day, ?count))
- ?before != ?after

## Expectations

- [x] increase(Orchard, Blue tit, 2, 5)
- [x] increase(Courtyard, Robin, 1, 4)
- [ ] increase(Orchard, Robin, 3, 1)
```

## What eyemind concludes

```text
### increase(?garden, ?bird, ?before, ?after)

- increase(Courtyard, Robin, 1, 4)
- increase(Orchard, Blue tit, 2, 5)
```

The page also has a check, which looks at the result in a second way:

```text
- [x] increase(?garden, ?bird, ?before, ?after): holds for 2 answers, shares only sighting
```

## What the proof establishes

The blue tit count rose in the orchard and the robin count rose in the
courtyard. The second question has no answers because the orchard robin
count fell from three to one. The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/bird-count-md.md
node bin/eyemind.js --explain examples/bird-count-md.md
node bin/eyemind.js --prove-and-check --to md examples/bird-count-md.md
```

Add `- sighting(Courtyard, Blue tit, Sunday, 7)` to the facts and look for the new comparison.
