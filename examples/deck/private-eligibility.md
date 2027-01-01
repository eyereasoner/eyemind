# Eligibility without revealing income

*Ana proves eligibility under public rules without revealing her income or using her address.*

[LS holder program](https://github.com/eyereasoner/eyemind/blob/main/examples/private-eligibility.jsonld) · [Credential](https://github.com/eyereasoner/eyemind/blob/main/examples/data/private-eligibility.json) · [Presentation](https://github.com/eyereasoner/eyemind/blob/main/examples/output/private-eligibility.json) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=private-eligibility)

## The question

Ana's city grants a housing allowance by public rules: a resident of Belgium
with an income below 35,000 euros is eligible, and so is anyone with an
address and an income below 20,000 euros. Ana holds a credential in which the
social services sign her income, her residence and her address. Can she show
the city that she is eligible, under those rules, without revealing what she
earns or where she lives?

## Intuitive answer

Yes. The city learns that her income is below 35,000, and not what it is. It is like showing at the door that you are
old enough, without telling your birthday. The number is in a sealed envelope that the social services have signed.
Mathematics can show that what is in it is below the limit, without opening it. Her address is not needed for this
rule, so it is left out.

## Historical background

Zero-knowledge proofs were first conceived in 1985 by Shafi Goldwasser, Silvio
Micali and Charles Rackoff, whose paper measured the knowledge a proof transfers
from prover to verifier, and showed that a proof can transfer none beyond the
truth of what it proves. A commitment lets a prover fix a value without showing
it; the Pedersen commitment scheme hides the value information-theoretically
and can be opened later. The W3C Verifiable Credentials Data Model v2.0, a
Recommendation since 15 May 2025, names the roles this example plays, issuer,
holder and verifier, and defines selective disclosure as the ability of a
holder to make fine-grained decisions about what information to share. Here LS selects a proof from public rules and signed claims under Ana’s disclosure policy.
[Zero-knowledge proof, History](https://en.wikipedia.org/wiki/Zero-knowledge_proof#History) · [Commitment scheme](https://en.wikipedia.org/wiki/Commitment_scheme) · [Verifiable Credentials Data Model v2.0](https://www.w3.org/TR/vc-data-model-2.0/)

## What we tell eyemind

The issuer uses `Issue` to sign three LS facts about Ana. The [LS specification](https://eyereasoner.github.io/eyemind/LS-SPEC#24-selective-disclosure) describes
the roles and the evidence they exchange. The issuer program below
uses a public demonstration seed. Save it as `issuer.jsonld`.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": "Issue three signed claims about Ana, bound to her key, using a public demonstration seed.",
  "statements": [
    {"@type": "Fact", "then": {"call": "income", "args": ["ana", 18000]}},
    {"@type": "Fact", "then": {"call": "resident", "args": ["ana", "belgium"]}},
    {"@type": "Fact", "then": {"call": "address", "args": ["ana", "Kerkstraat 1, Gent"]}},
    {"@type": "Issue", "issuer": "social-services", "seed": "social services demo seed", "holderKey": "5e73674edf8a28adca093a769e75f0957660988fc82e63e86c30c40a97dd3fd5", "validFrom": "2026-12-01T00:00:00Z", "validUntil": "2027-11-30T23:59:59Z"}
  ]
}
```

The credential is bound to the public key of Ana's own key pair, so a copy of
it is of no use to anybody else, and it is valid for a year.

Ana’s holder program uses ordinary LS backward rules. Her `Present` statement forbids
using the address claim and requires the income amount to stay hidden. It
names the city as its audience and repeats the nonce that the city sent her.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": "Ana proves eligibility for a housing allowance. The first rule uses a hidden income and public residence. The second uses an address that her policy excludes.",
  "statements": [
    {"@type": "BackwardRule", "and": [{"call": "resident", "args": [{"@id": "var:P"}, "belgium"]}, {"call": "income", "args": [{"@id": "var:P"}, {"@id": "var:I"}]}, {"call": "lt", "args": [{"@id": "var:I"}, 35000]}], "then": {"call": "eligible", "args": [{"@id": "var:P"}]}},
    {"@type": "BackwardRule", "and": [{"call": "address", "args": [{"@id": "var:P"}, {"@id": "var:_"}]}, {"call": "income", "args": [{"@id": "var:P"}, {"@id": "var:I"}]}, {"call": "lt", "args": [{"@id": "var:I"}, 20000]}], "then": {"call": "eligible", "args": [{"@id": "var:P"}]}},
    {"@type": "Present", "and": [{"call": "eligible", "args": ["ana"]}], "audience": "city-hall", "nonce": "0b1f6c1ad8e94f27", "seed": "ana demo seed", "at": "2026-12-21T12:00:00Z", "neverReveal": ["income"], "neverUse": ["address"]}
  ]
}
```

## What eyemind concludes

Both rules establish eligibility. The second uses the address, so the
holder selects the first. The presentation includes the conclusion and
a range proof for the income comparison. These lines come from different
parts of the JSON.

```json
  "conclusion": "eligible('ana')",
      "bits": 54,
```

The proof has 54 bits because an issuer signs only integers that fit in them,
whatever Ana earns. Neither the amount nor the address appears in the presentation.
The private credential contains both.

## What a verifier checks

The city uses `Verify` with the same rules and goal and supplies its own name,
nonce and trusted issuer key. Save this program as `city.jsonld`.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": "Check the presentation against the city rules, trusted issuer and requested conclusion.",
  "statements": [
    {"@type": "BackwardRule", "and": [{"call": "resident", "args": [{"@id": "var:P"}, "belgium"]}, {"call": "income", "args": [{"@id": "var:P"}, {"@id": "var:I"}]}, {"call": "lt", "args": [{"@id": "var:I"}, 35000]}], "then": {"call": "eligible", "args": [{"@id": "var:P"}]}},
    {"@type": "BackwardRule", "and": [{"call": "address", "args": [{"@id": "var:P"}, {"@id": "var:_"}]}, {"call": "income", "args": [{"@id": "var:P"}, {"@id": "var:I"}]}, {"call": "lt", "args": [{"@id": "var:I"}, 20000]}], "then": {"call": "eligible", "args": [{"@id": "var:P"}]}},
    {"@type": "Verify", "and": [{"call": "eligible", "args": ["ana"]}], "audience": "city-hall", "nonce": "0b1f6c1ad8e94f27", "at": "2026-12-21T12:00:00Z", "trust": [{"issuer": "social-services", "key": "890cf95c4cb0344aea4127a4ee2568a171fe1de3b6cb1a8e9df4ba280fd6f654", "predicates": ["resident", "income", "address"]}]}
  ]
}
```

Run `eyemind issuer.jsonld > credential.json`, then
`eyemind examples/private-eligibility.jsonld credential.json > presentation.json`.
Check it with `eyemind --check-proof presentation.json city.jsonld`.
The checker verifies the issuer's and Ana's signatures, the period of the
credential, the two cited claims, the rule application and the range proof
without repeating the search.

```text
% LS presentation: checked.
% conclusion: eligible('ana')
% resting on: social-services (resident, income)
% signed by the holder of: 5e73674edf8a28adca093a769e75f0957660988fc82e63e86c30c40a97dd3fd5
% valid at: 2026-12-21T12:00:00Z
% revocation: not checked for social-services
% a verifier learns:
%   eligible('ana')
%   resident('ana', 'belgium'), from social-services
%   income('ana', V1), from social-services
%   V1 < 35000
```

The seeds stand in the programs so that everybody gets the same files, and `at`
fixes the time for the same reason. Without them, `GenerateKey` makes a random
key pair, kept in a file of its own, and the clock decides. The city could also
demand a current revocation list from the issuer.

The cryptography is unaudited and uses variable-time arithmetic.
Use demonstration data only. The [threat model](https://eyereasoner.github.io/eyemind/LS-SPEC#2410-threat-model)
says what the protocol protects and what it leaves open.
Verifiers can recognize Ana by her name and key. The
[tenancy example](https://eyereasoner.github.io/eyemind/examples/deck/private-rent)
shows credentials that do not link one request to the next.

## Try it

Run Ana’s LS program with the saved credential.

```sh
node bin/eyemind.js examples/private-eligibility.jsonld examples/data/private-eligibility.json
```
