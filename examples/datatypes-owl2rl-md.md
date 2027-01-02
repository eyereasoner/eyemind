<!-- A catalog has two spellings of one count, and a value that is too large for its datatype. The OWL 2 RL profile finds the value that cannot be. Shows that a
     page does not answer over data that contradicts itself. -->

# Is 129 a byte?

The file says so. But a byte stops at 127, and **saying it does not make it so**.

## Data

- count(?item, ?number) is [count]
- size(?item, ?bytes) is [byte count]
- different(?item, ?other) is [different from]

## Rules

### equal(?item, ?other) if

- count(?item, ?number)
- count(?other, ?number)
- different(?item, ?other)

## Questions

- equal(?item, ?other)
- size(?item, ?bytes)

## Checks

### equal(?item, ?other) only if

- equal(?other, ?item)

[count]: https://example.org/catalog#count
[byte count]: https://example.org/catalog#byteCount
[different from]: http://www.w3.org/2002/07/owl#differentFrom
