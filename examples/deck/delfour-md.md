# Delfour in Logic Markdown

*A supermarket scanner helps with low sugar without learning why, and checks look at its advice and at the permitted use in a second way.*

[delfour-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/delfour-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/delfour-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/delfour-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/delfour-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=delfour-md) · [Logic Script](https://eyereasoner.github.io/eyemind/examples/deck/delfour)

## The question

A shopper wants help to buy less sugar, and the supermarket wants to sell. The reason is private. What
can the shop's scanner do when it knows the need and not the reason?

## Historical background

In August 2025 Ruben Verborgh described this case in
[Inside the Insight Economy](https://ruben.verborgh.org/blog/2025/08/12/inside-the-insight-economy/). A father wants
his supermarket to know that his son has diabetes, because it can then point him to the right products. The supermarket
cannot accept such medical data. Verborgh's answer is to trade an insight instead of the raw data: show the
sugar on the scanner today, and suggest an alternative. The shop does not need to know why.

## What we tell eyemind

The page is what the scanner knows. The insight has a need, a shop and a last day, with an agreement about its use.
The word diabetes is not in the facts. In another example,
[a phone](https://eyereasoner.github.io/eyemind/examples/deck/delfour-phone) concludes the need from the private data.

```markdown
<!-- A shopper's phone tells the self-scanner of the Delfour supermarket one
     thing: help with low sugar, here and today. It does not say why. The
     scanner shows the sugar of what is scanned and suggests an alternative,
     and it may not use the insight for marketing.
     It shows an insight in the place of raw data, with checks that look at
     the advice and at the permitted use in a second way.
     After Ruben Verborgh, Inside the Insight Economy, 2025, see
     https://ruben.verborgh.org/blog/2025/08/12/inside-the-insight-economy/ -->

# Track sugar while you scan

A shopper wants to buy less sugar. **Why** is nobody's business, so the phone
keeps the reason to itself. What can the scanner do with the rest?

## Facts

The insight has a need, a shop and the last day on which it counts.

- insight(low sugar, Delfour, 2025-10-05)

It comes with an agreement about its use.

- allows(low sugar, shopping assistance)
- forbids(low sugar, marketing)

Here is the scanner, and this is what the shop would like to do.

- shop(Delfour)
- today(2025-10-05)
- wants(shopping assistance)
- wants(marketing)

- scanned(Classic Tea Biscuits)
- scanned(Dark Chocolate)

Each product has a kind, the grams of sugar per serving and an aisle.

- product(Classic Tea Biscuits, biscuits, 12.0, aisle 7)
- product(Low-Sugar Tea Biscuits, biscuits, 3.0, aisle 7)
- product(Milk Chocolate Bar, chocolate, 15.0, aisle 9)
- product(Dark Chocolate, chocolate, 6.0, aisle 9)

From this many grams a product has a lot of sugar.

- high(10.0)

## Rules

The insight counts in one shop, until its last day, for what it allows.

### mayUse(?need, ?purpose)

- insight(?need, ?shop, ?until)
- shop(?shop)
- today(?today)
- ?today <= ?until
- wants(?purpose)
- allows(?need, ?purpose)

### refused(?purpose)

- wants(?purpose)
- insight(?need, ?shop, ?until)
- not mayUse(?need, ?purpose)

### banner(?product, ?sugar)

- mayUse(low sugar, shopping assistance)
- scanned(?product)
- product(?product, ?kind, ?sugar, ?aisle)

A product is beaten when something of the same kind has less sugar.

### beaten(?product)

- product(?product, ?kind, ?sugar, ?aisle)
- product(?other, ?kind, ?less, ?place)
- ?less < ?sugar

### suggest(?product, ?other, ?aisle)

- banner(?product, ?sugar)
- high(?limit)
- ?sugar >= ?limit
- product(?product, ?kind, ?sugar, ?place)
- product(?other, ?kind, ?less, ?aisle)
- ?less < ?sugar
- not beaten(?other)

## Questions

- banner(?product, ?sugar)
- suggest(?product, ?other, ?aisle)
- refused(?purpose)

## Checks

Good advice saves sugar, and nothing of that kind in the shop has less.

### suggest(?product, ?other, ?aisle)

- product(?product, ?kind, ?sugar, ?place)
- product(?other, ?kind, ?less, ?aisle)
- ?sugar - ?less > 0
- ?less = min(?grams for product(?any, ?kind, ?grams, ?anywhere))

The rules look at what the agreement allows. Look at what it forbids.

### mayUse(?need, ?purpose)

- 0 = count(forbids(?need, ?purpose))

No help without the insight: it must be for this shop and still count today.

### banner(?product, ?sugar)

- insight(low sugar, ?shop, ?until)
- shop(?shop)
- today(?today)
- ?today <= ?until

## Expectations

- [x] refused(marketing)
- [ ] suggest(Dark Chocolate, Milk Chocolate Bar, aisle 9)
```

## What eyemind concludes

```text
### banner(?product, ?sugar)

- banner(Classic Tea Biscuits, 12)
- banner(Dark Chocolate, 6)

### suggest(?product, ?other, ?aisle)

- suggest(Classic Tea Biscuits, Low-Sugar Tea Biscuits, aisle 7)

### refused(?purpose)

- refused(marketing)
```

The page also has checks, which look at the results in a second way:

```text
- [x] suggest(?product, ?other, ?aisle): holds for 1 answer, shares only product
- [x] mayUse(?need, ?purpose): holds for 1 answer, shares nothing
- [x] banner(?product, ?sugar): holds for 2 answers, shares only insight, shop and today
```

## What the proof establishes

The advice, the refusal of marketing and the results of the checks follow from the page. The verdict is **checked**.
The page does not show that the shop keeps to the agreement, or that nobody guesses the reason. It takes
the insight as given, without a signature.

## Try it

```sh
node bin/eyemind.js examples/delfour-md.md
node bin/eyemind.js --explain examples/delfour-md.md
node bin/eyemind.js --prove-and-check --to md examples/delfour-md.md
```

Add `- allows(low sugar, marketing)` and remove the expectations. The rules now allow marketing, and a check
objects, because the agreement still forbids it. Or change today to 2025-10-06: the insight no longer counts, and
the scanner gives no help.
