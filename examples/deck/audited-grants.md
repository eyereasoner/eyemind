# Audited grants

[Source](https://github.com/eyereasoner/eyemind/blob/main/examples/audited-grants.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/audited-grants.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/audited-grants.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/audited-grants.jsonld) · [Try it in the playground](https://eyereasoner.github.io/eyemind/playground/#example=audited-grants)

## The question

Which grant decisions depend on a self-declared income?

## Intuitive answer

Cara's grant, and Dan's grant and top-up. Each decision has a proof, and the proof names the facts it rests on. So
walk back from the decision to its facts and see who supplied them. If it is a declaration by the applicants
themselves, and not a payslip, the decision gets a mark.

## Historical background

Andrew Appel and Edward Felten described a system in 1999 in which a request carries a proof for the recipient to check. This example uses a checked proof as input to a second reasoning run. [Proof-Carrying Authentication](https://www.cs.princeton.edu/~appel/papers/says.pdf)

## What we tell eyemind

The audit reads the grant policy’s saved proof and check report with `FactsFrom`. It follows the premises recorded by each firing, collects the underlying application data, and records the absences a decision depends on. It then joins income facts with their evidence sources.

```json
{
      "@type": "FactsFrom",
      "comment": "The policy's proof and its check report, as facts: the proof's claims, and each of its records as proof_record(Record); the report's answers and its verdict.",
      "document": "proof/grant-policy.jsonld"
    }
```

## What eyemind concludes

Cara’s grant and Dan’s grant and top-up depend on self-declared income. Ann’s grant and top-up use a payslip. Bob is refused because his income is at or above the threshold.

```js
verdict('checked')
at_risk(grant('cara'), income('cara', 1800))
at_risk(grant('dan'), income('dan', 2400))
at_risk(top_up('dan'), income('dan', 2400))
explanation(grant('ann'), [applicant('ann'), income('ann', 2100)], [not(already_received('ann'))])
explanation(grant('cara'), [applicant('cara'), income('cara', 1800)], [not(already_received('cara'))])
explanation(grant('dan'), [applicant('dan'), income('dan', 2400)], [not(already_received('dan'))])
explanation(top_up('ann'), [applicant('ann'), household('ann', 4), income('ann', 2100)], [not(already_received('ann'))])
explanation(top_up('dan'), [applicant('dan'), household('dan', 3), income('dan', 2400)], [not(already_received('dan'))])
explanation(refused('bob', 'income above 2500'), [applicant('bob'), income('bob', 2900)], [])
```

## What the proof establishes

The audit’s own proof establishes the explanations from its inputs. The inner `verdict('checked')` comes from the grant policy’s saved report. The verdict is **checked**.

## Try it

```sh
eyemind examples/audited-grants.jsonld
eyemind --check-proof examples/proof/audited-grants.jsonld examples/audited-grants.jsonld
```

The [Grant policy](grant-policy) deck shows how to reproduce the policy’s proof and check report.
