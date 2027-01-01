# Graykodetæller

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/gray-code-counter-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/gray-code-counter-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/gray-code-counter-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/gray-code-counter-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=gray-code-counter-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-en-le)

## Spørgsmålet

Hvilke tilstande besøger en trebit Graykodetæller? Hvad sker der ved kloksignalet nul?

## Intuitivt svar

Den går gennem 001, 011, 010, 110, 111, 101, 100 og 000, og når uret er nul, bliver den, hvor den er. Tænk på tre
lyskontakter, hvor man kun må ændre en ad gangen. Så er der aldrig to, der er halvvejs, og ingen aflæser et forkert
tal. Når uret er nul, rører ingen kontakterne.

## Historisk baggrund

Frank Gray beskrev en reflekteret binærkode, hvor hvert trin til næste tilstand ændrer én bit. Eksemplets kredsløb følger William F. Clocksins konstruktion. [Frank Gray, US 2632058](https://patents.google.com/patent/US2632058A/en)

## Hvad vi fortæller eyemind

Signalet 1 opdaterer de tre bit efter portenes ligninger. Signalet 0 fastholder tilstanden. Reglen gennemgår signalerne i listens rækkefølge.

## Hvad eyemind konkluderer

```text
hel cyklus giver følgen [[0, 0, 1], [0, 1, 1], [0, 1, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1], [1, 0, 0], [0, 0, 0], [0, 0, 1]].
skiftende ur giver følgen [[0, 0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 1], [0, 1, 0]].
hel cyklus ændrer én bit per trin.
```

## Hvad beviset viser

Resultatet **checked** bekræfter otte tilstande i cyklussen og én ændret bit per trin. Med skiftende kloksignal gentager hvert nul den aktuelle tilstand.

## Prøv selv

```sh
node bin/eyemind.js examples/gray-code-counter-da.le
node bin/eyemind.js --check-proof examples/proof/gray-code-counter-da-le.jsonld examples/gray-code-counter-da.le
```
