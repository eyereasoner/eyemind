# Invoice line total

[source](https://github.com/eyereasoner/eyemind/blob/main/examples/invoice-line-total-en.le) · [answers](https://github.com/eyereasoner/eyemind/blob/main/examples/output/invoice-line-total-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/invoice-line-total-en-le.js) · [check report](https://github.com/eyereasoner/eyemind/blob/main/examples/check/invoice-line-total-en-le.js) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=invoice-line-total-en-le)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-da-le) · [Norsk bokmål](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-no-le) · [Ελληνικά](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-el-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-pl-le)

## The question

What is the total for Invoice-A?

## Historical background

Peppol BIS Billing distinguishes the net amounts of individual invoice lines and their sum. The example uses that sum for a small invoice. [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/)

## What we tell eyemind

The invoice has two lines of 2.35 euros and one of 1.1 euros. Each line amount contributes to the total.

## What eyemind concludes

Three lines, two with the same amount, total exactly 5.8 euros.

```text
Invoice-A totals 5.8 euros.
```

## What the proof establishes

The proof collects the three amounts. Each of the two lines for 2.35 euros contributes to the sum. The checker gives the verdict **checked** for these answers against the program.

## Try it

Run the program and check its saved proof.

```sh
node bin/eyemind.js examples/invoice-line-total-en.le
node bin/eyemind.js --check-proof examples/proof/invoice-line-total-en-le.js examples/invoice-line-total-en.le
```
