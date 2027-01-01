# Gray-codeteller in Logisch Nederlands

*Verandert de teller bij elke klokstap precies één bit?*

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/gray-code-counter-nl.le) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/gray-code-counter-nl.le) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/gray-code-counter-nl-le.jsonld) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/gray-code-counter-nl-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=gray-code-counter-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-en-le)

## De vraag

Een drie-bits teller start in `000`. Welke toestanden doorloopt hij bij
negen hoge kloksignalen, en welke bij de reeks `1, 0, 1, 0, 1`? Verandert
elke stap precies één bit, ook bij de overgang terug naar het begin?

## Intuïtief antwoord

Hij gaat langs 001, 011, 010, 110, 111, 101, 100 en terug naar 000, en dan weer 001. Ja, elke stap verandert precies
één bit, ook de laatste. Denk aan drie lichtschakelaars waarvan je er telkens maar één mag omzetten. Zo zijn er nooit
twee tegelijk halverwege, en leest niemand een verkeerd getal. Is de klok laag, dan blijft iedereen van de schakelaars
af, en blijft de stand gelijk.

## Historische achtergrond

Het octrooi van Frank Gray uit 1953 over pulscodecommunicatie beschrijft de
gereflecteerde binaire code, waarin opeenvolgende codewoorden op één positie
verschillen. De teller gebruikt de schakeling uit de casestudie van William
F. Clocksin over geklokte sequentiële schakelingen. Het spoor maakt de
eigenschap van één bit direct controleerbaar.
[Frank Gray, *Pulse code communication*](https://patents.google.com/patent/US2632058A/en) · [William F. Clocksin, *Clause and Effect*, hoofdstuk 8](https://link.springer.com/book/10.1007/978-3-642-58274-5)

## Wat we eyemind vertellen

Een toestand is een lijst van drie bits. De regel voor een hoog signaal
rekent de EN-, OF- en NIET-poorten uit met vermenigvuldiging, maximum en
aftrekken van 1. Bij een laag signaal blijft de toestand gelijk. Een
recursieve regel verwerkt één signaal tegelijk met
`de lijst heeft een signaal als eerste element en een overige lijst als rest`.

De controle telt per stap de absolute verschillen van de drie bits op. Die
som moet bij elke stap 1 zijn, ook bij de eerste stap vanaf de begintoestand.

## Wat eyemind besluit

```text
% vraag sporen bij scenario tellerdoorlopen
volledige cyclus levert [[0, 0, 1], [0, 1, 1], [0, 1, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1], [1, 0, 0], [0, 0, 0], [0, 0, 1]].
haperende klok levert [[0, 0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 1], [0, 1, 0]].

% vraag één bit bij scenario tellerdoorlopen
volledige cyclus verandert één bit per stap.
```

Negen hoge signalen geven `001 → 011 → 010 → 110 → 111 → 101 → 100 → 000 → 001`.
Bij de haperende klok herhalen de lage signalen de vorige toestand, zodat
die doorloop niet bij elke stap één bit verandert.

```js
struct('le:answer', 'één bit', 'tellerdoorlopen', 'volledige cyclus')
```

## Wat het bewijs vaststelt

Het rapport geeft `verdict('checked')`. De controle volgt bij elke
overgang dezelfde poortvergelijkingen en bevestigt welke doorloop aan de
eigenschap van één bit voldoet.

## Probeer het

```sh
node bin/eyemind.js examples/gray-code-counter-nl.le
node bin/eyemind.js --check-proof examples/proof/gray-code-counter-nl-le.jsonld examples/gray-code-counter-nl.le
```
