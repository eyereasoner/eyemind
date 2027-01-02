# Normalize, then validate in Logic Markdown

*Convert two speeds, check them against a limit, and read from the report who went too fast.*

[measurement-shacl-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/measurement-shacl-md.md) · [data/measurement-shacl-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/measurement-shacl-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/measurement-shacl-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/measurement-shacl-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/measurement-shacl-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=measurement-shacl-md)

## The question

Which reading exceeds ten metres per second after unit conversion?

## Intuitive answer

The car. You cannot hold kilometres per hour against a limit in metres per second. So first bring both readings to the
same unit: the bicycle does 10 and the car 15. Then the comparison is easy. Exactly 10 is still allowed.

## Historical background

SHACL standardized property paths and numeric constraints for validating RDF
in 2017. Measurement vocabularies also have to represent the units in which
values were taken. The example brings these two concerns together by
converting speed readings before checking the limit on a path through the
graph.
[W3C, 2017 SHACL Recommendation](https://www.w3.org/TR/2017/REC-shacl-20170720/) · [QUDT overview](https://www.qudt.org/pages/QUDToverviewPage.html)

## What we tell eyemind

The two switches work together: `--qudt` makes metres per second, and `--shacl` checks those against the limit in the file. The page reads the speeds and the report.

```markdown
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
```

## What eyemind concludes

```text
### speed(?thing, ?value)

- speed([bicycle], 10.0e0)
- speed([car], 15.0e0)

### fast(?thing, ?text)

- fast([car], Speed must be at most 10 m/s.)

### fine(?thing)

- fine([bicycle])

### allowed(?kmh)

- allowed(36)
```

The car does 15 metres per second and is too fast. The bicycle does exactly 10, and that is allowed.

## What the proof establishes

The verdict is **checked**. The checker repeats the conversion and the comparison. The checks of the page compare the speeds a second time.

## Try it

```sh
node bin/eyemind.js --qudt --shacl examples/measurement-shacl-md.md examples/data/measurement-shacl-md.ttl
node bin/eyemind.js --prove-and-check --to md --qudt --shacl examples/measurement-shacl-md.md examples/data/measurement-shacl-md.ttl
```

Change the 54 of the car to 30 in the data, and remove the expectations. Both are fine now.
