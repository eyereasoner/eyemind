# A provenance chain in Logic Markdown

*A restricted source reaches two published datasets, and one is clear for release.*

[provenance-chain-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/provenance-chain-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/provenance-chain-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/provenance-chain-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/provenance-chain-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=provenance-chain-md)

## The question

A city's open-data portal publishes datasets built from other datasets.
One source, the hospital admissions, may only be used under a restrictive
licence. Which published datasets depend on it, however indirectly, and
who is responsible for them? Which are clear for release?

## Intuitive answer

Two do: the asthma risk map and the risk dashboard. The monthly air report is clear. Think of a stream: whatever goes
in at the source flows along to everything downstream. The hospital data is two steps above the map and three above
the dashboard, and its restriction travels with it. For the air report we go upstream and meet nothing restricted.

## Historical background

The W3C Provenance Working Group published the PROV family of documents on
30 April 2013, with the data model PROV-DM, the ontology PROV-O, the
notation PROV-N and the constraints PROV-CONSTRAINTS as Recommendations.
PROV defines provenance as "information about entities, activities, and
people involved in producing a piece of data or thing", which can be used
to assess its quality, reliability or trustworthiness. In PROV-O, an
entity `prov:wasGeneratedBy` an activity that `prov:used` other
entities, `prov:wasDerivedFrom` is "a transformation of an entity into
another", and `prov:wasAttributedTo` ascribes an entity to an agent.
PROV-O notes that chains of entities can be formed with
`prov:wasDerivedFrom`; the rules here follow such chains to the source
whose licence restricts every dataset built on it.
[PROV Overview](https://www.w3.org/TR/prov-overview/) ·
[PROV-O](https://www.w3.org/TR/prov-o/)

## What we tell eyemind

`rests` follows the sources and writes down the way. The rest is looking at what is at the end: a restricted source or not.

```markdown
<!-- Datasets are built from other datasets, and one source has a restricted licence. Shows recursion along a chain of
     sources, a list with the way, and `not` for what is clear. The names follow the PROV
     model of W3C; the datasets are made up. -->

# What may we publish?

The hospital data may not be used freely. What is made **from it**, and from what is made from it, may not either.

## Facts

- made("admissions by district", "hospital admissions")
- made("asthma risk map", "admissions by district")
- made("asthma risk map", "air quality readings")
- made("risk dashboard", "asthma risk map")
- made("monthly air report", "air quality readings")

- restricted("hospital admissions")

- published("asthma risk map")
- published("risk dashboard")
- published("monthly air report")

Who answers for a dataset: a team, and the person who made it.

- team("admissions by district", "health department")
- team("asthma risk map", "open data team")
- team("risk dashboard", "press office")
- team("monthly air report", "open data team")

- person("admissions by district", Ana)
- person("asthma risk map", Ben)
- person("risk dashboard", Cleo)
- person("monthly air report", Ben)

- steps(10)

## Rules

### rests(?data, ?source, 1, (?data, ?source)) if

- made(?data, ?source)

### rests(?data, ?source, ?next, (?data, ...?way)) if

- made(?data, ?from)
- rests(?from, ?source, ?n, ?way)
- steps(?most)
- ?next = ?n + 1
- ?next <= ?most

### problem(?data, ?source, ?steps, ?way) if

- published(?data)
- rests(?data, ?source, ?steps, ?way)
- restricted(?source)

### tainted(?data) if

- problem(?data, ?source, ?steps, ?way)

### answers(?team, ?person, ?data) if

- tainted(?data)
- team(?data, ?team)
- person(?data, ?person)

### clear(?data) if

- published(?data)
- not tainted(?data)

## Questions

- problem(?data, ?source, ?steps, ?way)
- answers(?team, ?person, ?data)
- clear(?data)

## Checks

The way begins at the dataset, ends at the source, and has one place more than steps.

### problem(?data, ?source, ?steps, ?way) only if

- restricted(?source)
- published(?data)
- ?data in ?way
- ?source in ?way
- length(?way) = ?steps + 1

### clear(?data) only if

- team(?data, ?team)
- count(answers(?any, ?person, ?data)) = 0

## Expectations

- [x] problem("asthma risk map", "hospital admissions", 2, ("asthma risk map", "admissions by district", "hospital admissions"))
- [x] answers("press office", Cleo, "risk dashboard")
- [x] clear("monthly air report")
- [ ] clear("asthma risk map")
- [x] tainted("risk dashboard")
```

## What eyemind concludes

```text
### problem(?data, ?source, ?steps, ?way)

- problem(asthma risk map, hospital admissions, 2, (asthma risk map, admissions by district, hospital admissions))
- problem(risk dashboard, hospital admissions, 3, (risk dashboard, asthma risk map, admissions by district, hospital admissions))

### answers(?team, ?person, ?data)

- answers(open data team, Ben, asthma risk map)
- answers(press office, Cleo, risk dashboard)

### clear(?data)

- clear(monthly air report)
```

The risk map rests on the hospital data in two steps, and the dashboard in three. The report on the air is clear.

## What the proof establishes

The verdict is **checked**. For the clear report the checker confirms the complete list of what rests on a restricted source.

## Try it

```sh
node bin/eyemind.js examples/provenance-chain-md.md
node bin/eyemind.js --prove-and-check --to md examples/provenance-chain-md.md
```

Add `- restricted("air quality readings")` and remove the expectations. Now nothing is clear.
