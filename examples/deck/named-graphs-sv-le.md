# Namngivna grafer

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/named-graphs-sv.le) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/named-graphs-sv.trig) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/named-graphs-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/named-graphs-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/named-graphs-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=named-graphs-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/named-graphs-en-le)

## Frågan

I vilken graf finns respektive gångpoäng för Milan?

## Intuitivt svar

4 finns i den ursprungliga rapporten och 6 i rättelsen. Varje graf är en mapp med ett namn på. eyemind läser poängen
*och* namnet på mappen den låg i. De två talen krockar alltså inte: det är vad två dokument säger.

## Historisk bakgrund

W3C publicerade TriG som rekommendation 2014. I det här RDF-datasetet ger varje rapport namn åt sin graf. [W3C TriG (2014)](https://www.w3.org/TR/2014/REC-trig-20140225/)

## Vad vi berättar för eyemind

I den ursprungliga rapporten står det 4 och i rättelsen 6. Mallen frågar efter person, poäng och grafnamn. Poängen 9 finns i standardgrafen, som saknar namn.

## Vad eyemind drar för slutsats

```text
ex:milan har gångpoängen 4 i grafen ex:original.
ex:milan har gångpoängen 6 i grafen ex:corrected.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar båda poängen med namnen på respektive graf.

## Prova själv

```sh
node bin/eyemind.js examples/named-graphs-sv.le examples/data/named-graphs-sv.trig
node bin/eyemind.js --check-proof examples/proof/named-graphs-sv-le.jsonld examples/named-graphs-sv.le examples/data/named-graphs-sv.trig
```
