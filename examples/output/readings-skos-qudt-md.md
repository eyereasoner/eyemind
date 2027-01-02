# Message 1

## Answers

### measured(?reading, ?code, ?value, ?unit)

- measured(<https://example.org/weather#reading1>, <https://example.org/station#T2M>, 294.65e0, <http://qudt.org/vocab/unit/K>)

### concept(?code, ?word)

- concept(<https://example.org/station#T2M>, <https://example.org/weather#airTemperature>)
- concept(<https://example.org/station#T2M>, <https://example.org/weather#temperature>)
- concept(<https://example.org/station#T2M>, [weather])

## Check results

- [x] measured(?reading, ?code, ?value, ?unit): holds for 1 answer, shares the rules of measured

[weather]: https://example.org/weather#weather

# Message 2

## Answers

### measured(?reading, ?code, ?value, ?unit)

- measured(<https://example.org/weather#reading2>, <https://example.org/station#FF>, 15.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>)

### concept(?code, ?word)

- concept(<https://example.org/station#FF>, [weather])
- concept(<https://example.org/station#FF>, <https://example.org/weather#wind>)
- concept(<https://example.org/station#FF>, <https://example.org/weather#windSpeed>)

## Check results

- [x] measured(?reading, ?code, ?value, ?unit): holds for 1 answer, shares the rules of measured

[weather]: https://example.org/weather#weather

# Message 3

## Answers

### measured(?reading, ?code, ?value, ?unit)

- measured(<https://example.org/weather#reading3>, <https://example.org/station#QFE>, 99800.0e0, <http://qudt.org/vocab/unit/PA>)

### concept(?code, ?word)

- concept(<https://example.org/station#QFE>, <https://example.org/weather#airPressure>)
- concept(<https://example.org/station#QFE>, [weather])

## Check results

- [x] measured(?reading, ?code, ?value, ?unit): holds for 1 answer, shares the rules of measured

[weather]: https://example.org/weather#weather

# Message 4

## Answers

### measured(?reading, ?code, ?value, ?unit)

- measured(<https://example.org/weather#reading4>, <https://example.org/station#RR>, 0.005e0, <http://qudt.org/vocab/unit/M>)

### concept(?code, ?word)

- concept(<https://example.org/station#RR>, <https://example.org/weather#precipitation>)
- concept(<https://example.org/station#RR>, [weather])

## Check results

- [x] measured(?reading, ?code, ?value, ?unit): holds for 1 answer, shares the rules of measured

[weather]: https://example.org/weather#weather

# Message 5

## Answers

### measured(?reading, ?code, ?value, ?unit)

- measured(<https://example.org/weather#reading5>, <https://example.org/station#T2M>, 291.15e0, <http://qudt.org/vocab/unit/K>)

### concept(?code, ?word)

- concept(<https://example.org/station#T2M>, <https://example.org/weather#airTemperature>)
- concept(<https://example.org/station#T2M>, <https://example.org/weather#temperature>)
- concept(<https://example.org/station#T2M>, [weather])

## Check results

- [x] measured(?reading, ?code, ?value, ?unit): holds for 1 answer, shares the rules of measured

[weather]: https://example.org/weather#weather

# Message 6

## Answers

### measured(?reading, ?code, ?value, ?unit)

- measured(<https://example.org/weather#reading6>, <https://example.org/station#FF>, 20.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>)

### concept(?code, ?word)

- concept(<https://example.org/station#FF>, [weather])
- concept(<https://example.org/station#FF>, <https://example.org/weather#wind>)
- concept(<https://example.org/station#FF>, <https://example.org/weather#windSpeed>)

## Check results

- [x] measured(?reading, ?code, ?value, ?unit): holds for 1 answer, shares the rules of measured

[weather]: https://example.org/weather#weather
