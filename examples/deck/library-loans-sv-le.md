# Bibliotekslån i RDF

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/library-loans-sv.le) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/library-loans-sv.ttl) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/library-loans-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/library-loans-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/library-loans-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=library-loans-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-en-le)

## Frågan

Vilket bibliotekslån är försenat den 28 november 2026 och vem får en påminnelse?

## Intuitivt svar

Lån 1 är försenat, och Ann får påminnelsen. Ett lån är försenat när datumet har passerat och boken inte är tillbaka.
Den andra boken är tillbaka. Den tredje har tid kvar. Bara för Anns lån gäller båda.

## Historisk bakgrund

Robert Kowalski utvecklade Logical English för att skriva läsbara regler. Här använder reglerna låneuppgifter i RDF. [Robert Kowalski](https://en.wikipedia.org/wiki/Robert_Kowalski)

## Vad vi berättar för eyemind

RDF-data anger låntagaren, förfallodatumet och eventuell återlämningsdag. Lånet är försenat efter förfallodatumet så länge ingen återlämning har registrerats.

## Vad eyemind drar för slutsats

```text
lib:loan1 är försenat den 2026-11-28.
Ann får en påminnelse den 2026-11-28.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar att endast lib:loan1 är försenat och att Ann får en påminnelse.

## Prova själv

```sh
node bin/eyemind.js examples/library-loans-sv.le examples/data/library-loans-sv.ttl
node bin/eyemind.js --check-proof examples/proof/library-loans-sv-le.jsonld examples/library-loans-sv.le examples/data/library-loans-sv.ttl
```
