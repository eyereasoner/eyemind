# Kvælstofdioxid pr. time på logisk dansk

*Hvilke timer lå over timegrænseværdien, og hvorfor mangler en måling?*

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/nitrogen-dioxide-da.le) · [Turtle-data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/nitrogen-dioxide-da.ttl) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/nitrogen-dioxide-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/nitrogen-dioxide-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/nitrogen-dioxide-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=nitrogen-dioxide-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-nl-le)

## Spørgsmålet

Tre fiktive målestationer måler kvælstofdioxid hver time fra klokken 7 til
11. Hver station gemmer sine timeværdier som én RDF-literal: et SPARQL
CDT-map fra time til værdi, med `null` for en time uden måling. Hvilke timer
ligger over timegrænseværdien på 200 µg/m³, hvor ofte sker det pr. station,
hvad er den højeste timeværdi, og falder en manglende måling sammen med
vedligeholdelse?

## Intuitivt svar

Stationsplein og Havenkade ligger over grænsen to gange hver, og Parkweg aldrig. Den højeste værdi er 231, ved
Stationsplein. Gå timerne igennem, og sammenlign hver værdi med 200. En tom plads er ikke et nul. Den betyder, at vi
ikke ved det. Ved hvert hul spørger man altså hvorfor: ved Stationsplein var der vedligeholdelse, og for Parkweg ved
ingen det.

## Historisk baggrund

Direktiv 2008/50/EF fastsætter for kvælstofdioxid en timegrænseværdi på
200 µg/m³, som ikke må overskrides mere end 18 gange pr. kalenderår.
Eksemplet tæller kun overskridelserne i løbet af én formiddag.
[Direktiv 2008/50/EF](https://eur-lex.europa.eu/eli/dir/2008/50/oj)

Olaf Hartig og Gregory Todd Williams foreslog SPARQL CDTs: lister og maps
som RDF-literaler med datatyperne `cdt:List` og `cdt:Map`, med
funktioner, aggregeringen FOLD og operatoren UNFOLD i SPARQL. En måleserie
forbliver dermed én værdi i grafen.
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest)

## Hvad vi fortæller eyemind

Turtle-dataene giver hver station et map og en liste:

```turtle
ex:stationsplein ex:uurwaarden "{7: 148, 8: 205, 9: 231, 10: null, 11: 187}"^^cdt:Map ;
    ex:onderhoudsuren "[10]"^^cdt:List .
```

Logisk dansk læser en `cdt:List` som en liste og et `cdt:Map` som en liste
af `[nøgle, værdi]`-par. `null` bliver navnet `null`. Reglerne bruger
derfor almindelige listebetingelser:

```text
en station S måler klokken et tidspunkt T en koncentration på en værdi W µg per m3
    hvis S har timeværdierne en tabel M
    og [T, W] er i M
    og W er forskellig fra null.
```

En time med `[T, null]` i tabellen mangler en måling. Den er blandt
vedligeholdelsestimerne, eller årsagen er ukendt.

## Hvad eyemind konkluderer

```text
% forespørgsel overskridelser
ex:stationsplein overskrider klokken 8 timegrænseværdien med 5 µg per m3.
ex:stationsplein overskrider klokken 9 timegrænseværdien med 31 µg per m3.
ex:havenkade overskrider klokken 9 timegrænseværdien med 14 µg per m3.
ex:havenkade overskrider klokken 10 timegrænseværdien med 2 µg per m3.

% forespørgsel antal
ex:stationsplein overskrider timegrænseværdien 2 gange.
ex:parkweg overskrider timegrænseværdien 0 gange.
ex:havenkade overskrider timegrænseværdien 2 gange.

% forespørgsel højeste
ex:stationsplein måler højst 231 µg per m3.
ex:parkweg måler højst 81 µg per m3.
ex:havenkade måler højst 214 µg per m3.

% forespørgsel manglende
ex:stationsplein mangler måling klokken 10 med årsagen vedligeholdelse.
ex:parkweg mangler måling klokken 9 med årsagen ukendt.
```

```js
struct('le:answer', 'antal', iri('https://example.org/lucht/stationsplein'), 2)
struct('le:answer', 'manglende', iri('https://example.org/lucht/parkweg'), 9, 'ukendt')
```

## Hvad beviset viser

Rapporten giver `verdict('checked')`. Hvert svar hviler på mappet, sådan som
eyemind læser det fra Turtle-dataene. Antallet og maksimum samler alle timer
fra fuldstændige tabeller.

## Prøv selv

```sh
node bin/eyemind.js examples/nitrogen-dioxide-da.le examples/data/nitrogen-dioxide-da.ttl
node bin/eyemind.js --check-proof examples/proof/nitrogen-dioxide-da-le.jsonld examples/nitrogen-dioxide-da.le examples/data/nitrogen-dioxide-da.ttl
node bin/eyemind.js --explain examples/nitrogen-dioxide-da.le examples/data/nitrogen-dioxide-da.ttl
```

Tilføj `9` til vedligeholdelsestimerne for `ex:parkweg`. Den manglende
måling klokken 9 er så forklaret af vedligeholdelse.
