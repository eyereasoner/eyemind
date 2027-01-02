# Delfour phone in Logic Markdown

*A phone tells a shop that somebody wants little sugar, and keeps the reason to itself.*

[delfour-phone-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/delfour-phone-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/delfour-phone-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/delfour-phone-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/delfour-phone-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=delfour-phone-md)

## The question

What can the phone share with the store scanner?

## Intuitive answer

That the household wants little sugar, and not why. It is like telling a waiter "no sugar, please". The waiter can
help you and need not know about your health. The phone knows the reason, draws the conclusion, and only the
conclusion leaves the phone.

## Historical background

Ruben Verborgh’s 2025 Delfour scenario describes sharing a request for low-sugar shopping assistance derived from private household data. [Inside the Insight Economy](https://ruben.verborgh.org/blog/2025/08/12/inside-the-insight-economy/)

## What we tell eyemind

The rules use the condition. The question asks only for the message, and so the answer has nothing else in it.

```markdown
<!-- A phone knows something private about a household and helps with shopping. Shows a question that asks only for what
     may leave the phone. The scenario is from Ruben Verborgh, "Inside the Insight Economy" (2025). -->

# What may the shop know?

Somebody at home has diabetes. The shop can help with **low sugar**. It need not know why.

## Facts

These facts stay in the phone.

- household(Delfour)
- condition(Delfour, diabetes)

What a condition asks for, and for which needs the household wants help.

- asks(diabetes, "low sugar")
- asks(hypertension, "low salt")

- shares(Delfour, "low sugar")

## Rules

### need(?household, ?need) if

- household(?household)
- condition(?household, ?condition)
- asks(?condition, ?need)

Only what the household wants to share goes out.

### message(shop, ?need) if

- need(?household, ?need)
- shares(?household, ?need)

## Questions

- message(shop, ?need)

## Checks

The message never names a condition.

### message(?to, ?need) only if

- shares(?household, ?need)
- count(condition(?household, ?need)) = 0

## Expectations

- [x] message(shop, "low sugar")
- [ ] message(shop, "low salt")
```

## What eyemind concludes

```text
### message(shop, ?need)

- message(shop, low sugar)
```

The shop hears one thing: low sugar.

## What the proof establishes

The verdict is **checked**. The proof itself does name the condition, as it shows where the message comes from. So the proof stays in the phone, like the facts.

## Try it

```sh
node bin/eyemind.js examples/delfour-phone-md.md
node bin/eyemind.js --prove-and-check --to md examples/delfour-phone-md.md
```

Remove `- shares(Delfour, "low sugar")`, add `- shares(Delfour, "low salt")`, and remove the expectations. The household has no such need, so nothing leaves the phone.
