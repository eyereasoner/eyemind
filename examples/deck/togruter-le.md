# Togruter

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/togruter-le.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/togruter-le.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/togruter-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/togruter-le.js) · [Redigering](https://eyereasoner.github.io/eyemind/playground/#example=togruter-le)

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
node bin/eyemind.js examples/togruter-le.le
node bin/eyemind.js --check-proof examples/proof/togruter-le.js examples/togruter-le.le
```
