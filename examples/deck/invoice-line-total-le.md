# Invoice line total

[source](https://github.com/eyereasoner/eyemind/blob/main/examples/invoice-line-total-le.le) · [answers](https://github.com/eyereasoner/eyemind/blob/main/examples/output/invoice-line-total-le.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/invoice-line-total-le.js) · [check report](https://github.com/eyereasoner/eyemind/blob/main/examples/check/invoice-line-total-le.js) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=invoice-line-total-le)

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
node bin/eyemind.js examples/invoice-line-total-le.le
node bin/eyemind.js --check-proof examples/proof/invoice-line-total-le.js examples/invoice-line-total-le.le
```
