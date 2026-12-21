# Eligibility without revealing income

*Veil presents Ana's eligibility under public rules without revealing her income, refusing the proof that uses her address.*

[Holder document](https://github.com/eyereasoner/eyemind/blob/main/examples/eligibility-veil.veil) · [Credential](https://github.com/eyereasoner/eyemind/blob/main/examples/data/eligibility-veil.json) · [Presentation](https://github.com/eyereasoner/eyemind/blob/main/examples/output/eligibility-veil.json) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=eligibility-veil)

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

Three documents take part. The social services issue a credential from an
issuer document; its key comes from a demo seed, so the credential is the same
every time:

```text
issuer: social-services
key: "social services demo seed"
claims:
    income(ana, 18000).
    resident(ana, belgium).
    address(ana, "Kerkstraat 1, Gent").
```

Each integer of a claim becomes a Pedersen commitment, and each claim a salted
digest; the issuer signs the digests. Ana's holder document gives the city's
rules, her credential, her policy and what she discloses:

```text
rules:
    eligible(P) :- resident(P, belgium), income(P, I), I < 35000.
    eligible(P) :- address(P, _), income(P, I), I < 20000.

credentials:
    data/eligibility-veil.json

policy:
    never reveal income.
    never use address.

disclose: eligible(ana).
nonce: "city-hall-2026-12-21"
```

## What eyemind concludes

Veil finds every proof of `eligible(ana)` with Ana's clear values, then works
out what a verifier would see of each. The second proof uses her address, which
her policy never uses. The first is allowed: her income stays a commitment, and
the comparison `I < 35000` becomes a zero-knowledge range proof. The
presentation's report says so:

```json
    "% Veil: disclosing eligible(ana)",
    "% proof 1: allowed; a verifier learns 3 things besides the conclusion",
    "% proof 2: not allowed; it uses address(ana, \"Kerkstraat 1, Gent\"), and the policy never uses address",
    "% presenting proof 1; a verifier learns:",
    "%   eligible(ana)",
    "%   resident(ana, belgium), from social-services",
    "%   income(ana, V1), from social-services",
    "%   V1 < 35000"
```

The income claim appears only in its committed form, and the presentation
carries one range proof for it:

```json
      "form": "income(ana, 'veil:commitment'('23a976921069f326bafcc03dd0c214ec015bdd90d6b067cb98b103037b8eeb7c'))"
      "op": "lt",
      "bound": "35000",
```

The number 18000 appears nowhere in the presentation.

## What a verifier checks

The city checks the presentation against its own document: the same rules, the
issuers it trusts with their public keys, and the nonce it asked Ana to answer.

```text
rules:
    eligible(P) :- resident(P, belgium), income(P, I), I < 35000.
    eligible(P) :- address(P, _), income(P, I), I < 20000.

trust:
    social-services 59dc0a1bd2eea962c25c24aee1ac2736f47485721dc188079b0f1f82372e936d for income, resident, address.

nonce: "city-hall-2026-12-21"
```

`eyemind --check-proof PRESENTATION CITY.veil` checks the issuer's signature,
that each claim is one the credential signs, the step against the first rule,
and the range proof, without searching, and prints what it learned:

```text
% Veil presentation: checked.
% conclusion: eligible(ana)
% resting on: social-services (resident, income)
```

Veil's cryptography is written out in eyemind, unaudited and not
constant-time: it shows what such reasoning can do, not a system to trust with
real secrets.

## Try it

```sh
node bin/eyemind.js examples/eligibility-veil.veil examples/data/eligibility-veil.json
```
