# Partial conditions with proof in Logical English

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/partial-conditions-proof-en.le) · [Answers](https://github.com/eyereasoner/eyemind/blob/main/examples/output/partial-conditions-proof-en.le) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/partial-conditions-proof-en-le.jsonld) · [Check report](https://github.com/eyereasoner/eyemind/blob/main/examples/check/partial-conditions-proof-en-le.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=partial-conditions-proof-en-le)

[All language versions](https://eyereasoner.github.io/eyemind/examples/deck/partial-conditions-proof-nl-le)

## The question

A fictional discount pass requires that you are older than 65 on 1 July 2026
and earned less than € 20,000 in 2025. Can you show that while keeping your
privacy?

## Intuitive answer

Yes. There are two ways to show something: lay the data on the table, or bring a confirmation from somebody who has
seen them. Ada shows a date of birth and an income. Bo shows only two notes that say "older than 65" and "below the
limit". Both qualify, and we know nothing more about Bo. Of course the notes must be for Bo and for these conditions.

## Historical background

In 1982 Andrew Yao asked how two millionaires, Alice and Bob, can find out
which of them is richer without telling each other what they own. The puzzle
opened a field of research into computing with numbers that stay secret.
Bo's question has the same form. Is a hidden income below a limit, and a
hidden birth date before a certain day?
[Yao's Millionaires' problem](https://en.wikipedia.org/wiki/Yao%27s_Millionaires%27_problem) · [W3C on predicate proofs](https://www.w3.org/TR/vc-imp-guide/#predicate-proofs)

## What we tell eyemind

Ada gives her birth date and income to eyemind. Bo gives two proofs to a
verifier. For Bo, eyemind receives only the two confirmations. The demo uses
fictional test facts for them.

Each condition has a name. The same pass rule asks, for Ada and for Bo,
whether both conditions are demonstrated. Per condition, the ground may be a
calculation or a confirmation.

## What eyemind concludes

Ada and Bo both qualify. The answers name the data used for Ada and the two
confirmations for Bo.

```text
application-Ada of Ada demonstrates older-than-65 through birth-date.
application-Ada of Ada demonstrates income-below-limit through income-data.
application-Bo of Bo demonstrates older-than-65 through proof-confirmation.
application-Bo of Bo demonstrates income-below-limit through proof-confirmation.
application-Ada of Ada meets the conditions for the discount pass.
application-Bo of Bo meets the conditions for the discount pass.
```

## What the proof establishes

The report gives `verdict('checked')`. eyemind checks the calculations for
Ada, and that the confirmations for Bo fit his application and the two tests.
The cryptographic check belongs to the external verifier.

## Try it

```sh
node bin/eyemind.js examples/partial-conditions-proof-en.le
node bin/eyemind.js --check-proof examples/proof/partial-conditions-proof-en-le.jsonld examples/partial-conditions-proof-en.le
```

Remove the income confirmation for Bo. Then only Ada still qualifies.
