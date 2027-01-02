# Players who need no rest in Logic Markdown

*Two players are ready, because nothing says that they need rest.*

[negation-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/negation-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/negation-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/negation-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/negation-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=negation-md)

## The question

Milo, Luna and Rex are players, and Luna is tired. A tired player needs
rest, and a player is ready when nothing says they need rest. Who is ready,
and how many are?

## Intuitive answer

Milo and Rex, so two. Luna is tired and needs rest. Nobody is listed as "ready". You are ready when there is no reason
to rest. So first find out who needs rest, all of them, and only then look who is left. In the other order you might
send Luna onto the field.

## Historical background

Negation as failure could already be implemented in Planner, but its
semantics remained an open issue until 1978, when Keith Clark showed it
correct with respect to the completion of a program, in a paper published
in *Logic and Data Bases*. The completion semantics is
closely related to the closed world assumption. Prolog provides it as
`\+/1`, which this example uses to select the players with no recorded
need for rest.
[Negation as failure](https://en.wikipedia.org/wiki/Negation_as_failure) · [Prolog](https://en.wikipedia.org/wiki/Prolog)

## What we tell eyemind

The rule about `ready` comes first, although it needs the rule after it. The order on the page does not matter.

```markdown
<!-- Players can join a game when nothing on the page says that they need rest. Shows `not`, which waits
     until the rules it depends on are finished. Absent means absent on this page. -->

# Who is ready to play?

Milo, Luna and Rex want to play. Luna is tired.

## Facts

- player(Milo)
- player(Luna)
- player(Rex)

- tired(Luna)

## Rules

### ready(?who) if

- player(?who)
- not needs(?who, rest)

### needs(?who, rest) if

- tired(?who)

### eager(?who) if

- player(?who)
- not tired(?who)

### team(?number) if

- ?number = count(ready(?who))

## Questions

- ready(?who)
- eager(?who)
- team(?number)

## Checks

Nobody who plays is tired.

### ready(?who) only if

- player(?who)
- not tired(?who)

### eager(?who) only if

- ready(?who)

## Expectations

- [ ] needs(Milo, rest)
- [x] needs(Luna, rest)
- [ ] ready(Luna)
- [x] team(2)
```

## What eyemind concludes

```text
### ready(?who)

- ready(Milo)
- ready(Rex)

### eager(?who)

- eager(Milo)
- eager(Rex)

### team(?number)

- team(2)
```

Milo and Rex are ready and eager. Luna is neither.

## What the proof establishes

The verdict is **checked**. The checker confirms the complete list of who needs rest, and finds no Milo and no Rex in it.

## Try it

```sh
node bin/eyemind.js examples/negation-md.md
node bin/eyemind.js --prove-and-check --to md examples/negation-md.md
```

Add `- tired(Rex)` and remove the expectations. Only Milo is left. A new fact can take a conclusion away.
