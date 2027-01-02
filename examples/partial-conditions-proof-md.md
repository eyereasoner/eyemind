<!-- A made-up discount pass has two conditions. Shows two kinds of evidence for the same condition, where a note counts only for its own
     person and application. See https://www.w3.org/TR/vc-imp-guide/#predicate-proofs -->

# Who gets the discount pass?

You must be older than 65 and earn less than 20,000 euros. You can show **your data**, or **a note** from somebody who saw them.

## Facts

Whoever was born on this day or before is older than 65 on July 1, 2026.

- day(2026-07-01)
- before(1960-07-01)
- limit(2025, 20000)

Ada shows the data.

- applies(Ada, "application 1")
- born("application 1", 1959-04-04)
- earned("application 1", 2025, 18000)

Bo shows two notes of the verifier, and no data.

- applies(Bo, "application 2")
- note(Bo, "application 2", "older than 65", 2026-07-01)
- note(Bo, "application 2", "less than 20000", 2025)

Cleo borrows a note that is for Bo.

- applies(Cleo, "application 3")
- note(Bo, "application 3", "older than 65", 2026-07-01)
- earned("application 3", 2025, 15000)

## Rules

### shows(?who, age, "birth date") if

- applies(?who, ?application)
- born(?application, ?birthday)
- before(?last)
- ?birthday <= ?last

### shows(?who, age, note) if

- applies(?who, ?application)
- day(?day)
- note(?who, ?application, "older than 65", ?day)

### shows(?who, income, "income data") if

- applies(?who, ?application)
- earned(?application, ?year, ?euros)
- limit(?year, ?limit)
- ?euros < ?limit

### shows(?who, income, note) if

- applies(?who, ?application)
- limit(?year, ?limit)
- note(?who, ?application, "less than 20000", ?year)

### pass(?who) if

- shows(?who, age, ?how)
- shows(?who, income, ?way)

## Questions

- shows(?who, ?condition, ?how)
- pass(?who)

## Checks

### pass(?who) only if

- applies(?who, ?application)
- count(shows(?who, ?condition, ?how)) = 2

A note counts only for the person it names.

### shows(?who, ?condition, note) only if

- note(?who, ?application, ?what, ?when)
- applies(?who, ?application)

## Expectations

- [x] pass(Ada)
- [x] pass(Bo)
- [ ] pass(Cleo)
- [x] shows(Ada, age, "birth date")
- [x] shows(Bo, age, note)
- [x] shows(Cleo, income, "income data")
