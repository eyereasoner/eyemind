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
