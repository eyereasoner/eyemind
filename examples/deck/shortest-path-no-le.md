# Raskeste ruter

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/shortest-path-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/shortest-path-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/shortest-path-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/shortest-path-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=shortest-path-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-en-le)

## Spørsmålet

Hvilke ruter går raskest fra atriet til havna?

## Historisk bakgrunn

Dijkstra undersøkte i 1959 korteste veier i vektede grafer. I eksemplet gjør en liten øvre grense det mulig å liste opp rutene. [Edsger W. Dijkstra (1959)](https://www.cs.utexas.edu/~EWD/ewd08xx/EWD841a.PDF)

## Hva vi forteller eyemind

Hver rute bruker høyst fire veier og vender ikke tilbake til starten. Den direkte veien tar femten minutter.

## Hva eyemind konkluderer

```text
[atriet, biblioteket, havna] er en av de raskeste rutene fra atriet til havna på 10 minutter.
[atriet, hagen, havna] er en av de raskeste rutene fra atriet til havna på 10 minutter.
```

## Hva beviset viser

Resultatet **checked** bekrefter to ruter på ti minutter, via biblioteket og via hagen.

## Prøv selv

```sh
node bin/eyemind.js examples/shortest-path-no.le
node bin/eyemind.js --check-proof examples/proof/shortest-path-no-le.js examples/shortest-path-no.le
```
