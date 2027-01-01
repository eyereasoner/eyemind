# Eulerkrets

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/eulerian-circuit-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/eulerian-circuit-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/eulerian-circuit-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/eulerian-circuit-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=eulerian-circuit-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-en-le)

## Frågan

Vilka grafer har en sluten vandring som använder varje kant en gång?

## Intuitivt svar

Bara den första. Varje gång man går genom en punkt behövs en kant för att komma in och en för att gå ut. Varje punkt
behöver alltså ett jämnt antal kanter. Kedjan har lösa ändar, och där kör man fast. De två trianglarna är bra var för
sig, men ingen väg leder från den ena till den andra.

## Historisk bakgrund

Euler undersökte vandringar över Königsbergs broar. En nods grad räknar de kanter som ansluter till noden. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## Vad vi berättar för eyemind

Vi hittar nåbara noder från starten och räknar deras grannar. En Eulerkrets kräver sammanhang och jämna grader.

## Vad eyemind drar för slutsats

```text
v1 har grad 4.
v2 har grad 4.
v3 har grad 4.
v4 har grad 4.
v5 har grad 2.
v6 har grad 4.
grafen får omdömet krets finns.
v1 har grad 1.
v2 har grad 2.
v3 har grad 1.
grafen får omdömet udda grad.
v1 har grad 2.
v2 har grad 2.
v3 har grad 2.
v4 har grad 2.
v5 har grad 2.
v6 har grad 2.
grafen får omdömet osammanhängande.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar kretsen i grafen med sex noder. Den öppna kedjan har udda grader och trianglarna är åtskilda.

## Prova själv

```sh
node bin/eyemind.js examples/eulerian-circuit-sv.le
node bin/eyemind.js --check-proof examples/proof/eulerian-circuit-sv-le.jsonld examples/eulerian-circuit-sv.le
```
