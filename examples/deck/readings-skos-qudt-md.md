# Weather readings in and out of Jelly in Logic Markdown

*Six weather readings in units and codes of their own become comparable, one message at a time.*

[readings-skos-qudt-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/readings-skos-qudt-md.md) · [data/readings-skos-qudt-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/readings-skos-qudt-md.ttl) · [data/readings-skos-qudt-md.jelly](https://github.com/eyereasoner/eyemind/blob/main/examples/data/readings-skos-qudt-md.jelly) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/readings-skos-qudt-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=readings-skos-qudt-md)

## The question

Weather stations send six readings, one after another, as a
[Jelly](https://w3id.org/jelly/) stream of RDF Messages. Each message holds a
value in the station's own unit (degrees Celsius, kilometres per hour,
hectopascal, millimetres) and a station code for what it measures, placed
under a shared concept. What is each value in SI units, and which shared
concepts lie above each station code?

## Intuitive answer

The first one, for example, is 21.5 °C, and that is 294.65 kelvin. Two small jobs are done for each reading. One is to
convert the unit, as with a currency. The other is to climb from the code of the station to what it measures: air
temperature, temperature, weather. So readings from different stations can be laid side by side.

## Historical background

Weather services had to agree on what they measure before they could share
it. The congress in Vienna in September 1873 began the preparations for an
International Meteorological Organization. In 1905 Léon Teisserenc de Bort
proposed a worldwide network of stations linked by telegraph. The station in
this example has codes and units of its own, which SKOS and QUDT translate
into shared concepts and SI.
[International Meteorological Organization](https://en.wikipedia.org/wiki/International_Meteorological_Organization) · [SKOS Reference](https://www.w3.org/TR/2009/REC-skos-reference-20090818/) · [Jelly serialization](https://w3id.org/jelly/dev/specification/serialization/)

## What we tell eyemind

The switches `--qudt` and `--skos` do the two translations. The page reads the result of both for each message, and the check says that every code leads to the weather.

```markdown
<!-- Weather stations send readings in a Jelly stream, each in its own unit and with its own code. The QUDT profile converts the unit and the SKOS
     profile climbs from the code to shared words. This page puts both on one line for each message. -->

# What did the station measure?

`T2M` is the station's word for it, and degrees Celsius its unit. **Translate both**, and the readings are comparable.

## Data

- code(?reading, ?code) is [phenomenon]
- converted(?reading, ?quantity) is [normalized quantity]
- number(?quantity, ?value) is [numeric value]
- unit(?quantity, ?unit) is [unit]
- wider(?word, ?wide) is [broader transitive]

## Rules

### measured(?reading, ?code, ?value, ?unit) if

- code(?reading, ?code)
- converted(?reading, ?quantity)
- number(?quantity, ?value)
- unit(?quantity, ?unit)

### concept(?code, ?word) if

- code(?reading, ?code)
- wider(?code, ?word)

## Questions

- measured(?reading, ?code, ?value, ?unit)
- concept(?code, ?word)

## Checks

Every code leads to the weather, and every message has one value.

### measured(?reading, ?code, ?value, ?unit) only if

- concept(?code, [weather])
- count(measured(?reading, ?any, ?other, ?second)) = 1

[phenomenon]: https://example.org/weather#phenomenon
[normalized quantity]: https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity
[numeric value]: http://qudt.org/schema/qudt/numericValue
[unit]: http://qudt.org/schema/qudt/unit
[broader transitive]: http://www.w3.org/2004/02/skos/core#broaderTransitive
[weather]: https://example.org/weather#weather
```

## What eyemind concludes

```text
# Message 1

### measured(?reading, ?code, ?value, ?unit)

- measured(<https://example.org/weather#reading1>, <https://example.org/station#T2M>, 294.65e0, <http://qudt.org/vocab/unit/K>)

### concept(?code, ?word)

- concept(<https://example.org/station#T2M>, <https://example.org/weather#airTemperature>)
- concept(<https://example.org/station#T2M>, <https://example.org/weather#temperature>)
- concept(<https://example.org/station#T2M>, [weather])

# Message 2

### measured(?reading, ?code, ?value, ?unit)

- measured(<https://example.org/weather#reading2>, <https://example.org/station#FF>, 15.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>)

### concept(?code, ?word)

- concept(<https://example.org/station#FF>, [weather])
- concept(<https://example.org/station#FF>, <https://example.org/weather#wind>)
- concept(<https://example.org/station#FF>, <https://example.org/weather#windSpeed>)

# Message 3

### measured(?reading, ?code, ?value, ?unit)

- measured(<https://example.org/weather#reading3>, <https://example.org/station#QFE>, 99800.0e0, <http://qudt.org/vocab/unit/PA>)

### concept(?code, ?word)

- concept(<https://example.org/station#QFE>, <https://example.org/weather#airPressure>)
- concept(<https://example.org/station#QFE>, [weather])

# Message 4

### measured(?reading, ?code, ?value, ?unit)

- measured(<https://example.org/weather#reading4>, <https://example.org/station#RR>, 0.005e0, <http://qudt.org/vocab/unit/M>)

### concept(?code, ?word)

- concept(<https://example.org/station#RR>, <https://example.org/weather#precipitation>)
- concept(<https://example.org/station#RR>, [weather])

# Message 5

### measured(?reading, ?code, ?value, ?unit)

- measured(<https://example.org/weather#reading5>, <https://example.org/station#T2M>, 291.15e0, <http://qudt.org/vocab/unit/K>)

### concept(?code, ?word)

- concept(<https://example.org/station#T2M>, <https://example.org/weather#airTemperature>)
- concept(<https://example.org/station#T2M>, <https://example.org/weather#temperature>)
- concept(<https://example.org/station#T2M>, [weather])

# Message 6

### measured(?reading, ?code, ?value, ?unit)

- measured(<https://example.org/weather#reading6>, <https://example.org/station#FF>, 20.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>)

### concept(?code, ?word)

- concept(<https://example.org/station#FF>, [weather])
- concept(<https://example.org/station#FF>, <https://example.org/weather#wind>)
- concept(<https://example.org/station#FF>, <https://example.org/weather#windSpeed>)
```

The first reading is 294.65 kelvin, and its code stands for air temperature, temperature and weather. The wind of the second one is 15 metres per second.

## What the proof establishes

Each answer comes from one message with the concepts next to it. The check under each answer confirms that the code of the station leads to the weather.

## Try it

```sh
node bin/eyemind.js --skos --qudt --stream-messages examples/readings-skos-qudt-md.md examples/data/readings-skos-qudt-md.ttl examples/data/readings-skos-qudt-md.jelly
```

Run the page without `--skos`. The values stay, but no code leads to a concept, so the checks complain.
