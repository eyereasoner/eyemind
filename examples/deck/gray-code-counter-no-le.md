# Graykodeteller

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/gray-code-counter-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/gray-code-counter-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/gray-code-counter-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/gray-code-counter-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=gray-code-counter-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-en-le)

## Spørsmålet

Hvilke tilstander besøker en trebits Graykodeteller? Hva skjer ved klokkesignalet null?

## Historisk bakgrunn

Frank Gray beskrev en reflektert binærkode der hvert trinn til neste tilstand endrer én bit. Kretsen i eksemplet følger William F. Clocksins konstruksjon. [Frank Gray, US 2632058](https://patents.google.com/patent/US2632058A/en)

## Hva vi forteller eyemind

Signalet 1 oppdaterer de tre bitene etter portenes ligninger. Signalet 0 holder på tilstanden. Regelen leser signalene i rekkefølgen i listen.

## Hva eyemind konkluderer

```text
hel syklus gir følgen [[0, 0, 1], [0, 1, 1], [0, 1, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1], [1, 0, 0], [0, 0, 0], [0, 0, 1]].
vekslende klokke gir følgen [[0, 0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 1], [0, 1, 0]].
hel syklus endrer én bit per trinn.
```

## Hva beviset viser

Resultatet **checked** bekrefter åtte tilstander i syklusen og én endret bit per trinn. Med vekslende klokke gjentar hver null den gjeldende tilstanden.

## Prøv selv

```sh
node bin/eyemind.js examples/gray-code-counter-no.le
node bin/eyemind.js --check-proof examples/proof/gray-code-counter-no-le.js examples/gray-code-counter-no.le
```
