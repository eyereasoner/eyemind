# A day of track repairs in Logic Markdown

*Trace a journey around a loop while avoiding a closed station.*

[routes-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/routes-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/routes-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/routes-md.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/routes-md.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=routes-md)

## The question

Can we get to Hill from the Depot while Museum is closed?

## Historical background

The [SWI-Prolog manual](https://www.swi-prolog.org/pldoc/man?section=tabling-non-termination)
uses rail connections to explain how a recursive search can revisit the
same question. Its example uses tabling. Here forward rules add each stop
once, even when two trains make a loop.

## What we tell eyemind

A train counts as an open leg when its destination is absent from the
closure table. Starting from the Depot, follow only those legs.

```markdown
<!-- A rail line loops back to the market. A closed station blocks one branch.
     Negation filters the destinations before recursion extends the journey. -->

# A day of track repairs

Starting at the **Depot**, where can we go without entering a closed station?
Each train runs in the direction shown.

## Facts

### train

| From | To |
| --- | --- |
| Depot | Market |
| Market | Park |
| Park | Market |
| Park | "East Pier" |
| Market | Museum |
| Museum | Hill |

### closed

| Station |
| --- |
| Museum |

## Rules

### openLeg(?from, ?to)

- train(?from, ?to)
- not closed(?to)

### reachable(?stop)

- openLeg(Depot, ?stop)

### reachable(?stop)

- reachable(?via)
- openLeg(?via, ?stop)

## Questions

- reachable(?stop)
- reachable(Hill)

## Expectations

- [x] reachable("East Pier")
- [ ] reachable(Museum)
- [ ] reachable(Hill)
```

## What eyemind concludes

```text
| stop |
| --- |
| "East Pier" |
| Market |
| Park |
```

## What the proof establishes

Market and Park form a loop, and Park connects to East Pier. The only
route to Hill goes through Museum, so the second answer is No. The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/routes-md.md
node bin/eyemind.js --explain examples/routes-md.md
node bin/eyemind.js --prove-and-check examples/routes-md.md
```

Remove the row for Museum from the closed table. Both unchecked expectations now need a tick. Run again to see five reachable stops.
