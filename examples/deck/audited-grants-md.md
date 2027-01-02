# Audited grants in Logic Markdown

*Two grants rest on an income that nobody checked, and the page names them.*

[audited-grants-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/audited-grants-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/audited-grants-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/audited-grants-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/audited-grants-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=audited-grants-md)

## The question

Which grant decisions depend on a self-declared income?

## Intuitive answer

Cara's grant, and Dan's grant and extra. Every decision uses some facts, and may use another decision. So walk back from the decision until only facts are
left, and see how we know them. If it is a declaration by the applicants themselves, and not a payslip, the decision gets a mark.

## Historical background

Andrew Appel and Edward Felten described a system in 1999 in which a request carries a proof for the recipient to check. On this page the rules themselves say
what each decision uses, so that an auditor can follow it back.
[Proof-Carrying Authentication](https://www.cs.princeton.edu/~appel/papers/says.pdf)

## What we tell eyemind

The relation `uses` goes one step back, and `rests` goes all the way. A decision is a list of a person and what was decided.

```markdown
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
```

## What eyemind concludes

```text
### decision(?person, ?what)

- decision(Ann, extra)
- decision(Ann, grant)
- decision(Bob, refusal)
- decision(Cara, grant)
- decision(Dan, extra)
- decision(Dan, grant)

### risky(?person, ?what)

- risky(Cara, grant)
- risky(Dan, extra)
- risky(Dan, grant)

### rests((Dan, extra), ?fact)

- rests((Dan, extra), (Dan, grant))
- rests((Dan, extra), (Dan, household))
- rests((Dan, extra), (Dan, income))
- rests((Dan, extra), (Dan, no earlier grant))
```

Three decisions rest on an income that was only declared: Cara's grant, and both decisions about Dan. Dan's extra uses the grant, and the grant uses the income.

## What the proof establishes

The verdict is **checked**. The checker follows each decision back to its facts. It does not say that the declared incomes are wrong, only that nobody checked them.

## Try it

```sh
node bin/eyemind.js examples/audited-grants-md.md
node bin/eyemind.js --prove-and-check --to md examples/audited-grants-md.md
```

Change Dan's evidence to `payslip` and remove the expectations. Only Cara's grant is left to look at.
