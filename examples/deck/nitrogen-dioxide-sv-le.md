# Kvävedioxid per timme på logisk svenska

*Vilka timmar låg över timgränsvärdet, och varför saknas en mätning?*

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/nitrogen-dioxide-sv.le) · [Turtle-data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/nitrogen-dioxide-sv.ttl) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/nitrogen-dioxide-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/nitrogen-dioxide-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/nitrogen-dioxide-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=nitrogen-dioxide-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-nl-le)

## Frågan

Tre fiktiva mätstationer mäter kvävedioxid varje timme från klockan 7 till
11. Varje station sparar sina timvärden som en enda RDF-literal: en SPARQL
CDT-map från timme till värde, med `null` för en timme utan mätning. Vilka
timmar ligger över timgränsvärdet på 200 µg/m³, hur ofta händer det per
station, vilket är det högsta timvärdet, och sammanfaller en saknad mätning
med underhåll?

## Intuitivt svar

Stationsplein och Havenkade ligger över gränsen två gånger var, och Parkweg aldrig. Det högsta värdet är 231, vid
Stationsplein. Gå igenom timmarna och jämför varje värde med 200. En tom plats är ingen nolla. Den betyder att vi inte
vet. Vid varje lucka frågar man alltså varför: vid Stationsplein pågick underhåll, och för Parkweg vet ingen.

## Historisk bakgrund

Direktiv 2008/50/EG fastställer för kvävedioxid ett timgränsvärde på
200 µg/m³, som inte får överskridas mer än 18 gånger per kalenderår.
Exemplet räknar bara överskridandena under en förmiddag.
[Direktiv 2008/50/EG](https://eur-lex.europa.eu/eli/dir/2008/50/oj)

Olaf Hartig och Gregory Todd Williams föreslog SPARQL CDTs: listor och maps
som RDF-literaler med datatyperna `cdt:List` och `cdt:Map`, med
funktioner, aggregeringen FOLD och operatorn UNFOLD i SPARQL. En mätserie
förblir så ett enda värde i grafen.
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest)

## Vad vi berättar för eyemind

Turtle-datan ger varje station en map och en lista:

```turtle
ex:stationsplein ex:uurwaarden "{7: 148, 8: 205, 9: 231, 10: null, 11: 187}"^^cdt:Map ;
    ex:onderhoudsuren "[10]"^^cdt:List .
```

Logisk svenska läser en `cdt:List` som en lista och en `cdt:Map` som en
lista av `[nyckel, värde]`-par. `null` blir namnet `null`. Reglerna
använder därför vanliga listvillkor:

```text
en station S mäter klockan en tidpunkt T en koncentration på ett värde W µg per m3
    om S har timvärdena en tabell M
    och [T, W] finns i M
    och W skiljer sig från null.
```

En timme med `[T, null]` i tabellen saknar mätning. Den finns bland
underhållstimmarna, eller så är orsaken okänd.

## Vad eyemind drar för slutsats

```text
% fråga överskridanden
ex:stationsplein överskrider klockan 8 timgränsvärdet med 5 µg per m3.
ex:stationsplein överskrider klockan 9 timgränsvärdet med 31 µg per m3.
ex:havenkade överskrider klockan 9 timgränsvärdet med 14 µg per m3.
ex:havenkade överskrider klockan 10 timgränsvärdet med 2 µg per m3.

% fråga antal
ex:stationsplein överskrider timgränsvärdet 2 gånger.
ex:parkweg överskrider timgränsvärdet 0 gånger.
ex:havenkade överskrider timgränsvärdet 2 gånger.

% fråga högsta
ex:stationsplein mäter högst 231 µg per m3.
ex:parkweg mäter högst 81 µg per m3.
ex:havenkade mäter högst 214 µg per m3.

% fråga saknade
ex:stationsplein saknar mätning klockan 10 med orsaken underhåll.
ex:parkweg saknar mätning klockan 9 med orsaken okänd.
```

```js
struct('le:answer', 'antal', iri('https://example.org/lucht/stationsplein'), 2)
struct('le:answer', 'saknade', iri('https://example.org/lucht/parkweg'), 9, 'okänd')
```

## Vad beviset visar

Rapporten ger `verdict('checked')`. Varje svar vilar på mapen så som
eyemind läser den ur Turtle-datan. Antalet och maximum samlar alla timmar
ur fullständiga tabeller.

## Prova själv

```sh
node bin/eyemind.js examples/nitrogen-dioxide-sv.le examples/data/nitrogen-dioxide-sv.ttl
node bin/eyemind.js --check-proof examples/proof/nitrogen-dioxide-sv-le.jsonld examples/nitrogen-dioxide-sv.le examples/data/nitrogen-dioxide-sv.ttl
node bin/eyemind.js --explain examples/nitrogen-dioxide-sv.le examples/data/nitrogen-dioxide-sv.ttl
```

Lägg till `9` i underhållstimmarna för `ex:parkweg`. Den saknade mätningen
klockan 9 förklaras då av underhåll.
