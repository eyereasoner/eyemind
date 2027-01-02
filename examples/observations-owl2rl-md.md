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
