# Herons formel

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/heron-theorem-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/heron-theorem-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/heron-theorem-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/heron-theorem-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=heron-theorem-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-en-le)

## Spørsmålet

Hvilke tripler danner trekanter, og hva er arealet deres?

## Historisk bakgrunn

I Metrica I.8 beregner Heron arealet ut fra de tre sidene. Trekanten hans med sidene 7, 8 og 9 er også med her. [Metrica I.8](https://geometor.github.io/heron/metrica/book_01/prop_08-el.html)

## Hva vi forteller eyemind

Sidelengdene er i tideler. Fortegnet til et produkt av fire heltallsfaktorer skiller gyldige, degenererte og ugyldige trekanter.

## Hva eyemind konkluderer

```text
rettvinklet har status gyldig.
likesidet har status gyldig.
likebeint har status gyldig.
ulikbeint har status gyldig.
brøksider har status gyldig.
kollineær har status degenerert.
for lang har status ugyldig.
nullside har status ugyldig.
rettvinklet har arealet 6,0 kvadratenheter.
likesidet har arealet 0,4330127018922193 kvadratenheter.
likebeint har arealet 12,0 kvadratenheter.
ulikbeint har arealet 26,832815729997478 kvadratenheter.
kollineær har arealet 0,0 kvadratenheter.
brøksider har arealet 5,84605155211618 kvadratenheter.
rettvinklet oppfyller identiteten for arealets kvadrat.
likesidet oppfyller identiteten for arealets kvadrat.
likebeint oppfyller identiteten for arealets kvadrat.
ulikbeint oppfyller identiteten for arealets kvadrat.
kollineær oppfyller identiteten for arealets kvadrat.
brøksider oppfyller identiteten for arealets kvadrat.
```

## Hva beviset viser

Resultatet **checked** bekrefter seks arealer, inkludert null for den degenererte trekanten, og kontrollerer produktet med en annen formel.

## Prøv selv

```sh
node bin/eyemind.js examples/heron-theorem-no.le
node bin/eyemind.js --check-proof examples/proof/heron-theorem-no-le.js examples/heron-theorem-no.le
```
