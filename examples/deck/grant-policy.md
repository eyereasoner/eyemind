# Grant policy

[Source](https://github.com/eyereasoner/eyemind/blob/main/examples/grant-policy.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/grant-policy.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/grant-policy.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/grant-policy.jsonld) · [Try it in the playground](https://eyereasoner.github.io/eyemind/playground/#example=grant-policy)

## The question

Who gets an energy grant or a household top-up?

## Intuitive answer

Ann, Cara and Dan get a grant, and Ann and Dan a top-up as well. Lay each application next to the conditions. Bob
earns too much. Eve has had a grant before. For the others we must know that they did *not* have one, so the list of
earlier grants has to be complete.

## Historical background

Andrew Appel and Edward Felten’s 1999 system paired requests with proofs a recipient could verify. Here, a policy decision carries evidence an auditor can inspect later. [Proof-Carrying Authentication](https://www.cs.princeton.edu/~appel/papers/says.pdf)

## What we tell eyemind

Applicants with monthly income below 2500 qualify unless they already received a grant. A qualifying household of three or more gets a top-up. Applicants with income at or above 2500 are refused.

```json
{
      "@type": "Fact",
      "comment": "The applications: name, monthly income and household size.",
      "then": { "call": "applicant", "args": ["ann"] }
    }
```

## What eyemind concludes

Ann, Cara and Dan qualify. Ann and Dan also get top-ups. Bob is refused on income grounds, and Eve already received a grant.

```js
refused('bob', 'income above 2500')
grant('ann')
grant('cara')
grant('dan')
top_up('ann')
top_up('dan')
```

## What the proof establishes

The proof records which applications satisfied each rule, including the absence of an earlier grant where required. The audited grants example reads the saved proof and report. The verdict is **checked**.

## Try it

```sh
eyemind examples/grant-policy.jsonld
eyemind --check-proof examples/proof/grant-policy.jsonld examples/grant-policy.jsonld
```
