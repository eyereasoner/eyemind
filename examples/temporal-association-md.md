<!-- Alice worked twice for a company, and the company has been in Berlin for some years. Shows facts with a first and a last year, and the
     years in which two of them overlap. -->

# When did Alice belong to Berlin?

Alice worked for a company, and the company was in Berlin. But **not always**.

## Facts

First and last year.

- works(Alice, CompanyX, 2018, 2020)
- works(Alice, CompanyX, 2023, 2025)

- seat(CompanyX, Berlin, 2019, 2026)

## Rules

### associated(?person, ?city, ?from, ?to) if

- works(?person, ?company, ?a, ?b)
- seat(?company, ?city, ?c, ?d)
- ?from = max(?a, ?c)
- ?to = min(?b, ?d)
- ?from <= ?to

### years(?person, ?city, ?number) if

- associated(?person, ?city, ?any, ?other)
- ?number = sum(?to - ?from + 1 for associated(?person, ?city, ?from, ?to))

## Questions

- associated(?person, ?city, ?from, ?to)
- years(?person, ?city, ?number)

## Checks

A tie with the city lies within one job.

### associated(?person, ?city, ?from, ?to) only if

- works(?person, ?company, ?a, ?b)
- ?a <= ?from
- ?to <= ?b
- count(associated(?person, ?city, ?x, ?y)) <= count(works(?person, ?company, ?p, ?q))

## Expectations

- [x] associated(Alice, Berlin, 2019, 2020)
- [x] associated(Alice, Berlin, 2023, 2025)
- [ ] associated(Alice, Berlin, 2018, 2020)
- [x] years(Alice, Berlin, 5)
