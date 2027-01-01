# Fakturasumma

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/invoice-line-total-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/invoice-line-total-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/invoice-line-total-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/invoice-line-total-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=invoice-line-total-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-en-le)

## Frågan

Hur stort är totalbeloppet för Faktura-A?

## Intuitivt svar

Det är 5,80 euro: 2,35 och 2,35 och 1,10. Två rader har samma belopp, men det är två rader. Skrev man upp varje belopp
bara en gång skulle summan bli för låg. I kassan betalar man också två likadana bröd två gånger.

## Historisk bakgrund

Peppol började i maj 2008 som ett europeiskt projekt mellan elva länder, så
att ett företag kunde göra affärer elektroniskt även med en myndighet i ett
annat land. Reglerna för fakturor bestämmer hur beloppen hänger ihop.
Radernas total är summan av deras nettobelopp, och det är den summan som
exemplet beräknar.
[Peppol](https://en.wikipedia.org/wiki/PEPPOL) · [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/)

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
node bin/eyemind.js examples/invoice-line-total-sv.le
node bin/eyemind.js --check-proof examples/proof/invoice-line-total-sv-le.jsonld examples/invoice-line-total-sv.le
```
