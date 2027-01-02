# Negation and collection in Logic Markdown

*Alice has two children, and the one that nobody blocked is allowed.*

[graphs-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/graphs-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/graphs-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/graphs-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/graphs-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=graphs-md)

## The question

Alice is the parent of Bob and Carol, and Bob is blocked. Who are Alice's
children, which of them is allowed, and what is the list of her children?

## Intuitive answer

Bob and Carol are her children, and only Carol is allowed. Making the list of children means looking through all links
once. For "allowed" we look for something that is *not* there: nobody blocked Carol. That is only safe when the whole
list of blocked people is known.

## Historical background

Negation as failure concludes that a statement is false when it cannot be
derived; it has been part of logic programming since Planner and early
Prolog. Keith Clark showed in 1978 that it is correct with respect to the
program's completion, which reads the rules' "if" as "if and only if". The
negation here works that way: Carol is allowed because no `blocked` triple
can be found for her.
[Negation as failure, Wikipedia](https://en.wikipedia.org/wiki/Negation_as_failure)

## What we tell eyemind

`not blocked(?child)` looks for something that is not there. `list` collects everybody who is.

```markdown
<!-- Alice is the parent of Bob and Carol, and Bob is blocked. Shows `not` for what is absent and `list` for
     all that is there. -->

# Who is allowed to come?

Alice has two children. One of them is blocked.

## Facts

- parent(Alice, Bob)
- parent(Alice, Carol)

- blocked(Bob)

## Rules

### child(?child, ?parent) if

- parent(?parent, ?child)

### allowed(?child) if

- child(?child, Alice)
- not blocked(?child)

### someone(?parent) if

- parent(?parent, ?child)

### children(?parent, ?list) if

- someone(?parent)
- ?list = list(?child for child(?child, ?parent))

## Questions

- child(?child, ?parent)
- allowed(?child)
- children(?parent, ?list)

## Checks

### allowed(?child) only if

- parent(?parent, ?child)
- not blocked(?child)

The list has every child, and nobody else.

### children(?parent, ?list) only if

- length(?list) = count(parent(?parent, ?child))

## Expectations

- [x] allowed(Carol)
- [ ] allowed(Bob)
- [x] children(Alice, (Bob, Carol))
```

## What eyemind concludes

```text
### child(?child, ?parent)

- child(Bob, Alice)
- child(Carol, Alice)

### allowed(?child)

- allowed(Carol)

### children(?parent, ?list)

- children(Alice, (Bob, Carol))
```

Bob and Carol are the children of Alice, and only Carol is allowed.

## What the proof establishes

The verdict is **checked**. The checker confirms the complete list of children and the complete list of who is blocked.

## Try it

```sh
node bin/eyemind.js examples/graphs-md.md
node bin/eyemind.js --prove-and-check --to md examples/graphs-md.md
```

Add `- parent(Alice, Dan)` and remove the expectations. Dan is allowed as well, and the list has three names.
