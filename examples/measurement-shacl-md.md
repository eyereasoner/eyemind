<!-- Two speeds in kilometres per hour and a limit in metres per second. The QUDT profile converts, the SHACL profile checks, and this page reads both. Shows two profiles
     that work one after the other. -->

# Who went too fast?

The limit is 10 metres per second. The readings are in kilometres per hour. **First convert, then compare.**

## Data

- converted(?thing, ?quantity) is [normalized quantity]
- number(?quantity, ?value) is [numeric value]
- text(?thing, ?text) is [normalized literal]
- focus(?result, ?thing) is [focus node]
- message(?result, ?text) is [result message]
- limit(?shape, ?most) is [at most]

## Rules

### speed(?thing, ?value) if

- converted(?thing, ?quantity)
- number(?quantity, ?value)

### fast(?thing, ?text) if

- focus(?result, ?thing)
- message(?result, ?text)

### flagged(?thing) if

- fast(?thing, ?text)

### fine(?thing) if

- speed(?thing, ?value)
- not flagged(?thing)

The limit in kilometres per hour, for the driver.

### allowed(?kmh) if

- limit(?shape, ?most)
- ?kmh = ?most * 3.6

## Questions

- speed(?thing, ?value)
- fast(?thing, ?text)
- fine(?thing)
- allowed(?kmh)

## Checks

Compare the speeds yourself.

### fast(?thing, ?text) only if

- speed(?thing, ?value)
- ?value > 10

### fine(?thing) only if

- speed(?thing, ?value)
- ?value <= 10

## Expectations

- [x] text([car], 15.0 m/s)
- [x] text([bicycle], 10.0 m/s)
- [x] fast([car], Speed must be at most 10 m/s.)
- [x] fine([bicycle])
- [x] allowed(36)

[normalized quantity]: https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity
[normalized literal]: https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral
[numeric value]: http://qudt.org/schema/qudt/numericValue
[focus node]: http://www.w3.org/ns/shacl#focusNode
[result message]: http://www.w3.org/ns/shacl#resultMessage
[at most]: http://www.w3.org/ns/shacl#maxInclusive
[car]: https://example.org/readings#car
[bicycle]: https://example.org/readings#bicycle
