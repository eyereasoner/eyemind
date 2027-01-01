# Fakturabeløb

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/invoice-line-total-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/invoice-line-total-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/invoice-line-total-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/invoice-line-total-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=invoice-line-total-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-en-le)

## Spørgsmålet

Hvor stort er det samlede beløb for Faktura-A?

## Intuitivt svar

Det er 5,80 euro: 2,35 og 2,35 og 1,10. To linjer har samme beløb, men det er to linjer. Skrev man kun hvert beløb ned
en gang, blev summen for lav. Ved kassen betaler man også to ens brød to gange.

## Historisk baggrund

Peppol begyndte i maj 2008 som et europæisk projekt mellem elleve lande, så
en virksomhed også kunne handle elektronisk med en myndighed i et andet
land. Reglerne for fakturaer fastlægger, hvordan beløbene hænger sammen.
Linjernes total er summen af deres nettobeløb, og det er den sum, eksemplet
beregner.
[Peppol](https://en.wikipedia.org/wiki/PEPPOL) · [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/)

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
node bin/eyemind.js examples/invoice-line-total-da.le
node bin/eyemind.js --check-proof examples/proof/invoice-line-total-da-le.jsonld examples/invoice-line-total-da.le
```
