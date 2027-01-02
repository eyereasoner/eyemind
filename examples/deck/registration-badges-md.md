# Registration badges in Logic Markdown

*A badge is made out of a name, so you can read from it whose it is.*

[registration-badges-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/registration-badges-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/registration-badges-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/registration-badges-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/registration-badges-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=registration-badges-md)

## The question

Alice and Bob are registered. Which badge belongs to each visitor? Does Alice have a blue badge? Whose badge is `(badge, Bob)`? And somebody who just walks in?

## Intuitive answer

Alice has Alice's badge and Bob has Bob's. There is no blue badge, and `(badge, Bob)` is Bob's. The badge is made out of the name, like a name tag at a conference. So you can read from
the badge whose it is, and two visitors never get the same one. The walk-in gets some badge, of which we know only that it exists.

## Historical background

Skolemization, named after the Norwegian mathematician Thoralf Skolem,
replaces each existentially quantified variable by a term built from a new
function symbol applied to the universal variables before it. It is often
the first step in automated theorem proving. The badge rule here writes
such a witness explicitly: instead of saying that some badge exists, it
names the badge by a term built from the visitor.
[Skolem normal form, Wikipedia](https://en.wikipedia.org/wiki/Skolem_normal_form)

## What we tell eyemind

The badge in the head of the rule is a list with the name in it. `some ?badge` is the other way: there is a badge, and the page gives it a number.

```markdown
<!-- Every visitor who is registered gets a badge. Shows a list as the name of a new thing, next to `some`, which makes a new thing
     without a name. -->

# Whose badge is this?

The badge **has the name in it**. So no two visitors share one.

## Facts

- registered(Alice)
- registered(Bob)

- comes(Alice, Monday)
- comes(Bob, Tuesday)

- seen("a walk-in")

## Rules

### badge(?visitor, (badge, ?visitor)) if

- registered(?visitor)

The desk puts the badges of the day ready.

### ready(?day, ?badge) if

- comes(?visitor, ?day)
- badge(?visitor, ?badge)

A visitor without a name gets a badge too, and we cannot say which.

### spare(?visitor, ?badge) if

- seen(?visitor)
- some ?badge

## Questions

- badge(?visitor, ?badge)
- badge(Alice, blue)
- badge(?visitor, (badge, Bob))
- ready(?day, ?badge)
- spare(?visitor, ?badge)

## Checks

A badge belongs to one visitor, and a visitor has one badge.

### badge(?visitor, ?badge) only if

- registered(?visitor)
- ?visitor in ?badge
- count(badge(?other, ?badge)) = 1
- count(badge(?visitor, ?any)) = 1

### spare(?visitor, ?badge) only if

- seen(?visitor)

## Expectations

- [x] badge(Alice, (badge, Alice))
- [x] badge(Bob, (badge, Bob))
- [x] ready(Monday, (badge, Alice))
- [ ] ready(Monday, (badge, Bob))
- [ ] badge(Alice, blue)
- [ ] badge(Alice, (badge, Bob))
```

## What eyemind concludes

```text
### badge(?visitor, ?badge)

- badge(Alice, (badge, Alice))
- badge(Bob, (badge, Bob))

### badge(Alice, blue)

No.

### badge(?visitor, (badge, Bob))

- badge(Bob, (badge, Bob))

### ready(?day, ?badge)

- ready(Monday, (badge, Alice))
- ready(Tuesday, (badge, Bob))

### spare(?visitor, ?badge)

- spare(a walk-in, *badge 1*)
```

Two badges have a name in them. The answer about the blue badge is no. The walk-in has *badge 1*, a name that is used nowhere else.

## What the proof establishes

The verdict is **checked**. The answer about the blue badge rests on the complete list of badges.

## Try it

```sh
node bin/eyemind.js examples/registration-badges-md.md
node bin/eyemind.js --prove-and-check --to md examples/registration-badges-md.md
```

Add `- registered(Carol)`. There is a badge for Carol at once, and nobody had to think of a name for it.
