# Sokrates er dødelig

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/sokrates-er-dodelig-le.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sokrates-er-dodelig-le.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sokrates-er-dodelig-le.js) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sokrates-er-dodelig-le.js) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=sokrates-er-dodelig-le)

## Spørgsmålet

Sokrates er et menneske, og klassen af mennesker er en underklasse af de dødelige. Hvilke klasser tilhører Sokrates? Versionerne i Logic Script, Notation3 og SPARQL 1.2 RL stiller det samme spørgsmål med den samme struktur: en generel regel følger klassehierarkiet.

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
node bin/eyemind.js examples/sokrates-er-dodelig-le.le
node bin/eyemind.js --check-proof examples/proof/sokrates-er-dodelig-le.js examples/sokrates-er-dodelig-le.le
```
