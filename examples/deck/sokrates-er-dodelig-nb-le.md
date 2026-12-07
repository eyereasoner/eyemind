# Sokrates er dødelig (bokmål)

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/sokrates-er-dodelig-nb-le.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sokrates-er-dodelig-nb-le.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sokrates-er-dodelig-nb-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sokrates-er-dodelig-nb-le.js) · [Redigering](https://eyereasoner.github.io/eyemind/playground/#example=sokrates-er-dodelig-nb-le)

## Spørsmålet

Sokrates er et menneske, og klassen av mennesker er en underklasse av de dødelige. Hvilke klasser tilhører Sokrates? Versjonene i Logic Script, Notation3 og SPARQL 1.2 RL stiller det samme spørsmålet med den samme strukturen: én generell regel følger klassehierarkiet.

## Historisk bakgrunn

Aristoteles utviklet en systematisk lære om syllogismer. Eksempelet med Sokrates bruker en generell regel på én person. [Aristoteles](https://plato.stanford.edu/entries/aristotle-logic/)

## Hva vi forteller eyemind

Malene gir to setningsformer: en ting er en instans av en klasse, og en klasse er en underklasse av en klasse. Regelen sier at en ting er en instans av en overklasse hvis tingen er en instans av en klasse og klassen er en underklasse av overklassen. Tingen, klassen og overklassen viser tilbake til variablene sine med bestemt form.

## Hva eyemind konkluderer

Regelen følger hierarkiet: Sokrates er en instans av Menneske og dermed også av Dødelig.

```text
Sokrates er en instans av Dødelig.
Sokrates er en instans av Menneske.
```

## Hva beviset viser

Beviset bruker regelen på de to faktaene, som i versjonen i Logic Script. Kontrollen bekrefter svarene mot programmet med resultatet **checked**.

## Prøv selv

Kjør programmet, og kontroller det lagrede beviset.

```sh
node bin/eyemind.js examples/sokrates-er-dodelig-nb-le.le
node bin/eyemind.js --check-proof examples/proof/sokrates-er-dodelig-nb-le.js examples/sokrates-er-dodelig-nb-le.le
```
