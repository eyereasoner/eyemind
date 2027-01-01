# Een treinnetwerk in Logisch Nederlands

*Welke steden bereikt een treinreis vanuit Amsterdam, rond de cycli van het netwerk?*

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network-nl.le) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network-nl.le) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network-nl-le.jsonld) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network-nl-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=train-network-nl-le)

[English](https://eyereasoner.github.io/eyemind/examples/deck/train-network-en-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/train-network-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/train-network-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/train-network-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/train-network-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/train-network-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/train-network-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/train-network-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/train-network-pl-le)

## De vraag

Treinen rijden in beide richtingen tussen Amsterdam en Brussel en tussen
Brussel en Parijs, en in één richting van Parijs naar Lyon en van Londen
naar Parijs. Een reis is één trein, of een kortere reis en dan nog één
trein. Welke steden bereikt Amsterdam, en welke niet? Het is het
[treinnetwerk](https://eyereasoner.github.io/eyemind/examples/deck/train-network)
van het Logic Script-voorbeeld, nu in het Nederlands.

## Intuïtief antwoord

Brussel, Parijs en Lyon, en je kunt ook weer terug naar Amsterdam. Volg de treinen en vink elke stad af waar je komt.
Brengt geen enkele trein je nog ergens nieuw, dan ben je klaar. Londen heeft geen vinkje, dus daar kom je niet.

## Historische achtergrond

Bereikbaarheid in een graaf is de transitieve afsluiting van zijn
verbindingen. Bernard Roy beschreef in 1959 bijna dezelfde methode als
Stephen Warshall, die in 1962 een algoritme voor die afsluiting publiceerde;
Robert Floyd publiceerde datzelfde jaar zijn algoritme voor kortste paden.
Hier rekent de regel die afsluiting uit, ook rond de cycli van het netwerk.
[Floyd–Warshall algorithm, Wikipedia](https://en.wikipedia.org/wiki/Floyd%E2%80%93Warshall_algorithm)

## Wat we eyemind vertellen

De regel voor een langere reis vraagt eerst naar een kortere reis vanuit
dezelfde stad, en dan naar een trein vanaf de tussenstad:

```text
een stad bereikt een andere stad
    als de stad een tussenstad bereikt
    en de tussenstad een trein naar de andere stad heeft.
```

Achterwaarts gezocht zou die regel zichzelf eindeloos opnieuw aanroepen. Elke
plaats van de conclusie krijgt hier echter een waarde uit de voorwaarden,
dus maakt eyemind er een voorwaartse regel van. Die leidt reizen af tot er
niets nieuws meer volgt, en eindigt zo ook rond de cycli, zonder `--tabling`.
Een stad is onbereikbaar als ze aan het spoornet ligt en het niet zo is dat
Amsterdam haar bereikt.

## Wat eyemind besluit

```text
% vraag bereikbaar
amsterdam bereikt brussel.
amsterdam bereikt amsterdam.
amsterdam bereikt parijs.
amsterdam bereikt lyon.

% vraag onbereikbaar
londen is onbereikbaar vanuit amsterdam.
```

```js
struct('le:answer', 'bereikbaar', 'lyon')
struct('le:answer', 'onbereikbaar', 'londen')
```

Amsterdam bereikt zichzelf met een rondrit via Brussel. Londen is
onbereikbaar: er vertrekt een trein uit Londen, maar er komt er geen aan.

## Wat het bewijs vaststelt

Het rapport geeft `verdict('checked')`. Elke afgeleide reis herhaalt de
afleiding die haar stap vastlegt, de lijst van afgeleide reizen is gesloten
onder beide regels, en de ontkenning voor Londen beslist op die complete
lijst. `--explain` toont elke reis als een keten van treinen:

```text
amsterdam bereikt amsterdam
    omdat amsterdam bereikt brussel
        omdat amsterdam heeft een trein naar brussel
    en brussel heeft een trein naar amsterdam.
```

## Probeer het

```sh
node bin/eyemind.js examples/train-network-nl.le
node bin/eyemind.js --check-proof examples/proof/train-network-nl-le.jsonld examples/train-network-nl.le
node bin/eyemind.js --explain examples/train-network-nl.le
```

Voeg `lyon heeft een trein naar londen.` toe, en ook Londen wordt bereikbaar.
