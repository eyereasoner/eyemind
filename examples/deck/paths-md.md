# A restricted route through a cycle in Logic Markdown

*Follow who follows whom around a circle of three, and get back to the start.*

[paths-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/paths-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/paths-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/paths-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/paths-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=paths-md)

## The question

Ada follows Ben, Ben follows Cara, and Cara follows Ada. Every link is a
route, and a route extends by one more link when that link ends at Ada. Who
reaches Ada?

## Intuitive answer

Cara and Ben. Cara follows Ada directly, and Ben does by way of Cara. They stand in a circle, so you would expect that
Ada reaches herself too. But a route grows here only by a last step that ends at Ada. Ada gets to Ben, and Ben does
not follow Ada directly, so there it ends.

## Historical background

Datalog became a separate area around 1977, when Hervé Gallaire and Jack
Minker organized a workshop on logic and databases; David Maier is credited
with coining the name. Its standard example derives `path` from `edge`
with a recursive rule, and evaluation repeats until a fixed point, so it
always terminates. This example restricts that recursive rule to links
that end at Ada, so it finds fewer paths through the cycle.
[Datalog](https://en.wikipedia.org/wiki/Datalog)

## What we tell eyemind

The goal is a fact. The rules look only for who reaches that goal, and not for all pairs.

```markdown
<!-- Ada follows Ben, Ben follows Cara, and Cara follows Ada. Shows recursion around a cycle, for one goal
     only, which ends because no new fact appears. -->

# Who reaches Ada?

Three people follow each other in a circle. Can a message go round and come back?

## Facts

- follows(Ada, Ben)
- follows(Ben, Cara)
- follows(Cara, Ada)

- goal(Ada)

## Rules

Look back from the goal.

### reaches(?from, ?goal) if

- goal(?goal)
- follows(?from, ?goal)

### reaches(?from, ?goal) if

- follows(?from, ?next)
- reaches(?next, ?goal)

## Questions

- reaches(?who, Ada)
- reaches(Ben, Ada)

## Checks

Whoever reaches the goal follows someone.

### reaches(?who, ?goal) only if

- follows(?who, ?next)
- goal(?goal)

## Expectations

- [x] reaches(Ada, Ada)
- [x] reaches(Ben, Ada)
- [x] reaches(Cara, Ada)
- [ ] reaches(Ada, Ben)
```

## What eyemind concludes

```text
### reaches(?who, Ada)

- reaches(Ada, Ada)
- reaches(Ben, Ada)
- reaches(Cara, Ada)

### reaches(Ben, Ada)

Yes.
```

All three reach Ada, and Ada too, once around the circle.

## What the proof establishes

The verdict is **checked**. The checker follows each way through the circle. That a circle has no end is no problem: after three people there is nobody new.

## Try it

```sh
node bin/eyemind.js examples/paths-md.md
node bin/eyemind.js --prove-and-check --to md examples/paths-md.md
```

Add `- follows(Dan, Ada)`. Dan reaches Ada, but nobody reaches Dan.
