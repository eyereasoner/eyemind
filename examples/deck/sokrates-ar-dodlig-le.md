# Sokrates är dödlig

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/sokrates-ar-dodlig-le.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sokrates-ar-dodlig-le.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sokrates-ar-dodlig-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sokrates-ar-dodlig-le.js) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=sokrates-ar-dodlig-le)

## Frågan

Sokrates är en människa, och klassen människor är en underklass till de dödliga. Till vilka klasser hör Sokrates? Versionerna i Logic Script, Notation3 och SPARQL 1.2 RL ställer samma fråga med samma struktur: en allmän regel följer klasshierarkin.

## Historisk bakgrund

Aristoteles utvecklade en systematisk lära om syllogismer. Exemplet med Sokrates tillämpar en allmän regel på en person. [Aristoteles](https://plato.stanford.edu/entries/aristotle-logic/)

## Vad vi berättar för eyemind

Mallarna ger två satsformer: en sak är en instans av en klass, och en klass är en underklass till en klass. Regeln säger att en sak är en instans av en överklass om saken är en instans av en klass och klassen är en underklass till överklassen. Saken, klassen och överklassen hänvisar tillbaka till sina variabler med bestämd form.

## Vad eyemind drar för slutsats

Regeln följer hierarkin: Sokrates är en instans av Människa och därmed också av Dödlig.

```text
Sokrates är en instans av Dödlig.
Sokrates är en instans av Människa.
```

## Vad beviset visar

Beviset tillämpar regeln på de två fakta, som i versionen i Logic Script. Kontrollen bekräftar svaren mot programmet med utslaget **checked**.

## Prova själv

Kör programmet och kontrollera det sparade beviset.

```sh
node bin/eyemind.js examples/sokrates-ar-dodlig-le.le
node bin/eyemind.js --check-proof examples/proof/sokrates-ar-dodlig-le.js examples/sokrates-ar-dodlig-le.le
```
