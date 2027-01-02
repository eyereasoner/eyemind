# Birds that fly by default in Logic Markdown

*Birds fly, unless something is known that defeats it.*

[birds-by-default-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/birds-by-default-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/birds-by-default-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/birds-by-default-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/birds-by-default-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=birds-by-default-md)

## The question

Birds normally fly, and penguins do not. What do we conclude about Tweety, a
bird, and Polly, a penguin?

## Intuitive answer

Tweety flies and Polly does not. You reason like this all day: a bird flies, unless there is something the matter.
Nothing is known about Tweety, so it flies. Polly is a penguin, and that is such a something. If you hear tomorrow
that Tweety is a penguin too, you take it back.

## Historical background

That birds usually fly, and that a penguin is an exception, is a standard
illustration of conclusions that new knowledge can take back. The study of such
reasoning grew in the late 1970s with, among others, John McCarthy, Drew
McDermott, Jon Doyle and Raymond Reiter, and the journal *Artificial
Intelligence* gave it an issue in 1980. This example uses the simplest form, a
rule that tests that something is not known.
[Stanford Encyclopedia of Philosophy, Non-monotonic Logic](https://plato.stanford.edu/entries/logic-nonmonotonic/)

## What we tell eyemind

The word `not` asks what is *not known*. So the third rule is a default: it holds until something on the page defeats it.

```markdown
<!-- Birds normally fly, but penguins are abnormal birds. Tweety is a bird and Polly a
     penguin. Shows `not` as a default that new knowledge can defeat, and a second
     rule that waits until the first is settled. -->

# Does it fly?

Birds normally fly, and penguins do not.

## Facts

- bird(Tweety)
- penguin(Polly)

## Rules

A penguin is a bird, and not a normal one.

### bird(?bird) if

- penguin(?bird)

### abnormal(?bird) if

- penguin(?bird)

A bird flies unless we know that it is abnormal.

### flies(?bird) if

- bird(?bird)
- not abnormal(?bird)

Only then do we know which birds stay on the ground.

### grounded(?bird) if

- bird(?bird)
- not flies(?bird)

## Questions

- flies(?bird)
- grounded(?bird)

## Checks

No bird does both.

### flies(?bird) only if

- bird(?bird)
- not penguin(?bird)
- not grounded(?bird)

## Expectations

- [x] flies(Tweety)
- [x] grounded(Polly)
- [ ] flies(Polly)
```

## What eyemind concludes

```text
### flies(?bird)

- flies(Tweety)

### grounded(?bird)

- grounded(Polly)
```

Nothing says that Tweety is abnormal, so Tweety flies. Polly is a penguin, therefore a bird and abnormal, and stays on the ground.

## What the proof establishes

The verdict is **checked**. Both answers depend on what is absent, so the proof lists every conclusion, and the checker confirms that the
lists are complete before it accepts that something is missing from them.

## Try it

```sh
node bin/eyemind.js examples/birds-by-default-md.md
node bin/eyemind.js --prove-and-check --to md examples/birds-by-default-md.md
```

Add `- penguin(Tweety)` and remove the expectation that Tweety flies. Now no bird flies: one more fact took a conclusion away.
