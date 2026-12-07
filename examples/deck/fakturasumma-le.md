# Fakturasumma

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/fakturasumma-le.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/fakturasumma-le.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/fakturasumma-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/fakturasumma-le.js) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=fakturasumma-le)

## Frågan

Hur stort är totalbeloppet för Faktura-A?

## Historisk bakgrund

Specifikationen Peppol BIS Billing skiljer mellan fakturaradernas belopp och deras summa. Exemplet beräknar denna summa för en liten faktura. [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/)

## Vad vi berättar för eyemind

Fakturan har två rader på 2,35 euro och en på 1,1 euro. Varje radbelopp räknas in i summan.

## Vad eyemind drar för slutsats

Tre fakturarader, varav två med samma belopp, ger exakt 5,8 euro.

```text
Faktura-A summeras till 5,8 euro.
```

## Vad beviset visar

Beviset samlar alla tre belopp. De två raderna på 2,35 euro räknas var för sig. Kontrollen bekräftar svaren mot programmet med utslaget **checked**.

## Prova själv

Kör programmet och kontrollera det sparade beviset.

```sh
node bin/eyemind.js examples/fakturasumma-le.le
node bin/eyemind.js --check-proof examples/proof/fakturasumma-le.js examples/fakturasumma-le.le
```
