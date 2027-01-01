# Invoice line total

[source](https://github.com/eyereasoner/eyemind/blob/main/examples/invoice-line-total-en.le) · [answers](https://github.com/eyereasoner/eyemind/blob/main/examples/output/invoice-line-total-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/invoice-line-total-en-le.jsonld) · [check report](https://github.com/eyereasoner/eyemind/blob/main/examples/check/invoice-line-total-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=invoice-line-total-en-le)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-pl-le)

## The question

What is the total for Invoice-A?

## Intuitive answer

It is 5.80 euros: 2.35 and 2.35 and 1.10. Two lines have the same amount, but they are two lines. If you wrote down
each amount only once, the total would be too low. At the checkout two equal loaves of bread are also charged twice.

## Historical background

Peppol began in May 2008 as a European project of eleven countries, so that
a company could send its invoice to a government in another country. Its
rules spell out how the amounts on an invoice fit together. One of them says
that the total of the lines is the sum of their net amounts, which is the
sum in this example.
[Peppol](https://en.wikipedia.org/wiki/PEPPOL) · [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/)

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
node bin/eyemind.js --check-proof examples/proof/invoice-line-total-en-le.jsonld examples/invoice-line-total-en.le
```
