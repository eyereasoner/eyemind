# Besøkskort

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/registration-badges-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/registration-badges-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/registration-badges-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/registration-badges-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=registration-badges-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/registration-badges-en-le)

## Spørsmålet

Hvilket kort får hver registrerte besøkende? Hvem har Bobs kort?

## Historisk bakgrunn

Ved skolematisering avhenger et eksistensvitne av verdier som allerede er valgt. Her avgjør den besøkendes navn hvilket kort vedkommende får. [Historisk kilde](https://en.wikipedia.org/wiki/Skolem_normal_form)

## Hva vi forteller eyemind

Alice og Bob er registrert. Regelen gir hver av dem et kort med merket badge og deres eget navn.

## Hva eyemind konkluderer

```text
Alice har kortet [badge, Alice].
Bob har kortet [badge, Bob].
Bob har kortet [badge, Bob].
```

## Hva beviset viser

Resultatet **checked** bekrefter begge kortene og finner Bob ut fra kortet hans. Alice har ikke et blått kort.

## Prøv selv

```sh
node bin/eyemind.js examples/registration-badges-no.le
node bin/eyemind.js --check-proof examples/proof/registration-badges-no-le.js examples/registration-badges-no.le
```
