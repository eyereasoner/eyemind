# Reasoning with incomplete records

*Updated 9 December 2026*

![Quill compares an absent decision with an empty rent field. Checker asks what the register actually confirms.](../assets/guides/incomplete-records/01-register.svg)

<p aria-hidden="true"><em>Quill compares an absent decision with an empty rent field. Checker asks what the register actually confirms.</em></p>

A register confirms that no decision has been made on an application. The
applicant’s rent is still missing. A reviewer wants to know which questions
can already be answered and which fields to ask for. The fictional pilot
register models those questions in Logical English.
[Open Unknown Facts in the Playground](https://eyereasoner.github.io/eyemind/playground/#example=unknown-facts-en-le) ·
[Read the example deck](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-en-le)

## Historical background

In 1978 Raymond Reiter formalized the closed-world assumption, under which
what is not currently known to be true is taken to be false. In the same
year Keith Clark showed that negation as failure in logic programs is
correct with respect to the completion of the program. A register with
gaps does not fit that assumption, so the example states the absence it
confirms and marks the fields it cannot yet answer as unknown.
[Closed-world assumption, Wikipedia](https://en.wikipedia.org/wiki/Closed-world_assumption) ·
[Negation as failure, Wikipedia](https://en.wikipedia.org/wiki/Negation_as_failure)

## Give an empty field a status

In the `open-fields` scenario, the register says that the decision is absent
and records a partner code. The rules mark amounts and codes already on
record as `known`. A separate rule marks a registered field as `unknown`
when the file has neither a value nor an explicit record of absence.

| Field | What the register says | Status |
| --- | --- | --- |
| Decision | Confirms there is no decision | Absent |
| Partner code | Records `partner-A` | Known |
| Rent and partner rent | Contains no entry for either amount | Unknown |

Use the status query to review how a file describes its fields. Use the
missing-items query to ask which unknown fields matter to each calculation.
For example, increasing the applicant’s rent needs only their rent.
Comparing the two rents needs both amounts.

## Use the evidence you already have

![Mind uses a known false test to settle an AND question and a known true test to settle an OR question, with rent still unknown.](../assets/guides/incomplete-records/02-known-test.svg)

<p aria-hidden="true"><em>Mind uses a known false test to settle an AND question and a known true test to settle an OR question, with rent still unknown.</em></p>

The register also asks questions that combine `rent-high`, the test for
rent above 500, with another test. Its rules say when the second test
decides the result on its own. A conjunction with a known false test is
false. A disjunction with a known true test is true. In the open file these
are the only two calculated values.

```text
open-file gets for high-and-false the value false.
open-file gets for high-or-true the value true.
```

The example encodes these decisions in its rules. When the known test is
true in a conjunction or false in a disjunction, the rules still need
the result of `rent-high`. They report rent as missing if its status is
`unknown`.

## Add one fact and check what changes

![Quill enters the applicant's rent. The increase can now be calculated, and the comparison still needs the partner's rent.](../assets/guides/incomplete-records/03-one-fact.svg)

<p aria-hidden="true"><em>Quill enters the applicant's rent. The increase can now be calculated, and the comparison still needs the partner's rent.</em></p>

In the Playground, find `scenario open-fields is:`. Add the rent amount
just after `open-file is in the pilot register.`

```text
open-file has in the pilot register for rent the amount 650.
```

Run the edited example. The applicant’s rent becomes known and the
increase gives 750. The sole remaining missing item for the open file is
`partner-rent` for `rent-equals-partner`. The output also marks the
original scenario expectations as out of date. Use the new answers for
`register-status`, `values` and `missing` if you keep the edit as a new
test case. The separate `completed-fields` scenario already shows what
happens when both rents are recorded.

From a repository checkout, use the saved proof to verify the original
answers.

```sh
node bin/eyemind.js --check-proof examples/proof/unknown-facts-en-le.js examples/unknown-facts-en.le
```

The report ends with `verdict('checked')`. After changing the facts, make
a fresh proof against the edited file.
[Logical English in ten languages](logical-english.md) ·
[Proofs you can check](proofs.md)
