# Correcting a published reading

*A station correction replaces a temperature in the current graph and records the previous reading in a history graph.*

[Update request](https://github.com/eyereasoner/eyemind/blob/main/examples/correct-reading-ru.ru) · [Input dataset](https://github.com/eyereasoner/eyemind/blob/main/examples/data/correct-reading-ru.trig) · [Updated dataset](https://github.com/eyereasoner/eyemind/blob/main/examples/output/correct-reading-ru.trig) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=correct-reading-ru)

## The question

A weather station reported 19 °C at the north station and then corrected it
to 18 °C. How can we publish the corrected value and keep the original
reading in the history?

## Intuitive answer

Keep two sheets. On the sheet "current", cross out 19 and write 18. On the sheet "history", write that it used to be
19 °C. Who wants to know how warm it is reads the first, and who wants to know what happened reads the second. The
steps are done in order, so the last one already sees the new value.

## Historical background

W3C standardized SPARQL Update in 2013. Its combined `DELETE` and `INSERT`
operation uses one set of `WHERE` matches for both changes. Here the same
match supplies the old temperature for history and the new temperature for
publication. [SPARQL 1.1 Update](https://www.w3.org/TR/sparql11-update/#deleteInsert)

## What eyemind concludes

The first operation replaces 19 with 18 in the current graph and writes
19 to the history graph. The second sees the new value in the current graph
and marks the north station corrected. The south station still reads 21 °C,
and the correction notice stays in its own graph.

```trig
:current {
  :south :temperatureC 21 .
  :north :temperatureC 18 .
  :north :status :corrected .
}
:history {
  :north :previousTemperatureC 19 .
}
```

```sh
eyemind examples/correct-reading-ru.ru examples/data/correct-reading-ru.trig
```
