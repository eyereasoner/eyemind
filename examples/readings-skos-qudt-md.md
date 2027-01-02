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
