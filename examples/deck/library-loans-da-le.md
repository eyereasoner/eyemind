# Bibliotekslån i RDF

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/library-loans-da.le) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/library-loans-da.ttl) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/library-loans-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/library-loans-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/library-loans-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=library-loans-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-en-le)

## Spørgsmålet

Hvilket bibliotekslån er forsinket 28. november 2026, og hvem får en påmindelse?

## Intuitivt svar

Lån 1 er forsinket, og Ann får påmindelsen. Et lån er forsinket, når datoen er passeret, og bogen ikke er kommet
tilbage. Den anden bog er tilbage. Den tredje har stadig tid. Kun for Anns lån gælder begge dele.

## Historisk baggrund

Robert Kowalski udviklede Logical English til at skrive læsbare regler. Her bruger reglerne udlånsdata i RDF. [Robert Kowalski](https://en.wikipedia.org/wiki/Robert_Kowalski)

## Hvad vi fortæller eyemind

RDF-data angiver låneren, fristen og en eventuel afleveringsdato. Lånet er forsinket efter fristen, så længe ingen aflevering er registreret.

## Hvad eyemind konkluderer

```text
lib:loan1 er forsinket den 2026-11-28.
Ann får en påmindelse den 2026-11-28.
```

## Hvad beviset viser

Resultatet **checked** bekræfter, at kun lib:loan1 er forsinket, og at Ann får en påmindelse.

## Prøv selv

```sh
node bin/eyemind.js examples/library-loans-da.le examples/data/library-loans-da.ttl
node bin/eyemind.js --check-proof examples/proof/library-loans-da-le.jsonld examples/library-loans-da.le examples/data/library-loans-da.ttl
```
