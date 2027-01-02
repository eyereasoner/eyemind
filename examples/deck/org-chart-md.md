# Counting the people under each manager in Logic Markdown

*Count everybody under each manager, all the way down, and name them.*

[org-chart-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/org-chart-md.md) · [data/org-chart-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/org-chart-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/org-chart-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/org-chart-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/org-chart-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=org-chart-md)

## The question

Everyone but the director reports to one manager, and the people under a
manager report to them directly or through others. How many people are
under each manager, and who are they?

## Intuitive answer

Ada has all six others under her, Grace three, and Alan and Linus one each. "Under" works like a family tree: those
who report to you, and those who report to them, all the way down. First find all these pairs, and then count them for
each manager.

## Historical background

The 2013 SPARQL 1.1 Recommendation added property paths and aggregates to
the query language. A reporting hierarchy illustrates how the two fit
together: a path finds people several reporting levels away, and an
aggregate counts them for each manager. Rules do both with recursion and
collection.
[W3C, SPARQL 1.1 Query Language](https://www.w3.org/TR/sparql11-query/)

## What we tell eyemind

First `under` finds all pairs, level after level. Then `team` counts and names them for each manager.

```markdown
<!-- Everyone but the director reports to one manager. The page counts and names all people under each manager, also those
     who report to them through others. Shows recursion, `count` and a sorted `list` over RDF data. -->

# Who has the most people?

Count who reports to you, and who reports to them, and so on, **all the way down**.

## Data

- name(?person, ?name) is [name](https://example.org/org#name)
- reports(?person, ?manager) is [reports to](https://example.org/org#reportsTo)

## Rules

### under(?person, ?manager) if

- reports(?person, ?manager)

### under(?person, ?top) if

- reports(?person, ?manager)
- under(?manager, ?top)

### manager(?person) if

- reports(?other, ?person)

### team(?name, ?number, ?names) if

- manager(?manager)
- name(?manager, ?name)
- ?number = count(under(?person, ?manager))
- ?names = list(?other for under(?person, ?manager), name(?person, ?other))

### largest(?name) if

- team(?name, ?number, ?names)
- ?number = max(?n for team(?any, ?n, ?others))

## Questions

- team(?name, ?number, ?names)
- largest(?name)

## Checks

Nobody is in their own team, and everybody in it has a name.

### team(?name, ?number, ?names) only if

- length(?names) = ?number
- ?name not in ?names

The director has everybody else.

### largest(?name) only if

- team(?name, ?number, ?names)
- ?number = count(name(?person, ?any)) - 1

## Expectations

- [ ] team(Ken, 0, ())
- [x] team(Ada, 6, (Alan, Barbara, Dennis, Grace, Ken, Linus))
- [x] team(Grace, 3, (Alan, Barbara, Dennis))
- [x] team(Linus, 1, (Ken))
- [ ] largest(Grace)
```

## What eyemind concludes

```text
### team(?name, ?number, ?names)

- team(Ada, 6, (Alan, Barbara, Dennis, Grace, Ken, Linus))
- team(Alan, 1, (Dennis))
- team(Grace, 3, (Alan, Barbara, Dennis))
- team(Linus, 1, (Ken))

### largest(?name)

- largest(Ada)
```

Ada has all six others, Grace three, and Alan and Linus one each. Who has nobody is not in the list.

## What the proof establishes

The verdict is **checked**. The checker confirms that the list of pairs is complete, and so are the numbers and the names.

## Try it

```sh
node bin/eyemind.js examples/org-chart-md.md examples/data/org-chart-md.ttl
node bin/eyemind.js --prove-and-check --to md examples/org-chart-md.md examples/data/org-chart-md.ttl
```

Let Ken report to Dennis: change `:linus` to `:dennis` in Ken's line of the data, and remove the expectations. Grace now has four people, and Linus none.
