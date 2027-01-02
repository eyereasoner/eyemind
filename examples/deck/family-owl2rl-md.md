# A family with OWL 2 RL in Logic Markdown

*Two names for one father are no problem, until the data says that they are two people.*

[family-owl2rl-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/family-owl2rl-md.md) · [data/family-owl2rl-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/family-owl2rl-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/family-owl2rl-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/family-owl2rl-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/family-owl2rl-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=family-owl2rl-md)

## The question

Alice is Bob's parent. Bob has two named fathers, Charles and Charlie, and
the father property is functional. The graph also states that Charles and
Charlie are different individuals.

Which relationships follow, and which assertions conflict?

## Intuitive answer

Charles and Charlie must be one and the same, and the data says that they are not. That is the conflict. Somebody can have
only one father here, so two names must point at the same person. If nobody had said that they differ, there would be
no problem: one person can have two names. With a contradiction in the data, the page answers nothing.

## Historical background

Not every ontology can be handled by rules alone. When W3C published OWL 2
in 2009, it came with profiles, subsets chosen for one kind of use. The RL
profile is the one for rule engines, and its specification prints the rules
in tables. This family uses three of them. A chain gives a grandparent, a
functional property makes two fathers one, and a stated difference between
those two is then a contradiction.
[OWL 2 Profiles, 2009](https://www.w3.org/TR/2009/REC-owl2-profiles-20091027/)

## What we tell eyemind

The page asks for grandparents, and for two names of one father. With `--owl2rl` the profile looks at the data first, and there it goes wrong.

```markdown
<!-- Bob has one father, and the data gives two names that should be different people. The OWL 2 RL profile finds the contradiction. Shows a page that
     refuses to answer when its data cannot be true. -->

# Can this family exist?

Everyone has one father. Bob's is called Charles, and Charlie, and **those are two people**.

## Data

- grandparent(?who, ?old) is [grandparent]
- father(?who, ?father) is [father]
- same(?one, ?other) is [same as]

## Rules

### names(?father, ?other) if

- father(?who, ?father)
- same(?father, ?other)
- ?father != ?other

## Questions

- grandparent(?who, ?old)
- names(?father, ?other)

## Checks

### names(?father, ?other) only if

- names(?other, ?father)

[grandparent]: https://example.org/family#grandparent
[father]: https://example.org/family#father
[same as]: http://www.w3.org/2002/07/owl#sameAs
```

## What eyemind concludes

```text
The facts and rules contradict each other, so no question has an answer.
```

The page gives no answer. Something follows from facts that cannot all be true, and then nothing can be relied on.

## What the proof establishes

The verdict is **checked**: the proof shows the contradiction itself. The checker follows both names to one father, and finds the statement that they are different.

## Try it

```sh
node bin/eyemind.js --owl2rl examples/family-owl2rl-md.md examples/data/family-owl2rl-md.ttl
node bin/eyemind.js --prove-and-check --to md --owl2rl examples/family-owl2rl-md.md examples/data/family-owl2rl-md.ttl
```

Remove the line with `owl:differentFrom` from the data. The page answers now: Alice has a grandparent with two names, Charles and Charlie.
