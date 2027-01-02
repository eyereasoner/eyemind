# Eulerian circuits in named graphs in Logic Markdown

*Walk every line once and come back: only the first of three networks allows it.*

[eulerian-circuit-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/eulerian-circuit-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/eulerian-circuit-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/eulerian-circuit-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/eulerian-circuit-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=eulerian-circuit-md)

## The question

Can you start and finish at the same vertex while traversing every
undirected edge exactly once? Three networks ask it: one of six vertices,
an open chain and two disjoint triangles.

## Intuitive answer

In the first network, yes. In the other two, no. Each time you pass through a point, you use one edge to come in and
one to leave, so every point needs an even number of edges. The chain has loose ends, where you get stuck. The
triangles are each fine, but there is no way from the one to the other.

## Historical background

Leonhard Euler's *Solutio problematis ad geometriam situs pertinentis*,
written in 1735 and published in 1741, settled the Königsberg bridge
problem by reducing it to the number of bridges meeting each land mass, the
degrees of the vertices of a graph. In a closed walk each arrival at a
vertex pairs with a departure, so every degree must be even. The example
applies the same parity test, together with connectivity, to each network.
[Euler's original paper, Euler Archive](https://scholarlycommons.pacific.edu/euler-works/53/)

## What we tell eyemind

The page does not look for the walk itself. Two tests are enough: no odd points, and everything connected.

```markdown
<!-- Three networks of points and lines. Shows recursion for what can be reached, a count of the lines at each point, and a verdict for each
     network. -->

# Can you walk every line once and come home?

Each time you visit a point, you use one line to come in and one to go out. So look for a point with an **odd** number of lines.

## Facts

Network and the two ends of each line.

- line(six, 1, 2)
- line(six, 1, 3)
- line(six, 1, 5)
- line(six, 1, 6)
- line(six, 2, 3)
- line(six, 2, 4)
- line(six, 2, 6)
- line(six, 3, 4)
- line(six, 3, 6)
- line(six, 4, 5)
- line(six, 4, 6)

- line(chain, 1, 2)
- line(chain, 2, 3)

- line(triangles, 1, 2)
- line(triangles, 2, 3)
- line(triangles, 3, 1)
- line(triangles, 4, 5)
- line(triangles, 5, 6)
- line(triangles, 6, 4)

- start(six, 1)
- start(chain, 1)
- start(triangles, 1)

## Rules

### joined(?network, ?a, ?b) if

- line(?network, ?a, ?b)

### joined(?network, ?b, ?a) if

- line(?network, ?a, ?b)

### point(?network, ?a) if

- joined(?network, ?a, ?b)

### reached(?network, ?a) if

- start(?network, ?a)

### reached(?network, ?b) if

- reached(?network, ?a)
- joined(?network, ?a, ?b)

### lines(?network, ?a, ?number) if

- point(?network, ?a)
- ?number = count(joined(?network, ?a, ?b))

Two things can go wrong.

### problem(?network, "odd point") if

- lines(?network, ?a, ?number)
- mod(?number, 2) = 1

### problem(?network, "not connected") if

- point(?network, ?a)
- not reached(?network, ?a)

### walk(?network) if

- start(?network, ?a)
- joined(?network, ?a, ?b)
- count(problem(?network, ?what)) = 0

For the check.

### odd(?network, ?a) if

- point(?network, ?a)
- mod(count(joined(?network, ?a, ?b)), 2) = 1

## Questions

- walk(?network)
- problem(?network, ?what)
- lines(?network, ?a, ?number)

## Checks

Every point of a network with a walk has an even number of lines.

### walk(?network) only if

- count(odd(?network, ?a)) = 0

Each line has two ends.

### start(?network, ?a) only if

- count(joined(?network, ?b, ?c)) = 2 * count(line(?network, ?b, ?c))

## Expectations

- [x] walk(six)
- [x] problem(chain, "odd point")
- [x] problem(triangles, "not connected")
- [ ] problem(chain, "not connected")
- [x] lines(six, 5, 2)
```

## What eyemind concludes

```text
### walk(?network)

- walk(six)

### problem(?network, ?what)

- problem(chain, odd point)
- problem(triangles, not connected)

### lines(?network, ?a, ?number)

- lines(chain, 1, 1)
- lines(chain, 2, 2)
- lines(chain, 3, 1)
- lines(six, 1, 4)
- lines(six, 2, 4)
- lines(six, 3, 4)
- lines(six, 4, 4)
- lines(six, 5, 2)
- lines(six, 6, 4)
- lines(triangles, 1, 2)
- lines(triangles, 2, 2)
- lines(triangles, 3, 2)
- lines(triangles, 4, 2)
- lines(triangles, 5, 2)
- lines(triangles, 6, 2)
```

Only the first network has a walk. The chain has two loose ends. The triangles are fine, but there is no way from one to the other.

## What the proof establishes

The verdict is **checked**. The checker counts the lines at each point again, and confirms the list of points that can be reached.

## Try it

```sh
node bin/eyemind.js examples/eulerian-circuit-md.md
node bin/eyemind.js --prove-and-check --to md examples/eulerian-circuit-md.md
```

Add `- line(chain, 3, 1)` and remove the expectations. The chain is now closed, and it gets a walk.
