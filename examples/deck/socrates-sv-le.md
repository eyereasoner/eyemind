# Sokrates är dödlig

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/socrates-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/socrates-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/socrates-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/socrates-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=socrates-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/socrates-en-le)

## Frågan

Sokrates är en människa, och klassen människor är en underklass till de dödliga. Till vilka klasser hör Sokrates? Versionerna i Logic Script, Notation3 och SPARQL RL ställer samma fråga med samma struktur: en allmän regel följer klasshierarkin.

## Intuitivt svar

Till människorna, som det står, och även till de dödliga. Tänk på en låda i en större låda: det som ligger i den lilla
ligger också i den stora. Sokrates ligger i människornas låda, och den ligger i de dödligas låda. En enda mening säger
det om vad som helst och om vilka två lådor som helst.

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
node bin/eyemind.js examples/socrates-sv.le
node bin/eyemind.js --check-proof examples/proof/socrates-sv-le.jsonld examples/socrates-sv.le
```
