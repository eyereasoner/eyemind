# Correcting a published reading in Logic Markdown

*A correction gives a new current reading, and the old one moves to the history.*

[correct-reading-ru-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/correct-reading-ru-md.md) · [data/correct-reading-ru-md.trig](https://github.com/eyereasoner/eyemind/blob/main/examples/data/correct-reading-ru-md.trig) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/correct-reading-ru-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/correct-reading-ru-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/correct-reading-ru-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=correct-reading-ru-md)

## The question

A weather station reported 19 °C at the north station and then corrected it
to 18 °C. How can we publish the corrected value and keep the original
reading in the history?

## Intuitive answer

Keep two sheets. On the sheet "current" stands 18, and on the sheet "history" stands that it used to be 19 °C. Who
wants to know how warm it is reads the first, and who wants to know what happened reads the second. Nothing is rubbed
out: the page reads the old reading and the correction, and works out what stands on each sheet.

## Historical background

W3C standardized SPARQL Update in 2013. Its combined `DELETE` and `INSERT`
operation changes a store: the old value goes and the new one comes. Rules
never take anything away. So this page does not change the old reading. It
says what is current now, and what was current before.
[SPARQL 1.1 Update](https://www.w3.org/TR/sparql11-update/#deleteInsert)

## What we tell eyemind

The rule `changed` lays the correction next to the published reading. From that, one rule fills the current sheet and another one the history.

```markdown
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
```

## What eyemind concludes

```text
### current(?station, ?reading)

- current([north], 18)
- current([south], 21)

### history(?station, ?reading)

- history([north], 19)

### replaced(?station)

- replaced([north])
```

The north station now reads 18, and its history says 19. The south station still reads 21.

## What the proof establishes

The verdict is **checked**. The checker sees both readings in the data, and that there is no correction for the south.

## Try it

```sh
node bin/eyemind.js examples/correct-reading-ru-md.md examples/data/correct-reading-ru-md.trig
node bin/eyemind.js --prove-and-check --to md examples/correct-reading-ru-md.md examples/data/correct-reading-ru-md.trig
```

Remove the condition `not replaced(?station)`. Now the north station has two current readings, and the checks complain.
