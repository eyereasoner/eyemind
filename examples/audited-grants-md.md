<!-- Decisions about grants are followed back to the facts they rest on. Shows recursion from a decision to its
     evidence, and a mark for what the applicants only declared themselves. -->

# Which decisions rest on a promise?

Ann showed a payslip. Cara only **said** what Cara earns. Both got a grant. An auditor wants to know the difference.

## Facts

Name, income and number of people at home, and how we know the income.

- applicant(Ann, 2100, 4)
- applicant(Bob, 2900, 2)
- applicant(Cara, 1800, 1)
- applicant(Dan, 2400, 3)
- applicant(Eve, 2000, 2)

- evidence(Ann, payslip)
- evidence(Bob, payslip)
- evidence(Cara, declared)
- evidence(Dan, declared)
- evidence(Eve, payslip)

- received(Eve)

## Rules

### decision(?person, grant) if

- applicant(?person, ?income, ?people)
- ?income < 2500
- not received(?person)

### decision(?person, extra) if

- decision(?person, grant)
- applicant(?person, ?income, ?people)
- ?people >= 3

### decision(?person, refusal) if

- applicant(?person, ?income, ?people)
- ?income >= 2500

What does each decision use?

### uses((?person, ?what), (?person, income)) if

- decision(?person, ?what)
- ?what in (grant, refusal)

### uses((?person, grant), (?person, "no earlier grant")) if

- decision(?person, grant)

### uses((?person, extra), (?person, grant)) if

- decision(?person, extra)

### uses((?person, extra), (?person, household)) if

- decision(?person, extra)

### rests(?decision, ?fact) if

- uses(?decision, ?fact)

### rests(?decision, ?fact) if

- uses(?decision, ?other)
- rests(?other, ?fact)

### risky(?person, ?what) if

- rests((?person, ?what), (?person, income))
- evidence(?person, declared)

## Questions

- decision(?person, ?what)
- risky(?person, ?what)
- rests((Dan, extra), ?fact)

## Checks

### risky(?person, ?what) only if

- decision(?person, ?what)
- evidence(?person, ?how)
- ?how != payslip

Every decision rests on an income in the end.

### decision(?person, ?what) only if

- rests((?person, ?what), (?person, income))
- applicant(?person, ?income, ?people)

### uses((?person, ?what), ?fact) only if

- decision(?person, ?what)

## Expectations

- [x] risky(Cara, grant)
- [x] risky(Dan, grant)
- [x] risky(Dan, extra)
- [ ] risky(Ann, grant)
- [x] decision(Ann, extra)
- [x] decision(Bob, refusal)
- [ ] decision(Eve, grant)
- [ ] decision(Bob, grant)
- [x] rests((Dan, extra), (Dan, household))
- [ ] decision(Ann, refusal)
- [ ] decision(Cara, extra)
- [x] rests((Dan, extra), (Dan, "no earlier grant"))
- [ ] rests((Bob, refusal), (Bob, "no earlier grant"))
