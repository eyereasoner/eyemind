# Navngivne grafer

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/named-graphs-da.le) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/named-graphs-da.trig) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/named-graphs-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/named-graphs-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/named-graphs-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=named-graphs-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/named-graphs-en-le)

## Spørgsmålet

Hvilken graf indeholder hvilken gangscore for Milan?

## Intuitivt svar

4 står i den oprindelige rapport og 6 i rettelsen. Hver graf er en mappe med et navn på. eyemind læser scoren *og*
navnet på den mappe, den lå i. De to tal støder altså ikke sammen: det er, hvad to dokumenter siger.

## Historisk baggrund

W3C udgav TriG som anbefaling i 2014. I dette RDF-datasæt giver hver rapport navn til sin graf. [W3C TriG (2014)](https://www.w3.org/TR/2014/REC-trig-20140225/)

## Hvad vi fortæller eyemind

Den oprindelige rapport angiver 4, og rettelsen angiver 6. Skabelonen spørger efter person, score og grafnavn. Scoren 9 står i standardgrafen, som ikke har noget navn.

## Hvad eyemind konkluderer

```text
ex:milan har gangscoren 4 i grafen ex:original.
ex:milan har gangscoren 6 i grafen ex:corrected.
```

## Hvad beviset viser

Resultatet **checked** bekræfter begge scorer med de tilhørende grafnavne.

## Prøv selv

```sh
node bin/eyemind.js examples/named-graphs-da.le examples/data/named-graphs-da.trig
node bin/eyemind.js --check-proof examples/proof/named-graphs-da-le.jsonld examples/named-graphs-da.le examples/data/named-graphs-da.trig
```
