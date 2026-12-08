# Fakturabeløp

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/invoice-line-total-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/invoice-line-total-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/invoice-line-total-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/invoice-line-total-no-le.js) · [Redigering](https://eyereasoner.github.io/eyemind/playground/#example=invoice-line-total-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-en-le)

## Spørsmålet

Hvor stort er totalbeløpet for Faktura-A?

## Historisk bakgrunn

Spesifikasjonen Peppol BIS Billing skiller mellom beløpene på fakturalinjene og summen av dem. Eksempelet regner ut denne summen for en liten faktura. [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/)

## Hva vi forteller eyemind

Fakturaen har to linjer på 2,35 euro og én på 1,1 euro. Hvert linjebeløp går inn i summen.

## Hva eyemind konkluderer

Tre fakturalinjer, to av dem med samme beløp, gir til sammen nøyaktig 5,8 euro.

```text
Faktura-A beløper seg til 5,8 euro.
```

## Hva beviset viser

Beviset samler alle tre beløpene. De to linjene på 2,35 euro telles hver for seg. Kontrollen bekrefter svarene mot programmet med resultatet **checked**.

## Prøv selv

Kjør programmet, og kontroller det lagrede beviset.

```sh
node bin/eyemind.js examples/invoice-line-total-no.le
node bin/eyemind.js --check-proof examples/proof/invoice-line-total-no-le.js examples/invoice-line-total-no.le
```
