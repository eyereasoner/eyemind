## Answers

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

## Check results

- [x] translate(?short, ?word): holds for 4 answers, shares the rules of translate, input, wanted and incoming
- [x] mark(?short, ?where, ?class): holds for 6 answers, shares the rules of input

[observed at]: https://example.org/shape-planning#observedAt
[observed by]: https://example.org/shape-planning#observedBy
[made by sensor]: http://www.w3.org/ns/sosa/madeBySensor
[observed feature]: https://example.org/shape-planning#observedFeature
[Observation]: http://www.w3.org/ns/sosa/Observation
[Sensor]: http://www.w3.org/ns/sosa/Sensor
[FeatureOfInterest]: http://www.w3.org/ns/sosa/FeatureOfInterest
