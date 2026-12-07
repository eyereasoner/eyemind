# Fakturabeløp

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/fakturabelop-le.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/fakturabelop-le.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/fakturabelop-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/fakturabelop-le.js) · [Redigering](https://eyereasoner.github.io/eyemind/playground/#example=fakturabelop-le)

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
node bin/eyemind.js examples/fakturabelop-le.le
node bin/eyemind.js --check-proof examples/proof/fakturabelop-le.js examples/fakturabelop-le.le
```
