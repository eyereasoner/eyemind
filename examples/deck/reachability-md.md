# Reachability in Logic Markdown

*Follow one-way roads through a loop and find all twelve pairs of places.*

[reachability-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/reachability-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/reachability-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/reachability-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/reachability-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=reachability-md)

## The question

Picture four places, a, b, c and d, joined by one-way roads:

```text
a ──▶ b ──▶ c ──▶ d
▲           │
└───────────┘
```

From a you can drive to b, from b to c, and from c either back to a or on
to d. Nothing leaves d.

A careless search could drive round the loop a → b → c → a forever.

**From each place, which places can you reach, and does the reasoning stop?**

## Intuitive answer

From a, b and c you can reach every place, and from d none. And yes, it stops. Keep a list of the trips you have found
and add only new ones. Driving round the loop once more gives nothing new, and with four places there are only so many
trips. When a round adds nothing, you are done.

## Historical background

Computing which nodes of a graph reach which is the transitive closure of
its edge relation. Bernard Roy described nearly the same method in 1959,
and Stephen Warshall published an approach for transitive closure in 1962,
the year Robert Floyd published the related shortest-path algorithm.
Those algorithms work over a matrix; this example reaches the same closure
with two rules, applied in rounds until nothing new is derived.
[Floyd–Warshall algorithm, Wikipedia](https://en.wikipedia.org/wiki/Floyd%E2%80%93Warshall_algorithm)

## What we tell eyemind

Two rules describe every route: one road, or a route with one more road.

```markdown
<!-- Which places can you reach along one-way roads? Three of the four roads form a loop.
     Shows recursion over a graph with a cycle, which ends when no new pair appears. -->

# Where can you get?

The roads go one way: from a to b, from b to c, from c back to a, and from c to d.

## Facts

- road(a, b)
- road(b, c)
- road(c, a)
- road(c, d)

## Rules

### reach(?from, ?to) if

- road(?from, ?to)

### reach(?from, ?to) if

- reach(?from, ?middle)
- road(?middle, ?to)

### pairs(?number) if

- ?number = count(reach(?from, ?to))

## Questions

- reach(?from, ?to)
- pairs(?number)

## Checks

Who leaves must take a road, and who arrives must have come by one.

### reach(?from, ?to) only if

- road(?from, ?next)
- road(?last, ?to)

## Expectations

- [x] pairs(12)
- [x] reach(a, a)
- [ ] reach(d, a)
```

## What eyemind concludes

```text
### reach(?from, ?to)

- reach(a, a)
- reach(a, b)
- reach(a, c)
- reach(a, d)
- reach(b, a)
- reach(b, b)
- reach(b, c)
- reach(b, d)
- reach(c, a)
- reach(c, b)
- reach(c, c)
- reach(c, d)

### pairs(?number)

- pairs(12)
```

From a, b and c you reach all four places, also the place where you started. From d no road leaves.

## What the proof establishes

The verdict is **checked**. The checker confirms that the list of pairs is complete: no road adds another one. That is also why the loop does no harm.

## Try it

```sh
node bin/eyemind.js examples/reachability-md.md
node bin/eyemind.js --prove-and-check --to md examples/reachability-md.md
```

Add `- road(d, a)` and remove the expectations about the pairs and d. Now every place reaches every place, which makes 16 pairs.
