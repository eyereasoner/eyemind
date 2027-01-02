<!-- A weather station corrects a temperature. The published reading and the correction are in two graphs of one file. Shows an update as
     rules: nothing is deleted, and the page works out what holds after the correction. -->

# How do you correct without rubbing out?

The station said 19 and now says 18. Write a **new sheet**, and keep the old one.

## Data

- published(?station, ?reading, ?graph) is [temperature](https://example.org/stations/temperatureC)
- corrected(?station, ?reading, ?graph) is [corrected temperature](https://example.org/stations/correctedTemperatureC)

## Rules

### changed(?station, ?old, ?new) if

- published(?station, ?old, ?graph)
- corrected(?station, ?new, ?notice)
- ?old != ?new

### replaced(?station) if

- changed(?station, ?old, ?new)

The current sheet has the new reading, or the old one when nothing changed.

### current(?station, ?new) if

- changed(?station, ?old, ?new)

### current(?station, ?reading) if

- published(?station, ?reading, ?graph)
- not replaced(?station)

### history(?station, ?old) if

- changed(?station, ?old, ?new)

## Questions

- current(?station, ?reading)
- history(?station, ?reading)
- replaced(?station)

## Checks

Each station has one current reading, and it is not in the history.

### current(?station, ?reading) only if

- count(current(?station, ?any)) = 1
- count(history(?station, ?reading)) = 0

### history(?station, ?reading) only if

- published(?station, ?reading, ?graph)
- current(?station, ?now)

## Expectations

- [x] current([north], 18)
- [x] current([south], 21)
- [x] history([north], 19)

[north]: https://example.org/stations/north
[south]: https://example.org/stations/south
