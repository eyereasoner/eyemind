# Herons formel

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/heron-theorem-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/heron-theorem-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/heron-theorem-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/heron-theorem-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=heron-theorem-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-en-le)

## Spørgsmålet

Hvilke tripler danner trekanter, og hvad er deres areal?

## Intuitivt svar

De fleste, og 3, 4, 5 har arealet 6. Tag tre pinde. Er de to korte tilsammen længere end den lange, danner de en
trekant. Er de præcis lige så lange, ligger de fladt oven på den, og der er intet areal. Er de kortere, mødes de
aldrig. Når det er en trekant, siger længderne alene, hvor stor den er.

## Historisk baggrund

I Metrica I.8 beregner Heron arealet ud fra de tre sider. Hans trekant med siderne 7, 8 og 9 indgår også her. [Metrica I.8](https://geometor.github.io/heron/metrica/book_01/prop_08/)

## Hvad vi fortæller eyemind

Sidelængderne er i tiendedele. Fortegnet på et produkt af fire heltalsfaktorer skelner gyldige, degenererede og ugyldige trekanter.

## Hvad eyemind konkluderer

```text
retvinklet har status gyldig.
ligesidet har status gyldig.
ligebenet har status gyldig.
uligesidet har status gyldig.
brøksider har status gyldig.
kollineær har status degenereret.
for lang har status ugyldig.
nulside har status ugyldig.
retvinklet har arealet 6,0 kvadratenheder.
ligesidet har arealet 0,4330127018922193 kvadratenheder.
ligebenet har arealet 12,0 kvadratenheder.
uligesidet har arealet 26,832815729997478 kvadratenheder.
kollineær har arealet 0,0 kvadratenheder.
brøksider har arealet 5,84605155211618 kvadratenheder.
retvinklet opfylder identiteten for arealets kvadrat.
ligesidet opfylder identiteten for arealets kvadrat.
ligebenet opfylder identiteten for arealets kvadrat.
uligesidet opfylder identiteten for arealets kvadrat.
kollineær opfylder identiteten for arealets kvadrat.
brøksider opfylder identiteten for arealets kvadrat.
```

## Hvad beviset viser

Resultatet **checked** bekræfter seks arealer, inklusive nul for den degenererede trekant, og kontrollerer produktet med en anden formel.

## Prøv selv

```sh
node bin/eyemind.js examples/heron-theorem-da.le
node bin/eyemind.js --check-proof examples/proof/heron-theorem-da-le.jsonld examples/heron-theorem-da.le
```
