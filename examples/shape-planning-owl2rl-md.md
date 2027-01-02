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
