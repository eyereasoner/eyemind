# Balkbuiging in Logisch Nederlands

*Blijft een vloerbalk onder zijn spanningsgrens als de last verdubbelt?*

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/beam-bending-nl.le) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beam-bending-nl.le) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beam-bending-nl-le.jsonld) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beam-bending-nl-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beam-bending-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-en-le)

## De vraag

Vier illustratieve balken dragen een puntlast in het midden van hun
overspanning, met een spanningsgrens van 12000 kPa. Welke buigspanning
krijgt elke balk, en welke blijft binnen de grens? Wat doet een dubbele
last, en wat een hogere balk?

## Intuïtief antwoord

Alleen de overbelaste vloerbalk gaat met 22500 kPa over de grens. De andere krijgen 8333, 11250 en 5000. Een dubbele
last geeft een dubbele spanning, en een hogere balk veel minder. Leg een liniaal over een spleet en druk erop. Plat
buigt ze gemakkelijk, op haar kant bijna niet. De hoogte telt dubbel.

## Historische achtergrond

Galileo Galilei deed de eerste pogingen tot een balktheorie. Jacob
Bernoulli stelde in 1705 dat de kromming van een doorbuigende balk evenredig
is met het buigend moment, en Euler paste in 1744 de differentiaalrekening
toe op elastische krommen. De theorie werd rond 1750 geformuleerd, maar pas
eind negentiende eeuw breed toegepast, onder meer bij de Eiffeltoren. De
buigspanning σ = M·z/I uit die theorie geeft hier de spanning van elke balk.
[Euler–Bernoulli beam theory, Wikipedia](https://en.wikipedia.org/wiki/Euler%E2%80%93Bernoulli_beam_theory)

## Wat we eyemind vertellen

Voor een vrij opgelegde balk is het grootste moment `P*L/4` en het
weerstandsmoment van de rechthoekige doorsnede `W*H*H/6`. De spanning in
kPa is dus de breuk `1500 * P * L` gedeeld door `W * H * H`. Het oordeel
vergelijkt die breuk exact met de grens door kruiselings te vermenigvuldigen:

```text
B krijgt oordeel toelaatbaar
    als B spanningsgrens G kPa heeft
    en B spanningsteller T en noemer D heeft
    en T <= G * D.
```

## Wat eyemind besluit

```text
% vraag spanningen bij scenario lasten
lichte plank heeft buigspanning 8333.333333333334 kPa.
vloerbalk heeft buigspanning 11250 kPa.
overbelaste vloerbalk heeft buigspanning 22500 kPa.
hogere vloerbalk heeft buigspanning 5000 kPa.

% vraag oordelen bij scenario lasten
lichte plank krijgt oordeel toelaatbaar.
vloerbalk krijgt oordeel toelaatbaar.
hogere vloerbalk krijgt oordeel toelaatbaar.
overbelaste vloerbalk krijgt oordeel overbelast.
```

De getoonde spanning van de lichte plank is een drijvendekommagetal, omdat
de deling niet opgaat. Het oordeel hangt daar niet van af: het vergelijkt
alleen gehele getallen.

```js
struct('le:answer', 'oordelen', 'lasten', 'overbelaste vloerbalk', 'overbelast')
```

## Wat het bewijs vaststelt

Het rapport geeft `verdict('checked')`. Elk oordeel rust op de berekende
teller en noemer en op één exacte vergelijking met de grens.

## Probeer het

```sh
node bin/eyemind.js examples/beam-bending-nl.le
node bin/eyemind.js --check-proof examples/proof/beam-bending-nl-le.jsonld examples/beam-bending-nl.le
```

Maak de overbelaste vloerbalk 300 mm hoog. Zijn spanning daalt dan naar
10000 kPa en hij krijgt het oordeel toelaatbaar.
