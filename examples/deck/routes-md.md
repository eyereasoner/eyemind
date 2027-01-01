# A day of track repairs in Logic Markdown

*Trace a journey around a loop while avoiding a closed station.*

[routes-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/routes-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/routes-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/routes-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/routes-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=routes-md)

## The question

Can we get to Hill from the Depot while Museum is closed?

## Intuitive answer

No. Walk along the tracks from the Depot and tick off every stop you reach, but do not enter Museum. You get to
Market, Park and East Pier. The only way to Hill goes through Museum. Round the loop you can keep walking, but that
brings nothing new.

## Historical background

Konrad Zuse invented breadth-first search in 1945, in a rejected doctoral
thesis that was not published until 1972. Edward F. Moore found the method
again in 1959 and used it for the shortest way out of a maze. It visits
every place once, so a loop cannot hold it up. The rounds of rules in this
example do the same with the stops of the line.
[Breadth-first search](https://en.wikipedia.org/wiki/Breadth-first_search)

## What we tell eyemind

A train counts as an open leg when its destination is not among
the closed ones. Starting from the Depot, follow only those legs.

```markdown
<!-- A rail line loops back to the market. A closed station blocks one branch.
     Negation filters the destinations before recursion extends the journey. -->

# A day of track repairs

Starting at the **Depot**, where can we go without entering a closed station?
Each train runs in the direction shown.

## Facts

A train runs from the first stop to the second.

- train(Depot, Market)
- train(Market, Park)
- train(Park, Market)
- train(Park, East Pier)
- train(Market, Museum)
- train(Museum, Hill)

- closed(Museum)

## Rules

### openLeg(?from, ?to) if

- train(?from, ?to)
- not closed(?to)

### reachable(?stop) if

- openLeg(Depot, ?stop)

### reachable(?stop) if

- reachable(?via)
- openLeg(?via, ?stop)

## Questions

- reachable(?stop)
- reachable(Hill)

## Checks

Whatever the route, the last train goes to an open station.

### reachable(?stop) only if

- train(?from, ?stop)
- not closed(?stop)

## Expectations

- [x] reachable(East Pier)
- [ ] reachable(Museum)
- [ ] reachable(Hill)
```

## What eyemind concludes

```text
### reachable(?stop)

- reachable(East Pier)
- reachable(Market)
- reachable(Park)
```

The page also has a check, which looks at the result in a second way:

```text
- [x] reachable(?stop): holds for 3 answers, shares only train and closed
```

## What the proof establishes

Market and Park form a loop, and Park connects to East Pier. The only
route to Hill goes through Museum, so the second answer is No. The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/routes-md.md
node bin/eyemind.js --explain examples/routes-md.md
node bin/eyemind.js --prove-and-check --to md examples/routes-md.md
```

Remove the fact that the Museum is closed. Both unchecked expectations now need a tick. Run again to see five reachable stops.
