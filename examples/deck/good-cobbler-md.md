# A good cobbler in Logic Markdown

*Read the trade out of the words good cobbler, without saying that Joe is good.*

[good-cobbler-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/good-cobbler-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/good-cobbler-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/good-cobbler-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/good-cobbler-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=good-cobbler-md)

## The question

Joe is described as "good cobbler", kept together as one ordered list. How
can a rule read the trade out of that list, and classify Joe by it?

## Intuitive answer

By holding up a template: "good", and then a blank. "Good cobbler" fits, and the blank turns out to be cobbler. So the
rule reads that Joe is a cobbler. The order matters, and that is why the two words stay together in one list.

## Historical background

Peter Geach's 1956 essay "Good and Evil" used the dependence of "good" on
the noun it modifies to explain why some ordinary inferences fail: a good
cobbler need not be a good man. The example therefore keeps the quality and
the trade together in one RDF list, and a pattern recovers the trade from
its position in the list.
[Geach, Good and Evil, Analysis 17(2), 1956](https://doi.org/10.1093/analys/17.2.33)

## What we tell eyemind

The pattern `(good, ?trade)` is the template: one word is given, and the other one is a blank.

```markdown
<!-- "Good cobbler" stays together as a list of two words. Shows a pattern that reads the trade from its place, after
     Peter Geach, "Good and Evil" (1956): whoever is a good cobbler need not be a good person. -->

# What is Joe good at?

Joe is a *good cobbler*. That makes Joe a cobbler. It does **not** make Joe good at everything.

## Facts

- is(Joe, (good, cobbler))
- is(Mia, (tired, baker))

## Rules

### trade(?person, ?trade) if

- is(?person, (?quality, ?trade))

### skilled(?person, ?trade) if

- is(?person, (good, ?trade))

## Questions

- trade(?person, ?trade)
- skilled(?person, ?trade)

## Checks

### skilled(?person, ?trade) only if

- trade(?person, ?trade)
- is(?person, ?words)
- good in ?words

### trade(?person, ?trade) only if

- is(?person, ?words)
- ?trade in ?words
- ?trade != good

## Expectations

- [x] trade(Joe, cobbler)
- [x] skilled(Joe, cobbler)
- [x] trade(Mia, baker)
- [ ] skilled(Mia, baker)
```

## What eyemind concludes

```text
### trade(?person, ?trade)

- trade(Joe, cobbler)
- trade(Mia, baker)

### skilled(?person, ?trade)

- skilled(Joe, cobbler)
```

Joe is a cobbler, and good at that. Mia is a baker, and the page does not know how good.

## What the proof establishes

The verdict is **checked**. The checker holds the same template against the facts.

## Try it

```sh
node bin/eyemind.js examples/good-cobbler-md.md
node bin/eyemind.js --prove-and-check --to md examples/good-cobbler-md.md
```

Add `- is(Joe, (slow, painter))`. Joe has two trades now, and is good at one of them.
