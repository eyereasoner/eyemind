# Fathers we do not know in Logic Markdown

*Keep the father who is known, and add an unnamed one only where none is known.*

[restricted-chase-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/restricted-chase-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/restricted-chase-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/restricted-chase-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/restricted-chase-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=restricted-chase-md)

## The question

Jo's father Bob is supplied, while Ann has no supplied father. Can the
rules keep Bob, generate one father for Ann, and avoid incorrectly flagging
two fathers for Jo?

## Intuitive answer

Yes. First look whether a father is known, and only make one up when there is none. Jo has Bob, so nothing is added.
Ann gets a placeholder. If the rule gave everybody a new father without looking, Jo would end up with two, and a false
alarm would follow.

## Historical background

The 2026 paper on chain stratification examines how chase procedures interact
with missing information. The restricted chase asks whether a rule's
conclusion already has a witness. This example adapts rules L8–L11 of the
paper using Skolem IRIs. The known father illustrates why reuse matters.
[Küchenmeister, Ivliev, Arndt and Krötzsch, Stratified Negation in RDF Rules](https://arxiv.org/abs/2607.28778)

## What we tell eyemind

The rule with `some ?father` first looks whether somebody is named. So it never adds a second father.

```markdown
<!-- Everybody has a father. Jo's is known and Ann's is not. Shows `some ?father` together with `not`, so that only a
     missing father is filled in. Adapted from rules L8 to L11 of N. Kuechenmeister, A. Ivliev, D. Arndt and
     M. Kroetzsch, "Stratified Negation in RDF Rules" (arXiv:2607.28778). -->

# Who is the father?

Everybody has one. Jo's father is Bob. Ann's father is somebody, but **nobody told us who**.

## Facts

- human(Jo)
- human(Ann)

- known(Jo, Bob)

## Rules

### father(?child, ?father) if

- known(?child, ?father)

### named(?child) if

- known(?child, ?father)

Only when nobody is known, there is some father.

### father(?child, ?father) if

- human(?child)
- not named(?child)
- some ?father

### man(?father) if

- father(?child, ?father)

An alarm for a child with two fathers.

### alarm(?child) if

- father(?child, ?one)
- father(?child, ?other)
- ?one != ?other

## Questions

- father(?child, ?father)
- man(?father)
- alarm(?child)

## Checks

Everybody has exactly one father.

### father(?child, ?father) only if

- human(?child)
- man(?father)
- count(father(?child, ?any)) = 1

### man(?father) only if

- count(man(?any)) = 2
- father(?child, ?father)

## Expectations

- [x] father(Jo, Bob)
- [x] man(Bob)
- [ ] alarm(Jo)
```

## What eyemind concludes

```text
### father(?child, ?father)

- father(Ann, *father 1*)
- father(Jo, Bob)

### man(?father)

- man(Bob)
- man(*father 1*)

### alarm(?child)

No answers.
```

Jo's father is Bob. Ann's father is a person without a name. Both are men, and there is no alarm.

## What the proof establishes

The verdict is **checked**. The checker confirms that nobody is named for Ann, and that no child has two fathers.

## Try it

```sh
node bin/eyemind.js examples/restricted-chase-md.md
node bin/eyemind.js --prove-and-check --to md examples/restricted-chase-md.md
```

Remove `- not named(?child)` and the expectations. Jo now gets a second father, and the alarm goes off.
