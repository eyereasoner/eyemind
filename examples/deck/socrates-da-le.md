# Sokrates er dødelig

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/socrates-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/socrates-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/socrates-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/socrates-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=socrates-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/socrates-en-le)

## Spørgsmålet

Sokrates er et menneske, og klassen af mennesker er en underklasse af de dødelige. Hvilke klasser tilhører Sokrates? Versionerne i Logic Script, Notation3 og SPARQL RL stiller det samme spørgsmål med den samme struktur: en generel regel følger klassehierarkiet.

## Intuitivt svar

Til menneskene, som der står, og også til de dødelige. Tænk på en æske i en større æske: det, der ligger i den lille,
ligger også i den store. Sokrates ligger i menneskenes æske, og den ligger i de dødeliges æske. En enkelt sætning
siger det om hvad som helst og om hvilke som helst to æsker.

## Historisk baggrund

Aristoteles udviklede en systematisk lære om syllogismer. Eksemplet med Sokrates anvender en generel regel på en person. [Aristoteles](https://plato.stanford.edu/entries/aristotle-logic/)

## Hvad vi fortæller eyemind

Skabelonerne giver to sætningsformer: en ting er en instans af en klasse, og en klasse er en underklasse af en klasse. Reglen siger, at en ting er en instans af en overklasse, hvis tingen er en instans af en klasse, og klassen er en underklasse af overklassen. Tingen, klassen og overklassen henviser tilbage til deres variable med bestemt form.

## Hvad eyemind konkluderer

Reglen følger hierarkiet: Sokrates er en instans af Menneske og dermed også af Dødelig.

```text
Sokrates er en instans af Dødelig.
Sokrates er en instans af Menneske.
```

## Hvad beviset viser

Beviset anvender reglen på de to fakta, som i versionen i Logic Script. Kontrollen bekræfter svarene i forhold til programmet med resultatet **checked**.

## Prøv selv

Kør programmet, og kontrollér det gemte bevis.

```sh
node bin/eyemind.js examples/socrates-da.le
node bin/eyemind.js --check-proof examples/proof/socrates-da-le.jsonld examples/socrates-da.le
```
