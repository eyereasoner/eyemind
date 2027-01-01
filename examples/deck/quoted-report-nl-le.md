# Wat beweert het rapport?

*De bewering blijft in het citaat staan. De geregistreerde meting staat apart.*

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/quoted-report-nl.le) · [N3-gegevens](https://github.com/eyereasoner/eyemind/blob/main/examples/data/quoted-report-nl.n3) · [Antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/quoted-report-nl.le) · [Bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/quoted-report-nl-le.jsonld) · [Controle](https://github.com/eyereasoner/eyemind/blob/main/examples/check/quoted-report-nl-le.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=quoted-report-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-en-le)

## De vraag

Twee rapporten vermelden elk een andere loopscore voor Milan. Welk rapport
vermeldt 4? Welke score is als meting geregistreerd?

## Intuïtief antwoord

Het oorspronkelijke rapport vermeldt 4, en gemeten is 6. Een rapport is een zin tussen aanhalingstekens. Je kunt lezen
wat er staat zonder het te geloven. Kijk dus binnen het citaat voor wie wat beweert, en erbuiten voor wat
geregistreerd is.

## Historische achtergrond

Het dubbele aanhalingsteken begon in de kantlijn. In vijftiende-eeuwse
handschriften stond buiten de tekst een teken naast elke regel van een
belangrijke passage, die niet altijd een citaat was. Later gingen de tekens
zeggen: dit zijn de woorden van een ander. Dat onderscheid hebben de
rapporten hier nodig. Een rapport kan een score van 4 beweren terwijl de
meting iets anders zegt.
[Quotation mark](https://en.wikipedia.org/wiki/Quotation_mark) · [Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266)

## Wat we eyemind vertellen

Elk rapport citeert een graaf tussen accolades in N3. De LN-regel zoekt
die graaf op en gebruikt `bevat de triple` om de vermelde score te
vinden. De geregistreerde score staat buiten de accolades.

## Wat eyemind besluit

```text
ex:original vermeldt een loopscore van 4 voor ex:milan.
ex:milan heeft een geregistreerde loopscore van 6.
```

```js
struct('le:answer', 'rapporten', iri('https://example.org/study/original'))
struct('le:answer', 'geregistreerd', 6)
```

## Wat het bewijs vaststelt

Het rapport geeft `verdict('checked')`. Het bewijs vindt 4 binnen het
citaat van het oorspronkelijke rapport en 6 bij de geregistreerde meting.

## Probeer het

```sh
node bin/eyemind.js --explain examples/quoted-report-nl.le examples/data/quoted-report-nl.n3
node bin/eyemind.js --check-proof examples/proof/quoted-report-nl-le.jsonld examples/quoted-report-nl.le examples/data/quoted-report-nl.n3
```
