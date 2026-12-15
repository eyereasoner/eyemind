# Besöksbrickor

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/registration-badges-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/registration-badges-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/registration-badges-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/registration-badges-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=registration-badges-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/registration-badges-en-le)

## Frågan

Vilken bricka får varje registrerad besökare? Vem har Bobs bricka?

## Historisk bakgrund

Vid skolemisering beror ett existensvittne på redan valda värden. Här bestämmer besökarens namn vilken bricka som tilldelas. [Historisk källa](https://en.wikipedia.org/wiki/Skolem_normal_form)

## Vad vi berättar för eyemind

Alice och Bob är registrerade. Regeln tilldelar var och en en bricka med etiketten badge och det egna namnet.

## Vad eyemind drar för slutsats

```text
Alice har brickan [badge, Alice].
Bob har brickan [badge, Bob].
Bob har brickan [badge, Bob].
```

## Vad beviset visar

Utlåtandet **checked** bekräftar båda brickorna och hittar Bob med hjälp av hans bricka. Alice har ingen blå bricka.

## Prova själv

```sh
node bin/eyemind.js examples/registration-badges-sv.le
node bin/eyemind.js --check-proof examples/proof/registration-badges-sv-le.jsonld examples/registration-badges-sv.le
```
