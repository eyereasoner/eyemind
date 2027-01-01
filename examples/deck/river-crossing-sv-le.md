# Vargen, geten och kålen

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/river-crossing-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/river-crossing-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/river-crossing-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/river-crossing-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=river-crossing-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-en-le)

## Frågan

Hur kan bonden föra vargen, geten och kålen till vänstra stranden på sju överfarter?

## Intuitivt svar

Det finns två sätt. Problemet är geten, som inte kan vara ensam med vare sig vargen eller kålen. Därför åker den
först. Knepet är att ta den *tillbaka* en gång, när nästa kommer fram. Om det är vargen eller kålen spelar ingen roll,
och därför finns det två planer.

## Historisk bakgrund

Det artonde problemet i den medeltida samlingen Propositiones ad acuendos iuvenes innehåller gåtan om vargen, geten och kålen. [Propositiones, 18](https://la.wikisource.org/wiki/Propositiones_ad_juvenes_acuendos)

## Vad vi berättar för eyemind

Ett tillstånd anger varje resenärs strand. Båten tar högst en last utöver bonden. Utan bonden måste geten hållas åtskild från vargen och kålen.

## Vad eyemind drar för slutsats

```text
[get, inget, varg, get, kål, inget, get] tar alla från [höger, höger, höger, höger] till vänstra stranden på högst 7 överfarter.
[get, inget, kål, get, varg, inget, get] tar alla från [höger, höger, höger, höger] till vänstra stranden på högst 7 överfarter.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar två planer med sju överfarter. Geten följer med först och sist i båda.

## Prova själv

```sh
node bin/eyemind.js examples/river-crossing-sv.le
node bin/eyemind.js --check-proof examples/proof/river-crossing-sv-le.jsonld examples/river-crossing-sv.le
```
