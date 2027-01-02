# Paraconsistent animals in Logic Markdown

*When two rules disagree about an animal, say so, and keep the rest of what you know.*

[paraconsistent-animals-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/paraconsistent-animals-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/paraconsistent-animals-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/paraconsistent-animals-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/paraconsistent-animals-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=paraconsistent-animals-md)

## The question

Birds fly. Penguins don't. Tweety is a bird *and* a penguin. Does Tweety fly?

Real data is often like this: two rules, or a rule and an observation, point
in opposite directions. Ordinary logic breaks down here: from a contradiction
it lets you conclude anything at all.

**Paraconsistent** reasoning keeps working when the data contains
contradictions. It keeps each conflict contained and visible. Our animals are
Tweety (a bird and a penguin), Falco (a bird), Opus (a penguin), Batsy (a
mammal and a bat), Nemo (a fish) and Mythic (a bird that was seen not
flying).

**Which animals can we safely say fly, or have wings, and which conflicts
need a human to look at them?**

## Intuitive answer

We cannot say, and eyemind says so. One rule votes yes and another votes no. Ordinary logic would throw everything
overboard. Here the conflict gets a label, "needs review", and stays with Tweety. That Falco flies and Opus does not
is as clear as before.

## Historical background

In 1977 Nuel Belnap described what a computer can receive from multiple
sources, including both support and opposition to the same statement. The
animal example gives a concrete use for keeping those two pieces of evidence
separate, even when they arrive together.
[Belnap, A Useful Four-Valued Logic](https://link.springer.com/chapter/10.1007/978-94-010-1161-7_2)

## What we tell eyemind

The facts say what is usual for a kind of animal. A yes and a no are two facts that can stand next to each other, and the rule `conflict` looks for both.

```markdown
<!-- Rules about animals can point in opposite directions. Shows yes and no as two separate facts, so that a conflict
     becomes a conclusion of its own and spoils nothing else. After Nuel Belnap, "A Useful Four-Valued
     Logic" (1977). -->

# Does Tweety fly?

Birds fly. Penguins do not. Tweety is a bird **and** a penguin.

## Facts

- is(Tweety, bird)
- is(Tweety, penguin)
- is(Falco, bird)
- is(Opus, penguin)
- is(Batsy, mammal)
- is(Batsy, bat)
- is(Nemo, fish)
- is(Mythic, bird)

Somebody saw that Mythic does not fly.

- seen(Mythic, flies, no)

What we think of each kind of animal.

- usual(bird, flies, yes)
- usual(bird, "has wings", yes)
- usual(penguin, flies, no)
- usual(mammal, "has wings", no)
- usual(bat, flies, yes)
- usual(bat, "has wings", yes)
- usual(fish, swims, yes)
- usual(fish, "has wings", no)

## Rules

### evidence(?animal, ?what, ?answer) if

- is(?animal, ?kind)
- usual(?kind, ?what, ?answer)

### evidence(?animal, ?what, ?answer) if

- seen(?animal, ?what, ?answer)

### conflict(?animal, ?what) if

- evidence(?animal, ?what, yes)
- evidence(?animal, ?what, no)

Without a conflict we can rely on the answer.

### safely(?animal, ?what, ?answer) if

- evidence(?animal, ?what, ?answer)
- not conflict(?animal, ?what)

### moves(?animal, flying) if

- safely(?animal, flies, yes)

### moves(?animal, walking) if

- safely(?animal, flies, no)

## Questions

- conflict(?animal, ?what)
- safely(?animal, ?what, ?answer)
- moves(?animal, ?how)

## Checks

What is safe has one answer, and a conflict has two.

### safely(?animal, ?what, ?answer) only if

- is(?animal, ?kind)
- count(evidence(?animal, ?what, ?any)) = 1

### conflict(?animal, ?what) only if

- count(evidence(?animal, ?what, ?any)) = 2

### moves(?animal, ?how) only if

- count(moves(?animal, ?any)) = 1
- not conflict(?animal, flies)

## Expectations

- [x] conflict(Tweety, flies)
- [x] conflict(Mythic, flies)
- [x] conflict(Batsy, "has wings")
- [x] safely(Falco, flies, yes)
- [x] safely(Tweety, "has wings", yes)
- [x] moves(Opus, walking)
- [x] moves(Batsy, flying)
- [ ] moves(Tweety, walking)
- [ ] safely(Nemo, flies, no)
```

## What eyemind concludes

```text
### conflict(?animal, ?what)

- conflict(Batsy, has wings)
- conflict(Mythic, flies)
- conflict(Tweety, flies)

### safely(?animal, ?what, ?answer)

- safely(Batsy, flies, yes)
- safely(Falco, flies, yes)
- safely(Falco, has wings, yes)
- safely(Mythic, has wings, yes)
- safely(Nemo, has wings, no)
- safely(Nemo, swims, yes)
- safely(Opus, flies, no)
- safely(Tweety, has wings, yes)

### moves(?animal, ?how)

- moves(Batsy, flying)
- moves(Falco, flying)
- moves(Opus, walking)
```

Three conflicts need somebody who looks at them: Tweety and Mythic for flying, and Batsy for its wings. Falco flies and Opus walks. About Nemo and flying nobody
says anything, and so the page does not either.

## What the proof establishes

The verdict is **checked**. A safe answer rests on an absence, and the checker confirms the complete list of conflicts.

## Try it

```sh
node bin/eyemind.js examples/paraconsistent-animals-md.md
node bin/eyemind.js --prove-and-check --to md examples/paraconsistent-animals-md.md
```

Add `- seen(Falco, flies, no)` and remove the expectations. Falco gets a conflict too, and nothing changes for Opus.
