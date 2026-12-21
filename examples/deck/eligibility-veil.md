# Eligibility without revealing income

*Veil presents Ana's eligibility under public rules without revealing her income, refusing the proof that uses her address.*

[LS holder program](https://github.com/eyereasoner/eyemind/blob/main/examples/eligibility-veil.jsonld) · [Credential](https://github.com/eyereasoner/eyemind/blob/main/examples/data/eligibility-veil.json) · [Presentation](https://github.com/eyereasoner/eyemind/blob/main/examples/output/eligibility-veil.json) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=eligibility-veil)

## The question

Ana's city grants a housing allowance by public rules: a resident of Belgium
with an income below 35000 is eligible, and so is anyone with an address and an
income below 20000. Ana holds a credential in which the social services sign her
income, her residence and her address. Can she show the city that she is
eligible, under those rules, without revealing what she earns or where she
lives?

## Historical background

Zero-knowledge proofs were first conceived in 1985 by Shafi Goldwasser, Silvio
Micali and Charles Rackoff, whose paper measured the knowledge a proof transfers
from prover to verifier, and showed that a proof can transfer none beyond the
truth of what it proves. A commitment lets a prover fix a value without showing
it; the Pedersen commitment scheme hides the value information-theoretically
and can be opened later. The W3C Verifiable Credentials Data Model v2.0, a
Recommendation since 15 May 2025, names the roles this example plays, issuer,
holder and verifier, and defines selective disclosure as the ability of a
holder to make fine-grained decisions about what information to share. Veil
puts these pieces under a logic program: the rules are public, the claims are
signed, and the reasoner chooses the proof that shares least.
[Zero-knowledge proof, History](https://en.wikipedia.org/wiki/Zero-knowledge_proof#History) · [Commitment scheme](https://en.wikipedia.org/wiki/Commitment_scheme) · [Verifiable Credentials Data Model v2.0](https://www.w3.org/TR/vc-data-model-2.0/)

## What we tell eyemind

The issuer signs three LS facts about Ana. The [Veil profile of
LS](https://eyereasoner.github.io/eyemind/LS-SPEC#24-veil) describes
the roles and the evidence they exchange. The issuer program below
uses a public demonstration seed. Save it as `issuer.jsonld`.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": "Issue three signed claims about Ana using a public demonstration seed.",
  "veil": {
    "role": "issuer",
    "issuer": "social-services",
    "seed": "social services demo seed"
  },
  "statements": [
    {"@type": "Fact", "then": {"call": "income", "args": ["ana", 18000]}},
    {"@type": "Fact", "then": {"call": "resident", "args": ["ana", "belgium"]}},
    {"@type": "Fact", "then": {"call": "address", "args": ["ana", "Kerkstraat 1, Gent"]}}
  ]
}
```

Ana’s holder program uses ordinary LS backward rules. Her policy forbids
using the address claim and requires the income amount to stay hidden.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": "Ana proves eligibility for a housing allowance. The first rule uses a hidden income and public residence. The second uses an address that her policy excludes.",
  "veil": {
    "role": "holder",
    "nonce": "city-hall-2026-12-21",
    "neverReveal": [
      "income"
    ],
    "neverUse": [
      "address"
    ]
  },
  "statements": [
    {"@type": "BackwardRule", "and": [{"call": "resident", "args": [{"@id": "var:P"}, "belgium"]}, {"call": "income", "args": [{"@id": "var:P"}, {"@id": "var:I"}]}, {"call": "lt", "args": [{"@id": "var:I"}, 35000]}], "then": {"call": "eligible", "args": [{"@id": "var:P"}]}},
    {"@type": "BackwardRule", "and": [{"call": "address", "args": [{"@id": "var:P"}, {"@id": "var:_"}]}, {"call": "income", "args": [{"@id": "var:P"}, {"@id": "var:I"}]}, {"call": "lt", "args": [{"@id": "var:I"}, 20000]}], "then": {"call": "eligible", "args": [{"@id": "var:P"}]}},
    {"@type": "Query", "and": [{"call": "eligible", "args": ["ana"]}], "then": {"call": "eligible", "args": ["ana"]}}
  ]
}
```

## What eyemind concludes

Both rules establish eligibility. The second uses the address, so the
holder selects the first. The presentation includes the conclusion and
a proof of the income comparison. These lines come from different
parts of the JSON.

```json
  "conclusion": "eligible('ana')",
      "op": "lt",
      "bound": "35000",
```

Neither the amount nor the address appears in the presentation.
The private credential contains both.

## What a verifier checks

The city uses the same rules and query and supplies its own trusted
issuer key and nonce. Save this program as `city.jsonld`.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": "Check the presentation against the city rules, trusted issuer and requested conclusion.",
  "veil": {
    "role": "verifier",
    "nonce": "city-hall-2026-12-21",
    "trust": [
      {
        "issuer": "social-services",
        "key": "59dc0a1bd2eea962c25c24aee1ac2736f47485721dc188079b0f1f82372e936d",
        "predicates": [
          "resident",
          "income",
          "address"
        ]
      }
    ]
  },
  "statements": [
    {"@type": "BackwardRule", "and": [{"call": "resident", "args": [{"@id": "var:P"}, "belgium"]}, {"call": "income", "args": [{"@id": "var:P"}, {"@id": "var:I"}]}, {"call": "lt", "args": [{"@id": "var:I"}, 35000]}], "then": {"call": "eligible", "args": [{"@id": "var:P"}]}},
    {"@type": "BackwardRule", "and": [{"call": "address", "args": [{"@id": "var:P"}, {"@id": "var:_"}]}, {"call": "income", "args": [{"@id": "var:P"}, {"@id": "var:I"}]}, {"call": "lt", "args": [{"@id": "var:I"}, 20000]}], "then": {"call": "eligible", "args": [{"@id": "var:P"}]}},
    {"@type": "Query", "and": [{"call": "eligible", "args": ["ana"]}], "then": {"call": "eligible", "args": ["ana"]}}
  ]
}
```

Run `eyemind issuer.jsonld > credential.json`, then
`eyemind examples/eligibility-veil.jsonld credential.json > presentation.json`.
Check it with `eyemind --check-proof presentation.json city.jsonld`.
The checker verifies the issuer signature, the two cited claims, the
rule application and the range proof without repeating the search.

```text
% Veil presentation: checked.
% conclusion: eligible('ana')
% resting on: social-services (resident, income)
% a verifier learns:
%   eligible('ana')
%   resident('ana', 'belgium'), from social-services
%   income('ana', V1), from social-services
%   V1 < 35000
```

The cryptography is unaudited and uses variable-time arithmetic.
Use demonstration data only.

## Try it

Run Ana’s LS program with the saved credential.

```sh
node bin/eyemind.js examples/eligibility-veil.jsonld examples/data/eligibility-veil.json
```
