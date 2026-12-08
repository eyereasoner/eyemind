# Togforbindelser

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/rail-connections-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/rail-connections-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/rail-connections-da-le.js) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/rail-connections-da-le.js) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=rail-connections-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/rail-connections-pt-le)

## Spørgsmålet

Hvilke steder kan man nå fra Nord?

## Historisk baggrund

Euler beskrev forbindelserne mellem landområderne i problemet om Königsbergs broer. Her bruges et net af direkte forbindelser til at afgøre, hvilke steder man kan nå. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## Hvad vi fortæller eyemind

Det opdigtede net forbinder Nord med Midt, Midt med Syd og Vest med Syd. En direkte forbindelse er nok, og en yderligere forbindelse kan forlænge en vej.

## Hvad eyemind konkluderer

Direkte forbindelser og en rekursiv regel viser, at man fra Nord kan nå Midt og Syd.

```text
Nord når Midt.
Nord når Syd.
```

## Hvad beviset viser

Beviset tager den direkte forbindelse til Midt og forlænger vejen med forbindelsen til Syd. Kontrollen bekræfter svarene i forhold til programmet med resultatet **checked**.

## Prøv selv

Kør programmet, og kontrollér det gemte bevis.

```sh
node bin/eyemind.js examples/rail-connections-da.le
node bin/eyemind.js --check-proof examples/proof/rail-connections-da-le.js examples/rail-connections-da.le
```
