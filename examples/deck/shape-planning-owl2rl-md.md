# Shapes plan the rules for sensor messages in Logic Markdown

*Two shapes say what comes in and what has to go out, and the page finds which steps of work remain.*

[shape-planning-owl2rl-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/shape-planning-owl2rl-md.md) · [data/shape-planning-owl2rl-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/shape-planning-owl2rl-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/shape-planning-owl2rl-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/shape-planning-owl2rl-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/shape-planning-owl2rl-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=shape-planning-owl2rl-md)

## The question

Before the first sensor message arrives, two SHACL shapes say what every
message holds and which conclusions the application keeps. A small ontology
maps the words of the messages to [SOSA](https://www.w3.org/TR/vocab-ssn/).

Can the work be planned from those shapes alone?

The shapes and the ontology are those of Pieter Colpaert's
[rdfjs-inference-engine](https://github.com/pietercolpaert/rdfjs-inference-engine)
(MIT licence).

## Intuitive answer

Yes. The shapes say what comes in and what has to go out. A cook who knows the ingredients and the order can prepare
the kitchen before the first guest arrives. This page makes the cook's list: ten steps, and everything that is not
on it can stay in the cupboard.

## Historical background

SHACL and the SOSA vocabulary both appeared in W3C Recommendations in 2017. A
shape can describe what sensor data arrives and which parts a consumer asks
for. Here those descriptions are also used to prepare the inference before the
first message.
[W3C, 2017 SHACL Recommendation](https://www.w3.org/TR/2017/REC-shacl-20170720/) · [2017 Semantic Sensor Network Ontology](https://www.w3.org/TR/vocab-ssn-2017/)

## What we tell eyemind

To this page a shape is data like any other. The rules ask for each word and each class in the output: which word of the input can give it?

```markdown
<!-- An ontology, a shape for incoming messages and a shape for what the application keeps. This page reads all three as data, and plans which steps
     can matter, before any message. Shapes and ontology from Pieter Colpaert's rdfjs-inference-engine (MIT licence),
     https://github.com/pietercolpaert/rdfjs-inference-engine -->

# What can the cook prepare?

We know what comes in. We know what has to go out. So we can **plan the work** before anything arrives.

## Data

A shape names its properties with a path, and sometimes a value that must be there.

- shape(?shape, ?property) is [property]
- path(?property, ?word) is [path]
- value(?property, ?class) is [has value]
- closed(?shape, ?value) is [closed]

The ontology.

- means(?short, ?word) is [subproperty of]
- domain(?word, ?class) is [domain]
- range(?word, ?class) is [range]

## Rules

The shape of the input is closed. That of the output is not.

### input(?word) if

- closed(?shape, true)
- shape(?shape, ?property)
- path(?property, ?word)

### incoming(?shape) if

- closed(?shape, true)

### wanted(?word) if

- shape(?shape, ?property)
- path(?property, ?word)
- not incoming(?shape)
- ?word != [type]

### class(?class) if

- value(?property, ?class)

One step for each word that somebody asks for.

### translate(?short, ?word) if

- input(?short)
- means(?short, ?word)
- wanted(?word)

And one for each class that somebody asks for.

### mark(?short, subject, ?class) if

- input(?short)
- means(?short, ?word)
- domain(?word, ?class)
- class(?class)

### mark(?short, value, ?class) if

- input(?short)
- means(?short, ?word)
- range(?word, ?class)
- class(?class)

### covered(?word) if

- translate(?short, ?word)

### covered(?class) if

- mark(?short, ?where, ?class)

### lacking(?word) if

- wanted(?word)
- not covered(?word)

### lacking(?class) if

- class(?class)
- not covered(?class)

## Questions

- translate(?short, ?word)
- mark(?short, ?where, ?class)
- lacking(?what)

## Checks

Each word that comes in is translated once.

### translate(?short, ?word) only if

- count(translate(?short, ?any)) = 1
- count(translate(?other, ?word)) = 1
- count(translate(?a, ?b)) = count(input(?c))

### mark(?short, ?where, ?class) only if

- count(translate(?short, ?word)) = 1
- ?where in (subject, value)

## Expectations

- [x] translate([observed by], [made by sensor])
- [x] mark([observed by], value, [Sensor])
- [x] mark([observed feature], value, [FeatureOfInterest])
- [x] mark([observed at], subject, [Observation])
- [ ] mark([observed at], subject, [FeatureOfInterest])
- [ ] mark([observed at], value, [FeatureOfInterest])
- [ ] lacking([observed at])
- [ ] lacking([type])
- [ ] lacking([Sensor])
- [ ] lacking([made by sensor])

[property]: http://www.w3.org/ns/shacl#property
[path]: http://www.w3.org/ns/shacl#path
[has value]: http://www.w3.org/ns/shacl#hasValue
[closed]: http://www.w3.org/ns/shacl#closed
[subproperty of]: http://www.w3.org/2000/01/rdf-schema#subPropertyOf
[domain]: http://www.w3.org/2000/01/rdf-schema#domain
[range]: http://www.w3.org/2000/01/rdf-schema#range
[type]: http://www.w3.org/1999/02/22-rdf-syntax-ns#type
[observed by]: https://example.org/shape-planning#observedBy
[observed at]: https://example.org/shape-planning#observedAt
[observed feature]: https://example.org/shape-planning#observedFeature
[made by sensor]: http://www.w3.org/ns/sosa/madeBySensor
[Sensor]: http://www.w3.org/ns/sosa/Sensor
[Observation]: http://www.w3.org/ns/sosa/Observation
[FeatureOfInterest]: http://www.w3.org/ns/sosa/FeatureOfInterest
```

## What eyemind concludes

```text
### translate(?short, ?word)

- translate([observed at], <http://www.w3.org/ns/sosa/resultTime>)
- translate([observed by], [made by sensor])
- translate([observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)
- translate(<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>)

### mark(?short, ?where, ?class)

- mark([observed at], subject, [Observation])
- mark([observed by], subject, [Observation])
- mark([observed by], value, [Sensor])
- mark([observed feature], subject, [Observation])
- mark([observed feature], value, [FeatureOfInterest])
- mark(<https://example.org/shape-planning#temperatureCelsius>, subject, [Observation])

### lacking(?what)

No answers.
```

Ten steps are enough. Four translate a word of the message, and six mark what is an observation, a sensor or a feature. Nothing is lacking.

## What the proof establishes

The verdict is **checked**. The checker goes through the ontology and both shapes, and confirms that nothing in the output is left without a step. The [original example](https://eyereasoner.github.io/eyemind/examples/deck/shape-planning-owl2rl) runs such a plan on twenty messages.

## Try it

```sh
node bin/eyemind.js examples/shape-planning-owl2rl-md.md examples/data/shape-planning-owl2rl-md.ttl
node bin/eyemind.js --prove-and-check --to md examples/shape-planning-owl2rl-md.md examples/data/shape-planning-owl2rl-md.ttl
```

Ask `input(?word)` as well. The debug note of the messages is not in the list, as the shape of the input does not have it.
