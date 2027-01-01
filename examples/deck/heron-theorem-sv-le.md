# Herons formel

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/heron-theorem-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/heron-theorem-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/heron-theorem-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/heron-theorem-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=heron-theorem-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-en-le)

## Frågan

Vilka tripplar bildar trianglar och vilka areor har de?

## Intuitivt svar

De flesta, och 3, 4, 5 har arean 6. Ta tre pinnar. Är de två korta tillsammans längre än den långa, bildar de en
triangel. Är de precis lika långa, ligger de platt på den och det blir ingen area. Är de kortare, möts de aldrig. När
det är en triangel säger längderna ensamma hur stor den är.

## Historisk bakgrund

I Metrica I.8 beräknar Heron arean från tre sidlängder. Hans triangel med sidorna 7, 8 och 9 finns också här. [Metrica I.8](https://geometor.github.io/heron/metrica/book_01/prop_08/)

## Vad vi berättar för eyemind

Sidlängderna skrivs i tiondelar. Tecknet på en produkt av fyra heltalsfaktorer skiljer giltiga, degenererade och ogiltiga trianglar åt.

## Vad eyemind drar för slutsats

```text
rätvinklig har status giltig.
liksidig har status giltig.
likbent har status giltig.
olikbent har status giltig.
bråkdelssidor har status giltig.
kolinjär har status degenererad.
för lång har status ogiltig.
nollsida har status ogiltig.
rätvinklig har arean 6,0 kvadratenheter.
liksidig har arean 0,4330127018922193 kvadratenheter.
likbent har arean 12,0 kvadratenheter.
olikbent har arean 26,832815729997478 kvadratenheter.
kolinjär har arean 0,0 kvadratenheter.
bråkdelssidor har arean 5,84605155211618 kvadratenheter.
rätvinklig uppfyller identiteten för areans kvadrat.
liksidig uppfyller identiteten för areans kvadrat.
likbent uppfyller identiteten för areans kvadrat.
olikbent uppfyller identiteten för areans kvadrat.
kolinjär uppfyller identiteten för areans kvadrat.
bråkdelssidor uppfyller identiteten för areans kvadrat.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar sex areor, inklusive noll i det degenererade fallet, och kontrollerar produkten med en andra formel.

## Prova själv

```sh
node bin/eyemind.js examples/heron-theorem-sv.le
node bin/eyemind.js --check-proof examples/proof/heron-theorem-sv-le.jsonld examples/heron-theorem-sv.le
```
