# Renting without showing a payslip in Logic Markdown

*A wage less the repayments is enough for the rent, and the agency sees neither.*

[private-rent-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/private-rent-md.md) · [data/private-rent-md-keys.json](https://github.com/eyereasoner/eyemind/blob/main/examples/data/private-rent-md-keys.json) · [data/private-rent-md-employer.json](https://github.com/eyereasoner/eyemind/blob/main/examples/data/private-rent-md-employer.json) · [data/private-rent-md-register.json](https://github.com/eyereasoner/eyemind/blob/main/examples/data/private-rent-md-register.json) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/private-rent-md.json) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=private-rent-md)

## The question

A housing agency lets a flat for 650 a month to anyone whose monthly wage, less
the repayments on loans, is at least three times the rent. The usual answer is a
payslip and a statement of debts, sent to every agency in town. Can a tenant
show that the flat is affordable without telling the wage, the repayments
or a name, and without agencies recognizing the same tenant by the evidence?

## Intuitive answer

Yes. The agency learns only that it is enough. The wage and the repayments each stay in a sealed envelope. Such
envelopes can be calculated with while they are closed: wage less repayments less three times the rent, and the result
is not below zero. And for each agency there is a fresh key. So two agencies that compare their papers cannot see that
it was the same person.

## Historical background

In 1985 David Chaum described how computers could be used to infer people's
life-styles, habits, whereabouts and associations from data collected in
ordinary transactions. His article *Security without Identification* proposed
transaction systems that protect individuals and organizations alike, in which
people are known by a different pseudonym to each organization. The keys in
this example each serve once, in that spirit. Unlike the credentials that Chaum
proposed, these can still be recognized by the issuers that signed them.

The sum is checked with commitments. Pedersen commitments can be added:
anyone can combine commitments to two numbers into a commitment to their sum
without learning either number.
[Chaum, *Security without Identification*](https://www.cs.ru.nl/~jhh/pub/secsem/chaum1985bigbrother.pdf) ·
[Commitment scheme](https://en.wikipedia.org/wiki/Commitment_scheme)

## What we tell eyemind

The rent and the rule are public. The wage and the repayments are in signed credentials, which call the tenant `holder` and nothing else. The third file has the keys that serve once.

```markdown
<!-- A tenant shows that a flat is affordable. Shows a calculation with two hidden amounts, and credentials that serve once, so that
     two agencies cannot see that it was the same tenant. The fixed time is for demonstration only. -->

# Can I pay the rent?

What is left of your wage must be **three times** the rent. The agency need not know your wage.

## Facts

- rent("flat 12", 650)

## Rules

### can_rent(?person, ?flat) if

- wage(?person, ?wage)
- repayments(?person, ?loans)
- rent(?flat, ?rent)
- ?wage - ?loans >= 3 * ?rent

## Questions

- can_rent(holder, "flat 12")

## Presentation

- audience: housing-agency
- nonce: 5d2c90e17ab3468f
- hide: wage, repayments
- at: 2026-12-22T12:00:00Z
```

## What eyemind concludes

```json
  "conclusion": "can_rent('holder', 'flat 12')",
      "bits": 54,
```

The presentation says that the holder can rent flat 12. One proof covers the whole calculation: wage less repayments is at least 1950.

## What the proof establishes

The agency makes a page with the same rent, rule and question, and with this section:

```markdown
## Verification

- audience: housing-agency
- nonce: 5d2c90e17ab3468f
- trust: bakery, 2871e39e30afccdea097686f9f80280c520669b19d26e3b2d60b090e52279390, wage
- trust: credit-register, a205ba7096adf215bfe6b9d51ffc35fc557ea19748d77b5a5bf753d38bb7d253, repayments
- at: 2026-12-22T12:00:00Z
```

Run on that page and the presentation, `--check-proof` says **checked**. The agency learns neither amount. The employer and the register can still recognize what they signed. The cryptography is
unaudited, so use demonstration data only.

## Try it

```sh
node bin/eyemind.js examples/private-rent-md.md examples/data/private-rent-md-keys.json examples/data/private-rent-md-employer.json examples/data/private-rent-md-register.json
```

Change the rent from 650 to 750. Three times the rent is then 2250, and there is no proof, so the page makes no presentation.
