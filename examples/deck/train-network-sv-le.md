# Ett järnvägsnät med cykler

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=train-network-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/train-network-nl-le)

## Frågan

Vilka städer går att nå från Amsterdam med tåg? Går det att återvända till Amsterdam?

## Intuitivt svar

Bryssel, Paris och Lyon, och ja, det går också att komma tillbaka till Amsterdam. Följ tågen och bocka av varje stad
du kommer till. När inget tåg leder till en ny stad är du klar. London har ingen bock, så dit kommer man inte.

## Historisk bakgrund

Den första järnvägen i Nederländerna öppnade 1839 på den korta sträckan
mellan Amsterdam och Haarlem. År 1847 nådde den Haag och Rotterdam. Sedan
dess kan en resenär fråga vilka städer en kedja av tåg når. I matematiken är
det det transitiva höljet av de direkta förbindelserna, och reglerna
beräknar det här.
[Rail transport in the Netherlands](https://en.wikipedia.org/wiki/Rail_transport_in_the_Netherlands) · [Transitive closure](https://en.wikipedia.org/wiki/Transitive_closure)

## Vad vi berättar för eyemind

Tågen går i båda riktningarna mellan Amsterdam och Bryssel och mellan Bryssel och Paris. Det går också ett tåg från Paris till Lyon och ett från London till Paris.

## Vad eyemind drar för slutsats

```text
Amsterdam når Bryssel.
Amsterdam når Amsterdam.
Amsterdam når Paris.
Amsterdam når Lyon.
London går inte att nå från Amsterdam.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar alla härledda förbindelser, inklusive återresan till Amsterdam. Bara London går inte att nå.

## Prova själv

```sh
node bin/eyemind.js examples/train-network-sv.le
node bin/eyemind.js --check-proof examples/proof/train-network-sv-le.jsonld examples/train-network-sv.le
```
