# Hamiltonian paths in a small graph in Logic Markdown

*One rule over six places finds every route that visits each point once, and a total counts them.*

[hamiltonian-path-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/hamiltonian-path-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/hamiltonian-path-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/hamiltonian-path-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/hamiltonian-path-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=hamiltonian-path-md)

## The question

An undirected graph has six vertices, v1 to v6, and eleven edges. How many
paths visit every vertex exactly once, following an edge at every step, and
how does the path that starts v5, v1, v2, v3, v6 end?

## Intuitive answer

There are 120, and the path ends in v4. Think of a postman who has to visit six houses once each. At every house, go
on along a street to a house where you have not been yet. Stuck before all six are done? Then that route does not
count. Each route can also be walked backwards, so there are really 60.

## Historical background

William Rowan Hamilton devised the Icosian game in 1857: find a cycle along
the edges of a dodecahedron that visits each of its twenty vertices once.
Paths and cycles through every vertex of a graph carry his name. Here the
graph is small enough to list every such path and count them.
[Hamiltonian path](https://en.wikipedia.org/wiki/Hamiltonian_path) · [Icosian game](https://en.wikipedia.org/wiki/Icosian_game)

## What we tell eyemind

A route has six places, so `route` has six variables. The houses on it are all different, which `!=` says pair by pair.

```markdown
<!-- Six points and eleven connections. A Hamiltonian path visits every point exactly once.
     Shows a rule with one variable for each place on the route, `!=` to avoid a second visit,
     and a count over all routes. -->

# How many routes visit every point once?

The postman has six houses, v1 to v6, and eleven streets. Each route goes along a street at every
step, and comes to every house exactly once.

## Facts

- edge(v1, v2)
- edge(v1, v3)
- edge(v1, v5)
- edge(v1, v6)
- edge(v2, v3)
- edge(v2, v4)
- edge(v2, v6)
- edge(v3, v4)
- edge(v3, v6)
- edge(v4, v5)
- edge(v4, v6)

## Rules

You can walk through a street in both directions.

### next(?a, ?b) if

- edge(?a, ?b)

### next(?a, ?b) if

- edge(?b, ?a)

First three houses, and then three more. That keeps the work small.

### start(?a, ?b, ?c) if

- next(?a, ?b)
- next(?b, ?c)
- ?a != ?c

### route(?a, ?b, ?c, ?d, ?e, ?f) if

- start(?a, ?b, ?c)
- next(?c, ?d)
- start(?d, ?e, ?f)
- ?d != ?a
- ?d != ?b
- ?e != ?a
- ?e != ?b
- ?e != ?c
- ?f != ?a
- ?f != ?b
- ?f != ?c

### routes(?number) if

- ?number = count(route(?a, ?b, ?c, ?d, ?e, ?f))

## Questions

- routes(?number)
- route(v5, v1, v2, v3, v6, ?last)

## Checks

Every route can be walked backwards too.

### route(?a, ?b, ?c, ?d, ?e, ?f) only if

- route(?f, ?e, ?d, ?c, ?b, ?a)

## Expectations

- [x] routes(120)
- [x] route(v5, v1, v2, v3, v6, v4)
- [ ] route(v1, v2, v3, v4, v5, v1)
- [ ] route(v1, v2, v3, v4, v6, v5)
```

## What eyemind concludes

```text
### routes(?number)

- routes(120)

### route(v5, v1, v2, v3, v6, ?last)

- route(v5, v1, v2, v3, v6, v4)
```

There are 120 routes, or 60 when a route and its reverse count as one. The route that starts v5, v1, v2, v3, v6 can only end in v4.

## What the proof establishes

The verdict is **checked**. Every route follows streets on the page, and the count covers the complete list of routes. The check walks each one
backwards and finds that route in the list as well.

## Try it

```sh
node bin/eyemind.js examples/hamiltonian-path-md.md
node bin/eyemind.js --prove-and-check --to md examples/hamiltonian-path-md.md
```

Close a street: remove `- edge(v4, v5)`, and the expectations `routes(120)` and the one about the route to v4. House v5 now has only one
street, so every route starts or ends there.
