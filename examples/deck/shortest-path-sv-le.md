# Snabbaste vägarna

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/shortest-path-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/shortest-path-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/shortest-path-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/shortest-path-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=shortest-path-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-en-le)

## Frågan

Vilka är de snabbaste vägarna från atriet till hamnen?

## Intuitivt svar

Två är lika snabba: genom biblioteket och genom trädgården, tio minuter vardera. Den direkta vägen ser kortare ut men
tar femton. Jämför alla vägar och behåll dem som ingen annan slår. Vägen tillbaka spelar ingen roll, för att gå i ring
sparar aldrig tid.

## Historisk bakgrund

Dijkstra studerade 1959 kortaste vägar i viktade grafer. Exemplet har en liten gräns som gör det möjligt att räkna upp vägarna. [Edsger W. Dijkstra (1959)](https://www.cs.utexas.edu/~EWD/ewd08xx/EWD841a.PDF)

## Vad vi berättar för eyemind

Varje rutt består av högst fyra vägar och återvänder inte till starten. Direktvägen tar femton minuter.

## Vad eyemind drar för slutsats

```text
[atriet, biblioteket, hamnen] är en snabbaste väg från atriet till hamnen på 10 minuter.
[atriet, trädgården, hamnen] är en snabbaste väg från atriet till hamnen på 10 minuter.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar två vägar på tio minuter, via biblioteket och via trädgården.

## Prova själv

```sh
node bin/eyemind.js examples/shortest-path-sv.le
node bin/eyemind.js --check-proof examples/proof/shortest-path-sv-le.jsonld examples/shortest-path-sv.le
```
