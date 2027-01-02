# Who killed Aunt Agatha in Logic Markdown

*Whatever else is true in Dreadbury Mansion, only one person can have done it.*

[aunt-agatha-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/aunt-agatha-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/aunt-agatha-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/aunt-agatha-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/aunt-agatha-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=aunt-agatha-md)

## The question

Someone who lives in Dreadbury Mansion killed Aunt Agatha. Agatha, the
butler and Charles live there, and nobody else does. A killer hates the
victim and is never richer. Charles hates no one Agatha hates. Agatha hates
everyone except the butler. The butler hates everyone not richer than
Agatha and everyone Agatha hates. No one hates everyone, and Agatha is not
the butler. Who did it, and does the answer hold whatever else is true?

## Intuitive answer

Agatha did it herself, and that holds whatever else is true. Strike out the others. A killer hates the victim. Agatha
hates herself, and Charles hates nobody she hates, so it was not Charles. Suppose it was the butler. Then the butler
is not richer than Agatha, and so hates himself, and also Agatha and Charles. But nobody hates everyone. Only Agatha
is left.

## Historical background

Francis Jeffry Pelletier collected the Dreadbury Mansion puzzle as problem
55 of his 1986 *Seventy-five Problems for Testing Automatic Theorem
Provers*. The TPTP library keeps it as PUZ001, "Who killed Aunt Agatha",
with the conclusion that Agatha killed herself and the status Theorem. A
theorem must hold in every situation the clues allow, so this example finds
every such situation and checks the killer in each.
[TPTP problem PUZ001+1](https://seetptp.tptp.org/file/TPTPWorld/TPTP/Problems/PUZ/PUZ001+1.p)

## What we tell eyemind

Each clue is one rule. Where a clue leaves a choice, the rule says `or`, and where it forbids something, `never`.

```markdown
<!-- The Dreadbury Mansion puzzle, problem 55 of F. J. Pelletier's "Seventy-five Problems for Testing Automatic Theorem
     Provers" (1986). Shows `or` and `never` for what the clues leave open, and `certain` for what
     holds in every case. -->

# Who killed Aunt Agatha?

Somebody in the house did it. The clues do not say who hates whom in every detail. **Is the killer certain all the same?**

## Facts

- lives(Agatha)
- lives(butler)
- lives(Charles)

## Rules

One of the three did it.

### killed(Agatha) or killed(butler) or killed(Charles)

A killer hates the victim.

### hates(?killer, Agatha) if

- killed(?killer)

And a killer is never richer than the victim.

### never richer(?killer) if

- killed(?killer)

Charles hates nobody whom Agatha hates.

### never hates(Charles, ?who) if

- hates(Agatha, ?who)

Agatha hates everybody except the butler.

### hates(Agatha, Agatha) if

- lives(Agatha)

### hates(Agatha, Charles) if

- lives(Charles)

The butler hates everybody who is not richer than Agatha.

### richer(?who) or hates(butler, ?who) if

- lives(?who)

The butler hates everybody whom Agatha hates.

### hates(butler, ?who) if

- hates(Agatha, ?who)

Nobody hates everybody.

### never if

- hates(?who, Agatha)
- hates(?who, butler)
- hates(?who, Charles)

## Questions

- certain killed(?who)
- certain never killed(?who)
- certain richer(?who)
- open richer(?who)

## Checks

### lives(?who) only if

- certain hates(butler, Agatha)
- certain richer(butler)
- certain never hates(Charles, Agatha)

## Expectations

- [x] certain killed(Agatha)
- [x] certain never killed(butler)
- [x] certain never killed(Charles)
- [ ] certain richer(Agatha)
```

## What eyemind concludes

```text
### certain killed(?who)

- certain killed(Agatha)

### certain never killed(?who)

- certain never killed(Charles)
- certain never killed(butler)

### certain richer(?who)

- certain richer(butler)

### open richer(?who)

- open richer(Agatha): richer(butler), hates(butler, Agatha), never killed(butler), never richer(Agatha), never hates(butler, butler)
- open richer(Charles): richer(butler), hates(butler, Charles), never killed(butler), never richer(Charles), never hates(butler, butler)
```

Agatha did it herself, in every case that the clues allow. The butler is certainly richer than Agatha, and that is what clears the butler.

## What the proof establishes

The verdict is **checked**. A case fixes what the clues leave open. The checker sees that the killer is the same in each case, and that none is forgotten.

## Try it

```sh
node bin/eyemind.js examples/aunt-agatha-md.md
node bin/eyemind.js --prove-and-check --to md examples/aunt-agatha-md.md
```

Remove the last rule, that nobody hates everybody, and the checks and expectations. Now it can be the butler as well, and the killer is no longer certain.
