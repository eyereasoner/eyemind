<!-- Five people apply for an energy grant, under made-up rules. Shows limits, `not` for an earlier grant, and a reason
     for a refusal. -->

# Who gets the energy grant?

You earn **less than 2500** a month, and you had no grant before. With three people at home you get something extra.

## Facts

Name, income and number of people at home.

- applicant(Ann, 2100, 4)
- applicant(Bob, 2900, 2)
- applicant(Cara, 1800, 1)
- applicant(Dan, 2400, 3)
- applicant(Eve, 2000, 2)

- received(Eve)

- limit(2500)
- large(3)

## Rules

### grant(?person) if

- applicant(?person, ?income, ?people)
- limit(?limit)
- ?income < ?limit
- not received(?person)

### extra(?person) if

- grant(?person)
- applicant(?person, ?income, ?people)
- large(?many)
- ?people >= ?many

### refused(?person, "the income is too high") if

- applicant(?person, ?income, ?people)
- limit(?limit)
- ?income >= ?limit

### refused(?person, "there was a grant before") if

- applicant(?person, ?income, ?people)
- received(?person)

## Questions

- grant(?person)
- extra(?person)
- refused(?person, ?reason)

## Checks

Everybody gets one decision.

### grant(?person) only if

- applicant(?person, ?income, ?people)
- count(refused(?person, ?reason)) = 0

### extra(?person) only if

- grant(?person)
- applicant(?person, ?income, ?people)
- ?people > 2

## Expectations

- [x] grant(Ann)
- [x] grant(Cara)
- [x] grant(Dan)
- [x] extra(Ann)
- [x] extra(Dan)
- [x] refused(Bob, "the income is too high")
- [x] refused(Eve, "there was a grant before")
- [ ] grant(Bob)
- [ ] refused(Ann, "there was a grant before")
