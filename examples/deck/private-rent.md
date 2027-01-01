# Renting without showing a payslip

*A tenant proves that a flat is affordable from a hidden wage and hidden repayments, with single-use credentials.*

[LS holder program](https://github.com/eyereasoner/eyemind/blob/main/examples/private-rent.jsonld) · [Key batch](https://github.com/eyereasoner/eyemind/blob/main/examples/data/private-rent-keys.json) · [Wage credentials](https://github.com/eyereasoner/eyemind/blob/main/examples/data/private-rent-employer.json) · [Repayment credentials](https://github.com/eyereasoner/eyemind/blob/main/examples/data/private-rent-register.json) · [Presentation](https://github.com/eyereasoner/eyemind/blob/main/examples/output/private-rent.json) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=private-rent)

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

The tenant makes three key pairs at once. The seed is for this
demonstration only. Without one, the keys are random.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": "Make three key pairs for the tenant, using a public demonstration seed.",
  "statements": [
    {"@type": "GenerateKey", "count": 3, "seed": "tenant demo seed"}
  ]
}
```

The tenant sends the `public` list to the employer and to the credit register.
Each signs the same fact three times, once for each key. The credentials call
their subject `holder`, because a name would link them.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": "Sign the monthly wage of the holder in three single-use credentials.",
  "statements": [
    {"@type": "Fact", "then": {"call": "wage", "args": ["holder", 2400]}},
    {"@type": "Issue", "issuer": "bakery", "seed": "bakery demo seed", "holderKeys": ["1e6d7056d727203780bcdf94cc82c165cad7ddf25d5aa3ed8815b22a3fce025d", "8c67677ef9afe97aa7e14d79d8c54c31e6ae3f67b6601fb2a5a15213a3dfea96", "840432447ea546ef194d9d32d7e5697199fc8248cb4683409650379b6ecff6e9"], "validFrom": "2026-12-01T00:00:00Z", "validUntil": "2027-02-28T23:59:59Z"}
  ]
}
```

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": "Sign what the holder repays on loans each month in three single-use credentials.",
  "statements": [
    {"@type": "Fact", "then": {"call": "repayments", "args": ["holder", 300]}},
    {"@type": "Issue", "issuer": "credit-register", "seed": "credit-register demo seed", "holderKeys": ["1e6d7056d727203780bcdf94cc82c165cad7ddf25d5aa3ed8815b22a3fce025d", "8c67677ef9afe97aa7e14d79d8c54c31e6ae3f67b6601fb2a5a15213a3dfea96", "840432447ea546ef194d9d32d7e5697199fc8248cb4683409650379b6ecff6e9"], "validFrom": "2026-12-01T00:00:00Z", "validUntil": "2027-02-28T23:59:59Z"}
  ]
}
```

The agency publishes the rent and its rule. The tenant answers with them and
keeps both amounts hidden.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": "A tenant proves that a wage, less the repayments on loans, is at least three times the rent of a flat. Both amounts stay hidden, and the presentation uses the first key of a batch.",
  "statements": [
    {"@type": "Fact", "then": {"call": "rent", "args": ["flat 12", 650]}},
    {"@type": "BackwardRule", "and": [{"call": "wage", "args": [{"@id": "var:P"}, {"@id": "var:W"}]}, {"call": "repayments", "args": [{"@id": "var:P"}, {"@id": "var:L"}]}, {"call": "rent", "args": [{"@id": "var:F"}, {"@id": "var:R"}]}, {"call": "ge", "args": [{"call": "sub", "args": [{"@id": "var:W"}, {"@id": "var:L"}]}, {"call": "mul", "args": [3, {"@id": "var:R"}]}]}], "then": {"call": "can_rent", "args": [{"@id": "var:P"}, {"@id": "var:F"}]}},
    {"@type": "Present", "and": [{"call": "can_rent", "args": ["holder", "flat 12"]}], "audience": "housing-agency", "nonce": "5d2c90e17ab3468f", "at": "2026-12-22T12:00:00Z", "neverReveal": ["wage", "repayments"]}
  ]
}
```

The rule asks for the total repayments, as signed by the register. If it asked
for each loan, a tenant could leave one out, and nobody would notice.

## What eyemind concludes

The wage is 2,400 euros a month and the repayments are 300 euros, which
leaves 2,100 euros. Three times the rent is 1,950 euros, so the tenant can
rent the flat. The presentation holds this conclusion and one range proof
for the whole comparison.

```json
  "conclusion": "can_rent('holder', 'flat 12')",
      "bits": 54,
```

It uses the first key of the batch. For the next agency, the tenant gives
the earlier presentation as one more input, and eyemind takes the next key.
When all keys are used, it reports so and makes no presentation.

## What a verifier checks

The agency repeats its rent and rule and names the issuers it trusts.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": "Check the presentation against the agency's rule, its trusted issuers and the requested conclusion.",
  "statements": [
    {"@type": "Fact", "then": {"call": "rent", "args": ["flat 12", 650]}},
    {"@type": "BackwardRule", "and": [{"call": "wage", "args": [{"@id": "var:P"}, {"@id": "var:W"}]}, {"call": "repayments", "args": [{"@id": "var:P"}, {"@id": "var:L"}]}, {"call": "rent", "args": [{"@id": "var:F"}, {"@id": "var:R"}]}, {"call": "ge", "args": [{"call": "sub", "args": [{"@id": "var:W"}, {"@id": "var:L"}]}, {"call": "mul", "args": [3, {"@id": "var:R"}]}]}], "then": {"call": "can_rent", "args": [{"@id": "var:P"}, {"@id": "var:F"}]}},
    {"@type": "Verify", "and": [{"call": "can_rent", "args": ["holder", "flat 12"]}], "audience": "housing-agency", "nonce": "5d2c90e17ab3468f", "at": "2026-12-22T12:00:00Z", "trust": [{"issuer": "bakery", "key": "2871e39e30afccdea097686f9f80280c520669b19d26e3b2d60b090e52279390", "predicates": ["wage"]}, {"issuer": "credit-register", "key": "a205ba7096adf215bfe6b9d51ffc35fc557ea19748d77b5a5bf753d38bb7d253", "predicates": ["repayments"]}]}
  ]
}
```

It adds and subtracts the commitments itself, following its own rule, and checks
the range proof against the result.

```text
% LS presentation: checked.
% conclusion: can_rent('holder', 'flat 12')
% resting on: bakery (wage), credit-register (repayments)
% signed by the holder of: 1e6d7056d727203780bcdf94cc82c165cad7ddf25d5aa3ed8815b22a3fce025d
% valid at: 2026-12-22T12:00:00Z
% revocation: not checked for bakery, not checked for credit-register
% a verifier learns:
%   can_rent('holder', 'flat 12')
%   wage('holder', V1), from bakery
%   repayments('holder', V2), from credit-register
%   V1 - V2 >= 1950
```

The agency learns that the difference is at least 1,950 euros, and neither
amount. Two presentations of this tenant have no key, identifier, digest,
commitment or signature in common, apart from the keys of the issuers. The
employer and the register can still recognize the credentials they signed.

The cryptography is unaudited and uses variable-time arithmetic.
Use demonstration data only. The [threat model](https://eyereasoner.github.io/eyemind/LS-SPEC#2410-threat-model)
says what the protocol protects and what it leaves open, and
[single-use credentials](https://eyereasoner.github.io/eyemind/LS-SPEC#2411-single-use-credentials)
what can still link two presentations.

## Try it

Run the tenant's program with the saved keys and credentials.

```sh
node bin/eyemind.js examples/private-rent.jsonld examples/data/private-rent-keys.json examples/data/private-rent-employer.json examples/data/private-rent-register.json
```
