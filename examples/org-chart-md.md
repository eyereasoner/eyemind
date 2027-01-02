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
