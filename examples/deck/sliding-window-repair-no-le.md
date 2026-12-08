# Konfliktløsing i et glidende vindu

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/sliding-window-repair-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sliding-window-repair-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sliding-window-repair-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sliding-window-repair-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=sliding-window-repair-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-en-le)

## Spørsmålet

Hvilke meldinger kommer inn i og faller ut av vinduet? Når blir dørens tilstand avklart?

## Historisk bakgrunn

Ved strømbehandling brukes vinduer til å lagre nyere data. Her måles vinduets størrelse i antall meldinger. [Historisk kilde](https://en.wikipedia.org/wiki/Data_stream_management_system)

## Hva vi forteller eyemind

Et vindu beholder tre meldinger. Alle tilstander med høyeste prioritet er kandidater. Lik prioritet gir en uavklart vurdering.

## Hva eyemind konkluderer

```text
vindu 5 merker melding 5 som lagt til.
vindu 6 merker melding 6 som lagt til.
vindu 5 merker melding 2 som utløpt.
vindu 6 merker melding 3 som utløpt.
vindu 4 har motstridende avlesninger.
vindu 5 har motstridende avlesninger.
vindu 5 får vurderingen lukket.
vindu 6 får vurderingen lukket.
vindu 4 får vurderingen uavklart.
```

## Hva beviset viser

Resultatet **checked** bekrefter lik prioritet i vindu 4, lukket dør fra vindu 5 og at den åpne avlesningen utløper i vindu 6.

## Prøv selv

```sh
node bin/eyemind.js examples/sliding-window-repair-no.le
node bin/eyemind.js --check-proof examples/proof/sliding-window-repair-no-le.js examples/sliding-window-repair-no.le
```
