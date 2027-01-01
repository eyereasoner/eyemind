# Besøgskort

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/registration-badges-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/registration-badges-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/registration-badges-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/registration-badges-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=registration-badges-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/registration-badges-en-le)

## Spørgsmålet

Hvilket kort får hver registreret besøgende? Hvem har Bobs kort?

## Intuitivt svar

Alice får Alices kort, og Bob får Bobs. Kortet laves af navnet, som navneskiltet på en konference. Man kan altså læse
på det, hvis det er, og to besøgende får aldrig det samme. Bobs kort har derfor Bob og ingen anden.

## Historisk baggrund

Den norske logiker Thoralf Skolem offentliggjorde i 1920 et indflydelsesrigt
bevis om førsteordenslogik. Hans navn lever videre i skolemisering: I stedet
for "der findes et adgangskort" skriver man et navn, der er dannet af den
værdi, kortet afhænger af. Her er det den besøgendes navn. Hver besøgende
får på den måde sit eget kort.
[Thoralf Skolem](https://mathshistory.st-andrews.ac.uk/Biographies/Skolem/) · [Skolem normal form](https://en.wikipedia.org/wiki/Skolem_normal_form)

## Hvad vi fortæller eyemind

Alice og Bob er registreret. Reglen giver hver af dem et kort med mærket badge og deres eget navn.

## Hvad eyemind konkluderer

```text
Alice har kortet [badge, Alice].
Bob har kortet [badge, Bob].
Bob har kortet [badge, Bob].
```

## Hvad beviset viser

Resultatet **checked** bekræfter begge kort og finder Bob ud fra hans kort. Alice har ikke et blåt kort.

## Prøv selv

```sh
node bin/eyemind.js examples/registration-badges-da.le
node bin/eyemind.js --check-proof examples/proof/registration-badges-da-le.jsonld examples/registration-badges-da.le
```
