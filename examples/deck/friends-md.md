# Friends in Logic Markdown

*A rule derives that Milo is a friend because he likes a cat, while the cat is no friend.*

[friends-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/friends-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/friends-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/friends-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/friends-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=friends-md)

## The question

Milo likes Luna, and Luna is a cat. In this program a friend is someone who
likes a cat. Who is a friend, and is Luna one too?

## Intuitive answer

Milo is a friend, and Luna is not. Here the word means "somebody who likes a cat", and Milo likes Luna. Nobody wrote
that Luna likes Milo, or any other cat. Liking goes in one direction, and a program does not turn it around by itself.

## Historical background

Rules like the one here are Horn clauses, named after the logician Alfred
Horn, who pointed out their significance in 1951. A definite clause, a Horn
clause with exactly one positive literal, is either a fact or a rule, and
resolving goals against such clauses is the basis of SLD resolution, the
inference rule used to implement Prolog. The fact that Milo likes Luna and
the rule that a friend likes a cat are two such clauses.
[Horn clause, Wikipedia](https://en.wikipedia.org/wiki/Horn_clause)

## What we tell eyemind

The rule has two conditions that share `?pet`: the one who is liked must be the cat.

```markdown
<!-- Milo likes Luna, and Luna is a cat. On this page a friend is someone who likes a cat.
     Shows a rule that joins two facts, and that liking goes in one direction only. -->

# Who is a friend?

A friend is someone who likes a cat. Milo likes Luna. Is Luna a friend too?

## Facts

- likes(Milo, Luna)
- cat(Luna)

## Rules

### friend(?person) if

- likes(?person, ?pet)
- cat(?pet)

## Questions

- friend(?person)
- friend(Luna)
- likes(?person, Luna)
- likes(Milo, ?pet)

## Checks

Here no cat likes a cat, so no cat is a friend.

### friend(?person) only if

- likes(?person, ?pet)
- not cat(?person)

## Expectations

- [x] friend(Milo)
- [ ] friend(Luna)
```

## What eyemind concludes

```text
### friend(?person)

- friend(Milo)

### friend(Luna)

No.

### likes(?person, Luna)

- likes(Milo, Luna)

### likes(Milo, ?pet)

- likes(Milo, Luna)
```

Milo is the only friend. The last two questions read the same fact from both ends: who likes Luna, and whom does Milo like?

## What the proof establishes

The verdict is **checked**. Milo is a friend by the rule, from the two facts on the page. That Luna is none rests on the complete list
of friends: no fact says that Luna likes anybody.

## Try it

```sh
node bin/eyemind.js examples/friends-md.md
node bin/eyemind.js --prove-and-check --to md examples/friends-md.md
```

Add `- likes(Luna, Milo)`. Luna is still no friend, because Milo is not a cat.
