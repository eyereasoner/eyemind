# Sensor messages become SOSA observations in Logic Markdown

*Twenty sensor messages come in short words, and each goes out in the words of SOSA.*

[observations-owl2rl-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/observations-owl2rl-md.md) · [data/observations-owl2rl-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/observations-owl2rl-md.ttl) · [data/observations-owl2rl-md.trig](https://github.com/eyereasoner/eyemind/blob/main/examples/data/observations-owl2rl-md.trig) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/observations-owl2rl-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=observations-owl2rl-md)

## The question

Twenty sensor messages arrive one after another. Each names a sensor, a time,
a temperature and what was observed, in compact words, and adds a debug note.
A small ontology maps the compact words to the
[SOSA](https://www.w3.org/TR/vocab-ssn/) vocabulary.

What does each message say in SOSA terms, and only that?

The example is adapted from the SHACL shape-planning example of Pieter
Colpaert's [rdfjs-inference-engine](https://github.com/pietercolpaert/rdfjs-inference-engine)
(MIT licence).

## Intuitive answer

For each message seven facts: which observation, which sensor, what it looked at, when, and the value. The ontology is
a dictionary from the short words of the sensor to the words of SOSA. The page is an order list: it asks for these
facts and nothing else. So the debug note never comes up.

## Historical background

The 2017 Semantic Sensor Network Recommendation introduced SOSA as a
lightweight vocabulary alongside SSN. A sensor report can use common terms for
the observation, its result and its feature of interest. The example maps each
incoming report to those terms.
[W3C, 2017 Semantic Sensor Network Ontology](https://www.w3.org/TR/vocab-ssn-2017/)

## What we tell eyemind

With `--stream-messages` the page runs once for each message, and with `--owl2rl` the ontology translates it first. The page then reads only words of SOSA.

```markdown
<!-- A stream of twenty sensor messages with compact properties, and an ontology that maps them to SOSA. The OWL 2 RL profile translates, and this
     page picks up the result for each message. Adapted from Pieter Colpaert's rdfjs-inference-engine (MIT licence),
     https://github.com/pietercolpaert/rdfjs-inference-engine -->

# What does the sensor say, in our words?

The sensor says `observedBy`. We say "made by sensor". The ontology is the **dictionary** between the two.

## Data

Only words of SOSA. The short words of the sensor do not occur on this page.

- observation(?observation) is a [Observation]
- sensor(?sensor) is a [Sensor]
- feature(?feature) is a [FeatureOfInterest]
- by(?observation, ?sensor) is [made by sensor]
- of(?observation, ?feature) is [has feature of interest]
- at(?observation, ?time) is [result time]
- result(?observation, ?value) is [has simple result]

## Rules

### reading(?observation, ?sensor, ?feature, ?time, ?value) if

- observation(?observation)
- by(?observation, ?sensor)
- of(?observation, ?feature)
- at(?observation, ?time)
- result(?observation, ?value)

## Questions

- reading(?observation, ?sensor, ?feature, ?time, ?value)

## Checks

Each message gives one reading, from a sensor and about a feature.

### reading(?observation, ?sensor, ?feature, ?time, ?value) only if

- count(reading(?a, ?b, ?c, ?d, ?e)) = 1
- sensor(?sensor)
- feature(?feature)

[Observation]: http://www.w3.org/ns/sosa/Observation
[Sensor]: http://www.w3.org/ns/sosa/Sensor
[FeatureOfInterest]: http://www.w3.org/ns/sosa/FeatureOfInterest
[made by sensor]: http://www.w3.org/ns/sosa/madeBySensor
[has feature of interest]: http://www.w3.org/ns/sosa/hasFeatureOfInterest
[result time]: http://www.w3.org/ns/sosa/resultTime
[has simple result]: http://www.w3.org/ns/sosa/hasSimpleResult
```

## What eyemind concludes

```text
# Message 1

### reading(?observation, ?sensor, ?feature, ?time, ?value)

- reading(<https://example.org/shape-planning#obs1>, <https://example.org/shape-planning#sensor1>, <https://example.org/shape-planning#platformA>, 2026-06-16T10:00:01Z, 18.1)

# Message 2

### reading(?observation, ?sensor, ?feature, ?time, ?value)

- reading(<https://example.org/shape-planning#obs2>, <https://example.org/shape-planning#sensor2>, <https://example.org/shape-planning#platformA>, 2026-06-16T10:00:02Z, 18.3)

# Message 3

### reading(?observation, ?sensor, ?feature, ?time, ?value)

- reading(<https://example.org/shape-planning#obs3>, <https://example.org/shape-planning#sensor3>, <https://example.org/shape-planning#platformB>, 2026-06-16T10:00:03Z, 18.6)

# Message 4

### reading(?observation, ?sensor, ?feature, ?time, ?value)

- reading(<https://example.org/shape-planning#obs4>, <https://example.org/shape-planning#sensor4>, <https://example.org/shape-planning#platformB>, 2026-06-16T10:00:04Z, 18.8)

# Message 5

### reading(?observation, ?sensor, ?feature, ?time, ?value)

- reading(<https://example.org/shape-planning#obs5>, <https://example.org/shape-planning#sensor5>, <https://example.org/shape-planning#platformC>, 2026-06-16T10:00:05Z, 19)

# Message 6

### reading(?observation, ?sensor, ?feature, ?time, ?value)

- reading(<https://example.org/shape-planning#obs6>, <https://example.org/shape-planning#sensor1>, <https://example.org/shape-planning#platformC>, 2026-06-16T10:00:06Z, 19.2)

# Message 7

### reading(?observation, ?sensor, ?feature, ?time, ?value)

- reading(<https://example.org/shape-planning#obs7>, <https://example.org/shape-planning#sensor2>, <https://example.org/shape-planning#platformD>, 2026-06-16T10:00:07Z, 19.5)

# Message 8

### reading(?observation, ?sensor, ?feature, ?time, ?value)

- reading(<https://example.org/shape-planning#obs8>, <https://example.org/shape-planning#sensor3>, <https://example.org/shape-planning#platformD>, 2026-06-16T10:00:08Z, 19.7)

# Message 9

### reading(?observation, ?sensor, ?feature, ?time, ?value)

- reading(<https://example.org/shape-planning#obs9>, <https://example.org/shape-planning#sensor4>, <https://example.org/shape-planning#platformE>, 2026-06-16T10:00:09Z, 19.9)

# Message 10

### reading(?observation, ?sensor, ?feature, ?time, ?value)

- reading(<https://example.org/shape-planning#obs10>, <https://example.org/shape-planning#sensor5>, <https://example.org/shape-planning#platformE>, 2026-06-16T10:00:10Z, 20)

# Message 11

### reading(?observation, ?sensor, ?feature, ?time, ?value)

- reading(<https://example.org/shape-planning#obs11>, <https://example.org/shape-planning#sensor1>, <https://example.org/shape-planning#platformA>, 2026-06-16T10:00:11Z, 20.2)

# Message 12

### reading(?observation, ?sensor, ?feature, ?time, ?value)

- reading(<https://example.org/shape-planning#obs12>, <https://example.org/shape-planning#sensor2>, <https://example.org/shape-planning#platformB>, 2026-06-16T10:00:12Z, 20.4)

# Message 13

### reading(?observation, ?sensor, ?feature, ?time, ?value)

- reading(<https://example.org/shape-planning#obs13>, <https://example.org/shape-planning#sensor3>, <https://example.org/shape-planning#platformC>, 2026-06-16T10:00:13Z, 20.6)

# Message 14

### reading(?observation, ?sensor, ?feature, ?time, ?value)

- reading(<https://example.org/shape-planning#obs14>, <https://example.org/shape-planning#sensor4>, <https://example.org/shape-planning#platformD>, 2026-06-16T10:00:14Z, 20.8)

# Message 15

### reading(?observation, ?sensor, ?feature, ?time, ?value)

- reading(<https://example.org/shape-planning#obs15>, <https://example.org/shape-planning#sensor5>, <https://example.org/shape-planning#platformE>, 2026-06-16T10:00:15Z, 21)

# Message 16

### reading(?observation, ?sensor, ?feature, ?time, ?value)

- reading(<https://example.org/shape-planning#obs16>, <https://example.org/shape-planning#sensor1>, <https://example.org/shape-planning#platformA>, 2026-06-16T10:00:16Z, 21.1)

# Message 17

### reading(?observation, ?sensor, ?feature, ?time, ?value)

- reading(<https://example.org/shape-planning#obs17>, <https://example.org/shape-planning#sensor2>, <https://example.org/shape-planning#platformB>, 2026-06-16T10:00:17Z, 21.3)

# Message 18

### reading(?observation, ?sensor, ?feature, ?time, ?value)

- reading(<https://example.org/shape-planning#obs18>, <https://example.org/shape-planning#sensor3>, <https://example.org/shape-planning#platformC>, 2026-06-16T10:00:18Z, 21.5)

# Message 19

### reading(?observation, ?sensor, ?feature, ?time, ?value)

- reading(<https://example.org/shape-planning#obs19>, <https://example.org/shape-planning#sensor4>, <https://example.org/shape-planning#platformD>, 2026-06-16T10:00:19Z, 21.7)

# Message 20

### reading(?observation, ?sensor, ?feature, ?time, ?value)

- reading(<https://example.org/shape-planning#obs20>, <https://example.org/shape-planning#sensor5>, <https://example.org/shape-planning#platformE>, 2026-06-16T10:00:20Z, 21.9)
```

Twenty readings, one for each message, and no debug note. In the first one, sensor 1 measures 18.1 at platform A.

## What the proof establishes

Each answer comes from its own message and the ontology. The check at the end of each answer confirms that the message gives one reading, and that the sensor and the feature have the right type.

## Try it

```sh
node bin/eyemind.js --owl2rl --stream-messages examples/observations-owl2rl-md.md examples/data/observations-owl2rl-md.ttl examples/data/observations-owl2rl-md.trig
```

Run the page without `--owl2rl`. Nobody translates then, and no message has an answer.
