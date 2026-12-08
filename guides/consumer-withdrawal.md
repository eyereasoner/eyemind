# Modeling consumer withdrawals in Logical English

*Updated 9 December 2026*

![A template card reads: the consumer withdrew from a contract on a date, with the two places highlighted in yellow. Arrows lead from each place to a sentence that fills it: the consumer withdrew from the jacket order on 2026-03-20. Mind says: fill in the blanks.](../assets/guides/consumer-withdrawal/03-templates.svg)

<p aria-hidden="true"><em>A template card reads: the consumer withdrew from a contract on a date, with the two places highlighted in yellow. Arrows lead from each place to a sentence that fills it: the consumer withdrew from the jacket order on 2026-03-20. Mind says: fill in the blanks.</em></p>

The web-shop example models withdrawal deadlines, exceptions and refunds
under selected articles of the EU Consumer Rights Directive. Its `.le`
file puts rules, test cases and questions in the same vocabulary.
[Example and source notes](https://eyereasoner.github.io/eyemind/examples/deck/consumer-withdrawal-en-le) ·
[Open in the playground](https://eyereasoner.github.io/eyemind/playground/#example=consumer-withdrawal-en-le)

## Historical background

Directive 2011/83/EU on consumer rights replaced the 1985 directive on
contracts negotiated away from business premises and the 1997 directive on
distance contracts with one set of rules. Member States had to transpose it
by 13 December 2013 and apply it from 13 June 2014. Its 14-day right of
withdrawal, the exceptions of Article 16 and the refund rules of Article 13
are the provisions this guide writes as rules.
[Directive 2011/83/EU](https://www.legislation.gov.uk/eudr/2011/83/contents) ·
[Article 28](https://www.legislation.gov.uk/eudr/2011/83/article/28)

## From a template to a rule

Asterisks mark the places that each sentence fills.

```text
the consumer withdrew from *a contract* on *a date*.
```

The fact `the consumer withdrew from the jacket order on 2026-03-20.`
fills the contract and date. The rule for when a sales contract's withdrawal
period starts uses `a contract` to introduce a variable and `the contract`
to refer to it again.

```text
the withdrawal period of a contract starts on a date
    if the contract is a sales contract
    and the goods of the contract were delivered on the date.
```

A separate rule starts a service contract's period on the date it was
concluded.

## Deadlines, exceptions and refunds

![A calendar of March 2026. The 4th is circled in blue: delivered. The 18th is circled in green: the last day, 14 days later. The 20th is circled in red: Ben withdrew, too late. Mind says: 14 days after the 4th is the 18th.](../assets/guides/consumer-withdrawal/05-days.svg)

<p aria-hidden="true"><em>A calendar of March 2026. The 4th is circled in blue: delivered. The 18th is circled in green: the last day, 14 days later. The 20th is circled in red: Ben withdrew, too late. Mind says: 14 days after the 4th is the 18th.</em></p>

The jacket arrived on March 4. The example uses `is 14 days after` to find
March 18 as the last day and `is after` to mark the March 20 withdrawal late.
The coffee machine's period ends April 24 because the shop gave notice late.
The engraved ring is personalized, so an exception rule excludes it. The
deadline rules use `it is not the case that` to require that no modeled
exception applies.

The refund rule adds each charge, including delivery, using
`the amount is the sum of each payment such that`. A proof supplies the
evidence the checker needs to establish the absence of an exception and the
completeness of the charges included in the sum.

## Test a change in the scenario

![Quill stands beside a clipboard titled scenario web shop. Three lines carry green ticks: periods as expected, valid as expected, late as expected. A fourth line is red: withheld not as expected. Mind points at it and says: one answer changed, look here.](../assets/guides/consumer-withdrawal/06-scenarios.svg)

<p aria-hidden="true"><em>Quill stands beside a clipboard titled scenario web shop. Three lines carry green ticks: periods as expected, valid as expected, late as expected. A fourth line is red: withheld not as expected. Mind points at it and says: one answer changed, look here.</em></p>

The `web shop` scenario declares expected answers for each query. The
`withheld` query expects the shop to be allowed to withhold the refund for
the coffee machine. Add this fact inside the scenario and run it again.

```text
the consumer sent back the goods of the coffee machine order on 2026-04-21.
```

The `withheld` query has no answers and reports that its expectation
differs. The `valid` query still answers that the withdrawal is valid.

## Read and check the result

Run these commands from a checkout.

```sh
node bin/eyemind.js --explain examples/consumer-withdrawal-en.le
node bin/eyemind.js --proof examples/consumer-withdrawal-en.le > proof.js
node bin/eyemind.js --check-proof proof.js examples/consumer-withdrawal-en.le
```

`--explain` shows the facts and rules behind each answer in the example's
own words. `--program` shows the compiled Logic Script clauses that the
proof cites. Review the source rules against the articles they model and
use the scenarios to test how those rules apply.
[Logical English reference](https://eyereasoner.github.io/eyemind/LE-SPEC) ·
[Logical English in ten languages](logical-english.md) ·
[Proofs you can check](proofs.md)
