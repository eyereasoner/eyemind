# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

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

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[observed at]: https://example.org/shape-planning#observedAt
[observed by]: https://example.org/shape-planning#observedBy
[made by sensor]: http://www.w3.org/ns/sosa/madeBySensor
[observed feature]: https://example.org/shape-planning#observedFeature
[Observation]: http://www.w3.org/ns/sosa/Observation
[Sensor]: http://www.w3.org/ns/sosa/Sensor
[FeatureOfInterest]: http://www.w3.org/ns/sosa/FeatureOfInterest
