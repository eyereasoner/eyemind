# Togruter

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/rail-connections-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/rail-connections-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/rail-connections-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/rail-connections-no-le.js) · [Redigering](https://eyereasoner.github.io/eyemind/playground/#example=rail-connections-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/rail-connections-pt-le)

## Spørsmålet

Hvilke steder kan man komme til fra Nord?

## Historisk bakgrunn

Euler beskrev forbindelsene mellom landområdene i problemet med Königsbergs broer. Her brukes et nett av direkte forbindelser til å finne ut hvilke steder man kan nå. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## Hva vi forteller eyemind

Det oppdiktede nettet forbinder Nord med Midt, Midt med Sør og Vest med Sør. En direkteforbindelse er nok, og en ny forbindelse kan forlenge en vei.

## Hva eyemind konkluderer

Direkteforbindelser og en rekursiv regel viser at man kommer fra Nord til Midt og Sør.

```text
Nord har forbindelse til Midt.
Nord har forbindelse til Sør.
```

## Hva beviset viser

Beviset tar direkteforbindelsen til Midt og forlenger veien med forbindelsen til Sør. Kontrollen bekrefter svarene mot programmet med resultatet **checked**.

## Prøv selv

Kjør programmet, og kontroller det lagrede beviset.

```sh
node bin/eyemind.js examples/rail-connections-no.le
node bin/eyemind.js --check-proof examples/proof/rail-connections-no-le.js examples/rail-connections-no.le
```
