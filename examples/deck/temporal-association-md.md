# When was Alice associated with Berlin? in Logic Markdown

*Two jobs and one headquarters, and the years in which they overlap.*

[temporal-association-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/temporal-association-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/temporal-association-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/temporal-association-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/temporal-association-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=temporal-association-md)

## The question

Alice worked for CompanyX twice, and CompanyX has its headquarters in Berlin
for a limited time. During which years was Alice professionally associated
with Berlin?

## Intuitive answer

From 2019 to 2020, and again from 2023 to 2025. Put the strips of time above each other: when she worked there, and
when the company was in Berlin. Where they overlap, she had a tie with Berlin. An overlap begins with the latest start
and ends with the earliest end. There are two of them, and the years in between do not count.

## Historical background

In 2005 Claudio Gutierrez, Carlos Hurtado and Alejandro Vaisman proposed
temporal RDF graphs, in which each triple is labeled with its interval of
validity. They showed that plain RDF can hold such labels, using reification
and a few extra terms. This page gives every fact two more places, for its
first and its last year.
[Gutierrez, Hurtado and Vaisman, Temporal RDF](https://www.dcc.uchile.cl/TR/2005/TR_DCC-2005-002.pdf)

## What we tell eyemind

An overlap begins with the latest start and ends with the earliest end. Each job gives a period of its own, so their years do not get mixed.

```markdown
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
```

## What eyemind concludes

```text
### associated(?person, ?city, ?from, ?to)

- associated(Alice, Berlin, 2019, 2020)
- associated(Alice, Berlin, 2023, 2025)

### years(?person, ?city, ?number)

- years(Alice, Berlin, 5)
```

Alice had a tie with Berlin from 2019 to 2020 and from 2023 to 2025. That is five years.

## What the proof establishes

The verdict is **checked**. The checker compares the years of each job with those of the seat, and adds up again.

## Try it

```sh
node bin/eyemind.js examples/temporal-association-md.md
node bin/eyemind.js --prove-and-check --to md examples/temporal-association-md.md
```

Let the company come to Berlin in 2021, and remove the expectations. Then only the second job counts, with three years.
