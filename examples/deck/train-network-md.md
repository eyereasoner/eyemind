# A railway network with cycles in Logic Markdown

*Follow the trains from Amsterdam around a loop, and find the one city they never reach.*

[train-network-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=train-network-md)

## The question

Which cities can you reach from Amsterdam? Can a trip return to Amsterdam?

## Intuitive answer

Brussels, Paris and Lyon, and yes, you can also return to Amsterdam. Follow the trains and tick off every city you
visit. When no train leads to a new city, you are done. London has no tick, so you cannot get there.

## Historical background

The first railway in the Netherlands opened in 1839 on the short stretch
between Amsterdam and Haarlem. Within eight years it reached The Hague and
Rotterdam. From then on a traveller could ask which cities a chain of trains
reaches. Mathematically that is the *transitive closure* of the direct
links, and the rules here compute it.
[Rail transport in the Netherlands](https://en.wikipedia.org/wiki/Rail_transport_in_the_Netherlands) · [Transitive closure](https://en.wikipedia.org/wiki/Transitive_closure)

## What we tell eyemind

The first rule takes one train, and the second one adds another train to any trip. A city is unreachable when no trip is left that gets there.

```markdown
<!-- Trains run between five cities, some both ways. Shows recursion through loops of the network, and `not`
     for the city that no chain of trains reaches. -->

# Where can you get from Amsterdam?

Take one train after the other. You may come back to a city, but it brings **nothing new**.

## Facts

- city(Amsterdam)
- city(Brussels)
- city(Paris)
- city(Lyon)
- city(London)

- train(Amsterdam, Brussels)
- train(Brussels, Amsterdam)
- train(Brussels, Paris)
- train(Paris, Brussels)
- train(Paris, Lyon)
- train(London, Paris)

## Rules

### reaches(?from, ?to) if

- train(?from, ?to)

### reaches(?from, ?to) if

- reaches(?from, ?change)
- train(?change, ?to)

### unreachable(?city) if

- city(?city)
- not reaches(Amsterdam, ?city)

## Questions

- reaches(Amsterdam, ?city)
- unreachable(?city)

## Checks

You arrive by a train, and it came from a city that you can reach, or from Amsterdam itself.

### reaches(Amsterdam, ?city) only if

- train(?last, ?city)
- reaches(Amsterdam, ?last)

Nobody in a city that you reach can take you to an unreachable one.

### unreachable(?city) only if

- city(?city)
- count(reaches(Amsterdam, ?from), train(?from, ?city)) = 0

## Expectations

- [x] reaches(Amsterdam, Amsterdam)
- [x] reaches(Amsterdam, Lyon)
- [ ] reaches(Lyon, Paris)
- [x] unreachable(London)
- [ ] unreachable(Paris)
```

## What eyemind concludes

```text
### reaches(Amsterdam, ?city)

- reaches(Amsterdam, Amsterdam)
- reaches(Amsterdam, Brussels)
- reaches(Amsterdam, Lyon)
- reaches(Amsterdam, Paris)

### unreachable(?city)

- unreachable(London)
```

From Amsterdam you reach Brussels, Paris and Lyon, and you can come back. London has a train to Paris, but none comes from Paris to London.

## What the proof establishes

The verdict is **checked**. For London the checker confirms the complete list of cities that the trains reach. London is not in it.

## Try it

```sh
node bin/eyemind.js examples/train-network-md.md
node bin/eyemind.js --prove-and-check --to md examples/train-network-md.md
```

Add `- train(Paris, London)` and remove the expectations. Then no city is unreachable any more.
