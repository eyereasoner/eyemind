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
