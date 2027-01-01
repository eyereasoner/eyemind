# Balkböjning

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beam-bending-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beam-bending-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beam-bending-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beam-bending-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=beam-bending-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-en-le)

## Frågan

Vilken av de fyra balkarna överskrider gränsen för böjspänning?

## Intuitivt svar

Den överlastade, med 22500 kPa. Lägg en linjal över ett glapp och tryck. Platt böjer den sig lätt, på högkant nästan
inte alls. Höjden räknas dubbelt. Dubbel last ger dubbel spänning, och därför går den överlastade balken över gränsen.
Den högre, med 5000, ligger långt under.

## Historisk bakgrund

Euler och Bernoullis balkteori knyter böjningen till lasten och balkens geometri. Här bär en fritt upplagd balk en punktlast i mitten. [Euler–Bernoulli](https://en.wikipedia.org/wiki/Euler%E2%80%93Bernoulli_beam_theory)

## Vad vi berättar för eyemind

Det största momentet är P×L/4 och böjmotståndet för det rektangulära tvärsnittet är W×H²/6. Regeln beräknar spänningen i kPa och jämför bråket med gränsvärdet.

## Vad eyemind drar för slutsats

```text
lätt hylla har böjspänningen 8333,333333333334 kPa.
golvbalk har böjspänningen 11250 kPa.
överlastad balk har böjspänningen 22500 kPa.
högre balk har böjspänningen 5000 kPa.
lätt hylla får omdömet inom gränsen.
golvbalk får omdömet inom gränsen.
högre balk får omdömet inom gränsen.
överlastad balk får omdömet över gränsen.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar att bara lasten 10 000 N ger en spänning över 12 000 kPa. Jämförelsen använder exakt korsmultiplikation.

## Prova själv

```sh
node bin/eyemind.js examples/beam-bending-sv.le
node bin/eyemind.js --check-proof examples/proof/beam-bending-sv-le.jsonld examples/beam-bending-sv.le
```
