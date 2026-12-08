# Biblioteklån i RDF

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/library-loans-no.le) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/library-loans-no.ttl) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/library-loans-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/library-loans-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/library-loans-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=library-loans-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-en-le)

## Spørsmålet

Hvilket biblioteklån er forsinket 28. november 2026, og hvem får en påminnelse?

## Historisk bakgrunn

Robert Kowalski utviklet Logical English for å skrive lesbare regler. Her bruker reglene utlånsdata i RDF. [Robert Kowalski](https://en.wikipedia.org/wiki/Robert_Kowalski)

## Hva vi forteller eyemind

RDF-data angir låneren, fristen og en eventuell innleveringsdato. Lånet er forsinket etter fristen så lenge ingen innlevering er registrert.

## Hva eyemind konkluderer

```text
lib:loan1 er forsinket den 2026-11-28.
Ann får en påminnelse den 2026-11-28.
```

## Hva beviset viser

Resultatet **checked** bekrefter at bare lib:loan1 er forsinket, og at Ann får en påminnelse.

## Prøv selv

```sh
node bin/eyemind.js examples/library-loans-no.le examples/data/library-loans-no.ttl
node bin/eyemind.js --check-proof examples/proof/library-loans-no-le.js examples/library-loans-no.le examples/data/library-loans-no.ttl
```
