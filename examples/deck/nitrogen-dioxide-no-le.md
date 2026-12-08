# Nitrogendioksid per time på logisk norsk

*Hvilke timer lå over timegrenseverdien, og hvorfor mangler en måling?*

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/nitrogen-dioxide-no.le) · [Turtle-data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/nitrogen-dioxide-no.ttl) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/nitrogen-dioxide-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/nitrogen-dioxide-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/nitrogen-dioxide-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=nitrogen-dioxide-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-nl-le)

## Spørsmålet

Tre fiktive målestasjoner måler nitrogendioksid hver time fra klokka 7 til
11. Hver stasjon lagrer timeverdiene sine som én RDF-literal: et SPARQL
CDT-map fra time til verdi, med `null` for en time uten måling. Hvilke
timer ligger over timegrenseverdien på 200 µg/m³, hvor ofte skjer det per
stasjon, hva er den høyeste timeverdien, og faller en manglende måling
sammen med vedlikehold?

## Historisk bakgrunn

Direktiv 2008/50/EF fastsetter for nitrogendioksid en timegrenseverdi på
200 µg/m³, som ikke kan overskrides mer enn 18 ganger per kalenderår.
Eksemplet teller bare overskridelsene i løpet av én formiddag.
[Direktiv 2008/50/EF](https://eur-lex.europa.eu/eli/dir/2008/50/oj)

Olaf Hartig og Gregory Todd Williams foreslo SPARQL CDTs: lister og maps som
RDF-literaler med datatypene `cdt:List` og `cdt:Map`, med funksjoner,
aggregeringen FOLD og operatoren UNFOLD i SPARQL. En måleserie forblir
dermed én verdi i grafen.
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest.html)

## Hva vi forteller eyemind

Turtle-dataene gir hver stasjon et map og en liste:

```turtle
ex:stationsplein ex:uurwaarden "{7: 148, 8: 205, 9: 231, 10: null, 11: 187}"^^cdt:Map ;
    ex:onderhoudsuren "[10]"^^cdt:List .
```

Logisk norsk leser en `cdt:List` som en liste og et `cdt:Map` som en liste
av `[nøkkel, verdi]`-par. `null` blir navnet `null`. Reglene bruker
derfor vanlige listebetingelser:

```text
en stasjon S måler klokka et tidspunkt T en konsentrasjon på en verdi W µg per m3
    hvis S har timeverdiene en tabell M
    og [T, W] er i M
    og W er forskjellig fra null.
```

En time med `[T, null]` i tabellen mangler en måling. Den er blant
vedlikeholdstimene, eller årsaken er ukjent.

## Hva eyemind konkluderer

```text
% spørring overskridelser
ex:stationsplein overskrider klokka 8 timegrenseverdien med 5 µg per m3.
ex:stationsplein overskrider klokka 9 timegrenseverdien med 31 µg per m3.
ex:havenkade overskrider klokka 9 timegrenseverdien med 14 µg per m3.
ex:havenkade overskrider klokka 10 timegrenseverdien med 2 µg per m3.

% spørring antall
ex:stationsplein overskrider timegrenseverdien 2 ganger.
ex:parkweg overskrider timegrenseverdien 0 ganger.
ex:havenkade overskrider timegrenseverdien 2 ganger.

% spørring høyeste
ex:stationsplein måler høyst 231 µg per m3.
ex:parkweg måler høyst 81 µg per m3.
ex:havenkade måler høyst 214 µg per m3.

% spørring manglende
ex:stationsplein mangler måling klokka 10 med årsaken vedlikehold.
ex:parkweg mangler måling klokka 9 med årsaken ukjent.
```

```js
struct('le:answer', 'antall', iri('https://example.org/lucht/stationsplein'), 2)
struct('le:answer', 'manglende', iri('https://example.org/lucht/parkweg'), 9, 'ukjent')
```

## Hva beviset viser

Rapporten gir `verdict('checked')`. Hvert svar hviler på mapet slik eyemind
leser det fra Turtle-dataene. Antallet og maksimum samler alle timer fra
fullstendige tabeller.

## Prøv selv

```sh
node bin/eyemind.js examples/nitrogen-dioxide-no.le examples/data/nitrogen-dioxide-no.ttl
node bin/eyemind.js --check-proof examples/proof/nitrogen-dioxide-no-le.js examples/nitrogen-dioxide-no.le examples/data/nitrogen-dioxide-no.ttl
node bin/eyemind.js --explain examples/nitrogen-dioxide-no.le examples/data/nitrogen-dioxide-no.ttl
```

Legg til `9` i vedlikeholdstimene for `ex:parkweg`. Den manglende målingen
klokka 9 er da forklart av vedlikehold.
