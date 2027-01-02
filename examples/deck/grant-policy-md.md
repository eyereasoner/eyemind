# Grant policy in Logic Markdown

*Three of five applicants get a grant, and two of them a top-up for their household.*

[grant-policy-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/grant-policy-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/grant-policy-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/grant-policy-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/grant-policy-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=grant-policy-md)

## The question

Who gets an energy grant or a household top-up?

## Intuitive answer

Ann, Cara and Dan get a grant, and Ann and Dan a top-up as well. Lay each application next to the conditions. Bob
earns too much. Eve has had a grant before. For the others we must know that they did *not* have one, so the list of
earlier grants has to be complete.

## Historical background

Andrew Appel and Edward Felten’s 1999 system paired requests with proofs a recipient could verify. Here, a policy decision carries evidence an auditor can inspect later. [Proof-Carrying Authentication](https://www.cs.princeton.edu/~appel/papers/says.pdf)

## What we tell eyemind

One rule grants, one adds the extra, and two name the reason for a refusal.

```markdown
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
```

## What eyemind concludes

```text
### grant(?person)

- grant(Ann)
- grant(Cara)
- grant(Dan)

### extra(?person)

- extra(Ann)
- extra(Dan)

### refused(?person, ?reason)

- refused(Bob, the income is too high)
- refused(Eve, there was a grant before)
```

Ann, Cara and Dan get the grant, and Ann and Dan the extra as well. Bob earns too much, and Eve had a grant before.

## What the proof establishes

The verdict is **checked**. For each grant the checker confirms that the person is not on the list of earlier grants.

## Try it

```sh
node bin/eyemind.js examples/grant-policy-md.md
node bin/eyemind.js --prove-and-check --to md examples/grant-policy-md.md
```

Change Dan's income to 2500 and remove the expectations. Dan gets no grant, because 2500 is not less than 2500.
