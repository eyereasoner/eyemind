# Eligibility without revealing income in Logic Markdown

*Ana shows that an income is low enough, and the city does not learn how low.*

[private-eligibility-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/private-eligibility-md.md) · [data/private-eligibility-md.json](https://github.com/eyereasoner/eyemind/blob/main/examples/data/private-eligibility-md.json) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/private-eligibility-md.json) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=private-eligibility-md)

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

The page has the public rules and one question. Ana's facts are in the credential, a file of its own with a signature. `hide` keeps the income secret, and `never use` rules out every proof that
needs the address.

```markdown
<!-- Ana asks for a housing allowance with a credential of the social services. Shows a page with `Presentation`: it proves the
     answer, hides the income, and leaves out the address. The seed and the fixed time are for demonstration only. -->

# May Ana have the allowance?

You live in Belgium and earn less than 35,000 euros. Or you have an address and earn **less than 20,000**.

## Rules

### eligible(?person) if

- resident(?person, belgium)
- income(?person, ?income)
- ?income < 35000

### eligible(?person) if

- address(?person, ?address)
- income(?person, ?income)
- ?income < 20000

## Questions

- eligible(ana)

## Presentation

- audience: city-hall
- nonce: 0b1f6c1ad8e94f27
- hide: income
- never use: address
- seed: ana demo seed
- at: 2026-12-21T12:00:00Z
```

## What eyemind concludes

```json
  "conclusion": "eligible('ana')",
      "bits": 54,
```

Both rules would do. The page takes the first, because the second needs the address. The presentation says that Ana is eligible, and has a proof that the hidden income is less than 35000.

## What the proof establishes

The city makes a page with the same rules and question, and with this section:

```markdown
## Verification

- audience: city-hall
- nonce: 0b1f6c1ad8e94f27
- trust: social-services, 890cf95c4cb0344aea4127a4ee2568a171fe1de3b6cb1a8e9df4ba280fd6f654, resident, income, address
- at: 2026-12-21T12:00:00Z
```

Run on that page and the presentation, `--check-proof` says **checked**. The city learns that Ana lives in Belgium and earns less than 35000, and nothing else. The cryptography is unaudited, so
use demonstration data only.

## Try it

```sh
node bin/eyemind.js examples/private-eligibility-md.md examples/data/private-eligibility-md.json
```

Change `never use: address` to `never use: resident`. Now the page must take the second rule. The city then sees the address, and learns that the income is less than 20000.
