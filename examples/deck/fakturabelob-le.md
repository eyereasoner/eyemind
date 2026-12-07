# Fakturabeløb

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/fakturabelob-le.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/fakturabelob-le.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/fakturabelob-le.js) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/fakturabelob-le.js) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=fakturabelob-le)

## Spørgsmålet

Hvor stort er det samlede beløb for Faktura-A?

## Historisk baggrund

Specifikationen Peppol BIS Billing skelner mellem beløbene på fakturalinjerne og deres sum. Eksemplet beregner denne sum for en lille faktura. [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/)

## Hvad vi fortæller eyemind

Fakturaen har to linjer på 2,35 euro og en på 1,1 euro. Hvert linjebeløb indgår i summen.

## Hvad eyemind konkluderer

Tre fakturalinjer, heraf to med samme beløb, giver præcis 5,8 euro.

```text
Faktura-A lyder på 5,8 euro.
```

## Hvad beviset viser

Beviset samler alle tre beløb. De to linjer på 2,35 euro tæller hver for sig. Kontrollen bekræfter svarene i forhold til programmet med resultatet **checked**.

## Prøv selv

Kør programmet, og kontrollér det gemte bevis.

```sh
node bin/eyemind.js examples/fakturabelob-le.le
node bin/eyemind.js --check-proof examples/proof/fakturabelob-le.js examples/fakturabelob-le.le
```
