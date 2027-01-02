# Proof in Logic Markdown

## Answers

### translate(?short, ?word)

- translate([observed by], [made by sensor])
- translate([observed at], <http://www.w3.org/ns/sosa/resultTime>)
- translate(<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>)
- translate([observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

### mark(?short, ?where, ?class)

- mark([observed by], subject, [Observation])
- mark([observed at], subject, [Observation])
- mark(<https://example.org/shape-planning#temperatureCelsius>, subject, [Observation])
- mark([observed feature], subject, [Observation])
- mark([observed by], value, [Sensor])
- mark([observed feature], value, [FeatureOfInterest])

### lacking(?what)

No answers.

## Check results

### translate(?short, ?word)

- [x] translate([observed by], [made by sensor])
- [x] translate([observed at], <http://www.w3.org/ns/sosa/resultTime>)
- [x] translate(<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>)
- [x] translate([observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

### mark(?short, ?where, ?class)

- [x] mark([observed by], subject, [Observation])
- [x] mark([observed at], subject, [Observation])
- [x] mark(<https://example.org/shape-planning#temperatureCelsius>, subject, [Observation])
- [x] mark([observed feature], subject, [Observation])
- [x] mark([observed by], value, [Sensor])
- [x] mark([observed feature], value, [FeatureOfInterest])

## Steps

### question 1([observed by], [made by sensor])

Clause 48, line 93:

?short = [observed by], ?word = [made by sensor]

- translate([observed by], [made by sensor])

### translate([observed by], [made by sensor])

Clause 41, line 51:

?short = [observed by], ?word = [made by sensor]

- input([observed by])
- means([observed by], [made by sensor])
- wanted([made by sensor])

### input([observed by])

Clause 37, line 28:

?shape = <https://example.org/shape-planning#ObservationInputShape>, ?property = `bnode('shape-planning-owl2rl-md.ttl', 'b1')`, ?word = [observed by]

- closed(<https://example.org/shape-planning#ObservationInputShape>, true)
- shape(<https://example.org/shape-planning#ObservationInputShape>, `bnode('shape-planning-owl2rl-md.ttl', 'b1')`)
- path(`bnode('shape-planning-owl2rl-md.ttl', 'b1')`, [observed by])

### wanted([made by sensor])

Clause 39, line 38:

?shape = <https://example.org/shape-planning#ObservationOutputShape>, ?property = `bnode('shape-planning-owl2rl-md.ttl', 'b5')`, ?word = [made by sensor]

- shape(<https://example.org/shape-planning#ObservationOutputShape>, `bnode('shape-planning-owl2rl-md.ttl', 'b5')`)
- path(`bnode('shape-planning-owl2rl-md.ttl', 'b5')`, [made by sensor])
- [made by sensor] \!= [type]
- not incoming(<https://example.org/shape-planning#ObservationOutputShape>)

### question 1([observed at], <http://www.w3.org/ns/sosa/resultTime>)

Clause 48, line 93:

?short = [observed at], ?word = <http://www.w3.org/ns/sosa/resultTime>

- translate([observed at], <http://www.w3.org/ns/sosa/resultTime>)

### translate([observed at], <http://www.w3.org/ns/sosa/resultTime>)

Clause 41, line 51:

?short = [observed at], ?word = <http://www.w3.org/ns/sosa/resultTime>

- input([observed at])
- means([observed at], <http://www.w3.org/ns/sosa/resultTime>)
- wanted(<http://www.w3.org/ns/sosa/resultTime>)

### input([observed at])

Clause 37, line 28:

?shape = <https://example.org/shape-planning#ObservationInputShape>, ?property = `bnode('shape-planning-owl2rl-md.ttl', 'b2')`, ?word = [observed at]

- closed(<https://example.org/shape-planning#ObservationInputShape>, true)
- shape(<https://example.org/shape-planning#ObservationInputShape>, `bnode('shape-planning-owl2rl-md.ttl', 'b2')`)
- path(`bnode('shape-planning-owl2rl-md.ttl', 'b2')`, [observed at])

### wanted(<http://www.w3.org/ns/sosa/resultTime>)

Clause 39, line 38:

?shape = <https://example.org/shape-planning#ObservationOutputShape>, ?property = `bnode('shape-planning-owl2rl-md.ttl', 'b6')`, ?word = <http://www.w3.org/ns/sosa/resultTime>

- shape(<https://example.org/shape-planning#ObservationOutputShape>, `bnode('shape-planning-owl2rl-md.ttl', 'b6')`)
- path(`bnode('shape-planning-owl2rl-md.ttl', 'b6')`, <http://www.w3.org/ns/sosa/resultTime>)
- <http://www.w3.org/ns/sosa/resultTime> \!= [type]
- not incoming(<https://example.org/shape-planning#ObservationOutputShape>)

### question 1(<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>)

Clause 48, line 93:

?short = <https://example.org/shape-planning#temperatureCelsius>, ?word = <http://www.w3.org/ns/sosa/hasSimpleResult>

- translate(<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>)

### translate(<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>)

Clause 41, line 51:

?short = <https://example.org/shape-planning#temperatureCelsius>, ?word = <http://www.w3.org/ns/sosa/hasSimpleResult>

- input(<https://example.org/shape-planning#temperatureCelsius>)
- means(<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>)
- wanted(<http://www.w3.org/ns/sosa/hasSimpleResult>)

### input(<https://example.org/shape-planning#temperatureCelsius>)

Clause 37, line 28:

?shape = <https://example.org/shape-planning#ObservationInputShape>, ?property = `bnode('shape-planning-owl2rl-md.ttl', 'b3')`, ?word = <https://example.org/shape-planning#temperatureCelsius>

- closed(<https://example.org/shape-planning#ObservationInputShape>, true)
- shape(<https://example.org/shape-planning#ObservationInputShape>, `bnode('shape-planning-owl2rl-md.ttl', 'b3')`)
- path(`bnode('shape-planning-owl2rl-md.ttl', 'b3')`, <https://example.org/shape-planning#temperatureCelsius>)

### wanted(<http://www.w3.org/ns/sosa/hasSimpleResult>)

Clause 39, line 38:

?shape = <https://example.org/shape-planning#ObservationOutputShape>, ?property = `bnode('shape-planning-owl2rl-md.ttl', 'b7')`, ?word = <http://www.w3.org/ns/sosa/hasSimpleResult>

- shape(<https://example.org/shape-planning#ObservationOutputShape>, `bnode('shape-planning-owl2rl-md.ttl', 'b7')`)
- path(`bnode('shape-planning-owl2rl-md.ttl', 'b7')`, <http://www.w3.org/ns/sosa/hasSimpleResult>)
- <http://www.w3.org/ns/sosa/hasSimpleResult> \!= [type]
- not incoming(<https://example.org/shape-planning#ObservationOutputShape>)

### question 1([observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

Clause 48, line 93:

?short = [observed feature], ?word = <http://www.w3.org/ns/sosa/hasFeatureOfInterest>

- translate([observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

### translate([observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

Clause 41, line 51:

?short = [observed feature], ?word = <http://www.w3.org/ns/sosa/hasFeatureOfInterest>

- input([observed feature])
- means([observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)
- wanted(<http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

### input([observed feature])

Clause 37, line 28:

?shape = <https://example.org/shape-planning#ObservationInputShape>, ?property = `bnode('shape-planning-owl2rl-md.ttl', 'b4')`, ?word = [observed feature]

- closed(<https://example.org/shape-planning#ObservationInputShape>, true)
- shape(<https://example.org/shape-planning#ObservationInputShape>, `bnode('shape-planning-owl2rl-md.ttl', 'b4')`)
- path(`bnode('shape-planning-owl2rl-md.ttl', 'b4')`, [observed feature])

### wanted(<http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

Clause 39, line 38:

?shape = <https://example.org/shape-planning#ObservationOutputShape>, ?property = `bnode('shape-planning-owl2rl-md.ttl', 'b8')`, ?word = <http://www.w3.org/ns/sosa/hasFeatureOfInterest>

- shape(<https://example.org/shape-planning#ObservationOutputShape>, `bnode('shape-planning-owl2rl-md.ttl', 'b8')`)
- path(`bnode('shape-planning-owl2rl-md.ttl', 'b8')`, <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)
- <http://www.w3.org/ns/sosa/hasFeatureOfInterest> \!= [type]
- not incoming(<https://example.org/shape-planning#ObservationOutputShape>)

### incoming(<https://example.org/shape-planning#ObservationInputShape>)

Clause 38, line 34:

?shape = <https://example.org/shape-planning#ObservationInputShape>

- closed(<https://example.org/shape-planning#ObservationInputShape>, true)

### question 2([observed by], subject, [Observation])

Clause 50, line 94:

?short = [observed by], ?where = subject, ?class = [Observation]

- mark([observed by], subject, [Observation])

### mark([observed by], subject, [Observation])

Clause 42, line 59:

?short = [observed by], ?word = [made by sensor], ?class = [Observation]

- input([observed by])
- means([observed by], [made by sensor])
- domain([made by sensor], [Observation])
- class([Observation])

### class([Observation])

Clause 40, line 45:

?property = `bnode('shape-planning-owl2rl-md.ttl', 'b9')`, ?class = [Observation]

- value(`bnode('shape-planning-owl2rl-md.ttl', 'b9')`, [Observation])

### question 2([observed at], subject, [Observation])

Clause 50, line 94:

?short = [observed at], ?where = subject, ?class = [Observation]

- mark([observed at], subject, [Observation])

### mark([observed at], subject, [Observation])

Clause 42, line 59:

?short = [observed at], ?word = <http://www.w3.org/ns/sosa/resultTime>, ?class = [Observation]

- input([observed at])
- means([observed at], <http://www.w3.org/ns/sosa/resultTime>)
- domain(<http://www.w3.org/ns/sosa/resultTime>, [Observation])
- class([Observation])

### question 2(<https://example.org/shape-planning#temperatureCelsius>, subject, [Observation])

Clause 50, line 94:

?short = <https://example.org/shape-planning#temperatureCelsius>, ?where = subject, ?class = [Observation]

- mark(<https://example.org/shape-planning#temperatureCelsius>, subject, [Observation])

### mark(<https://example.org/shape-planning#temperatureCelsius>, subject, [Observation])

Clause 42, line 59:

?short = <https://example.org/shape-planning#temperatureCelsius>, ?word = <http://www.w3.org/ns/sosa/hasSimpleResult>, ?class = [Observation]

- input(<https://example.org/shape-planning#temperatureCelsius>)
- means(<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>)
- domain(<http://www.w3.org/ns/sosa/hasSimpleResult>, [Observation])
- class([Observation])

### question 2([observed feature], subject, [Observation])

Clause 50, line 94:

?short = [observed feature], ?where = subject, ?class = [Observation]

- mark([observed feature], subject, [Observation])

### mark([observed feature], subject, [Observation])

Clause 42, line 59:

?short = [observed feature], ?word = <http://www.w3.org/ns/sosa/hasFeatureOfInterest>, ?class = [Observation]

- input([observed feature])
- means([observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)
- domain(<http://www.w3.org/ns/sosa/hasFeatureOfInterest>, [Observation])
- class([Observation])

### question 2([observed by], value, [Sensor])

Clause 50, line 94:

?short = [observed by], ?where = value, ?class = [Sensor]

- mark([observed by], value, [Sensor])

### mark([observed by], value, [Sensor])

Clause 43, line 66:

?short = [observed by], ?word = [made by sensor], ?class = [Sensor]

- input([observed by])
- means([observed by], [made by sensor])
- range([made by sensor], [Sensor])
- class([Sensor])

### class([Sensor])

Clause 40, line 45:

?property = `bnode('shape-planning-owl2rl-md.ttl', 'b10')`, ?class = [Sensor]

- value(`bnode('shape-planning-owl2rl-md.ttl', 'b10')`, [Sensor])

### question 2([observed feature], value, [FeatureOfInterest])

Clause 50, line 94:

?short = [observed feature], ?where = value, ?class = [FeatureOfInterest]

- mark([observed feature], value, [FeatureOfInterest])

### mark([observed feature], value, [FeatureOfInterest])

Clause 43, line 66:

?short = [observed feature], ?word = <http://www.w3.org/ns/sosa/hasFeatureOfInterest>, ?class = [FeatureOfInterest]

- input([observed feature])
- means([observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)
- range(<http://www.w3.org/ns/sosa/hasFeatureOfInterest>, [FeatureOfInterest])
- class([FeatureOfInterest])

### class([FeatureOfInterest])

Clause 40, line 45:

?property = `bnode('shape-planning-owl2rl-md.ttl', 'b11')`, ?class = [FeatureOfInterest]

- value(`bnode('shape-planning-owl2rl-md.ttl', 'b11')`, [FeatureOfInterest])

### covered([Observation])

Clause 45, line 77:

?short = [observed by], ?where = subject, ?class = [Observation]

- mark([observed by], subject, [Observation])

### covered([Sensor])

Clause 45, line 77:

?short = [observed by], ?where = value, ?class = [Sensor]

- mark([observed by], value, [Sensor])

### covered([FeatureOfInterest])

Clause 45, line 77:

?short = [observed feature], ?where = value, ?class = [FeatureOfInterest]

- mark([observed feature], value, [FeatureOfInterest])

### covered([made by sensor])

Clause 44, line 73:

?short = [observed by], ?word = [made by sensor]

- translate([observed by], [made by sensor])

### covered(<http://www.w3.org/ns/sosa/resultTime>)

Clause 44, line 73:

?short = [observed at], ?word = <http://www.w3.org/ns/sosa/resultTime>

- translate([observed at], <http://www.w3.org/ns/sosa/resultTime>)

### covered(<http://www.w3.org/ns/sosa/hasSimpleResult>)

Clause 44, line 73:

?short = <https://example.org/shape-planning#temperatureCelsius>, ?word = <http://www.w3.org/ns/sosa/hasSimpleResult>

- translate(<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>)

### covered(<http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

Clause 44, line 73:

?short = [observed feature], ?word = <http://www.w3.org/ns/sosa/hasFeatureOfInterest>

- translate([observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

### check 1 holds([observed by], [made by sensor])

Clause 54, line 101:

?short = [observed by], ?word = [made by sensor], ?any = ?A, `List0` = \[[made by sensor]\], `Total0` = 1, ?other = ?B, `List1` = \[[observed by]\], `Total1` = 1, ?a = ?C, ?b = ?D, `List2` = \[\[[observed at], <http://www.w3.org/ns/sosa/resultTime>\], \[[observed by], [made by sensor]\], \[[observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>\], \[<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>\]\], `Total2` = 4, ?c = ?E, `List3` = \[[observed at], [observed by], [observed feature], <https://example.org/shape-planning#temperatureCelsius>\]

- translate([observed by], [made by sensor])
- every ?A for translate([observed by], ?A): \[[made by sensor]\]
- 1 = count(\[[made by sensor]\])
- 1 = 1
- every ?B for translate(?B, [made by sensor]): \[[observed by]\]
- 1 = count(\[[observed by]\])
- 1 = 1
- every \[?C, ?D\] for translate(?C, ?D): \[\[[observed at], <http://www.w3.org/ns/sosa/resultTime>\], \[[observed by], [made by sensor]\], \[[observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>\], \[<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>\]\]
- 4 = count(\[\[[observed at], <http://www.w3.org/ns/sosa/resultTime>\], \[[observed by], [made by sensor]\], \[[observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>\], \[<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>\]\])
- every ?E for input(?E): \[[observed at], [observed by], [observed feature], <https://example.org/shape-planning#temperatureCelsius>\]
- 4 = count(\[[observed at], [observed by], [observed feature], <https://example.org/shape-planning#temperatureCelsius>\])

### check 1 holds([observed at], <http://www.w3.org/ns/sosa/resultTime>)

Clause 54, line 101:

?short = [observed at], ?word = <http://www.w3.org/ns/sosa/resultTime>, ?any = ?A, `List0` = \[<http://www.w3.org/ns/sosa/resultTime>\], `Total0` = 1, ?other = ?B, `List1` = \[[observed at]\], `Total1` = 1, ?a = ?C, ?b = ?D, `List2` = \[\[[observed at], <http://www.w3.org/ns/sosa/resultTime>\], \[[observed by], [made by sensor]\], \[[observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>\], \[<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>\]\], `Total2` = 4, ?c = ?E, `List3` = \[[observed at], [observed by], [observed feature], <https://example.org/shape-planning#temperatureCelsius>\]

- translate([observed at], <http://www.w3.org/ns/sosa/resultTime>)
- every ?A for translate([observed at], ?A): \[<http://www.w3.org/ns/sosa/resultTime>\]
- 1 = count(\[<http://www.w3.org/ns/sosa/resultTime>\])
- 1 = 1
- every ?B for translate(?B, <http://www.w3.org/ns/sosa/resultTime>): \[[observed at]\]
- 1 = count(\[[observed at]\])
- 1 = 1
- every \[?C, ?D\] for translate(?C, ?D): \[\[[observed at], <http://www.w3.org/ns/sosa/resultTime>\], \[[observed by], [made by sensor]\], \[[observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>\], \[<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>\]\]
- 4 = count(\[\[[observed at], <http://www.w3.org/ns/sosa/resultTime>\], \[[observed by], [made by sensor]\], \[[observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>\], \[<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>\]\])
- every ?E for input(?E): \[[observed at], [observed by], [observed feature], <https://example.org/shape-planning#temperatureCelsius>\]
- 4 = count(\[[observed at], [observed by], [observed feature], <https://example.org/shape-planning#temperatureCelsius>\])

### check 1 holds(<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>)

Clause 54, line 101:

?short = <https://example.org/shape-planning#temperatureCelsius>, ?word = <http://www.w3.org/ns/sosa/hasSimpleResult>, ?any = ?A, `List0` = \[<http://www.w3.org/ns/sosa/hasSimpleResult>\], `Total0` = 1, ?other = ?B, `List1` = \[<https://example.org/shape-planning#temperatureCelsius>\], `Total1` = 1, ?a = ?C, ?b = ?D, `List2` = \[\[[observed at], <http://www.w3.org/ns/sosa/resultTime>\], \[[observed by], [made by sensor]\], \[[observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>\], \[<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>\]\], `Total2` = 4, ?c = ?E, `List3` = \[[observed at], [observed by], [observed feature], <https://example.org/shape-planning#temperatureCelsius>\]

- translate(<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>)
- every ?A for translate(<https://example.org/shape-planning#temperatureCelsius>, ?A): \[<http://www.w3.org/ns/sosa/hasSimpleResult>\]
- 1 = count(\[<http://www.w3.org/ns/sosa/hasSimpleResult>\])
- 1 = 1
- every ?B for translate(?B, <http://www.w3.org/ns/sosa/hasSimpleResult>): \[<https://example.org/shape-planning#temperatureCelsius>\]
- 1 = count(\[<https://example.org/shape-planning#temperatureCelsius>\])
- 1 = 1
- every \[?C, ?D\] for translate(?C, ?D): \[\[[observed at], <http://www.w3.org/ns/sosa/resultTime>\], \[[observed by], [made by sensor]\], \[[observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>\], \[<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>\]\]
- 4 = count(\[\[[observed at], <http://www.w3.org/ns/sosa/resultTime>\], \[[observed by], [made by sensor]\], \[[observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>\], \[<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>\]\])
- every ?E for input(?E): \[[observed at], [observed by], [observed feature], <https://example.org/shape-planning#temperatureCelsius>\]
- 4 = count(\[[observed at], [observed by], [observed feature], <https://example.org/shape-planning#temperatureCelsius>\])

### check 1 holds([observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

Clause 54, line 101:

?short = [observed feature], ?word = <http://www.w3.org/ns/sosa/hasFeatureOfInterest>, ?any = ?A, `List0` = \[<http://www.w3.org/ns/sosa/hasFeatureOfInterest>\], `Total0` = 1, ?other = ?B, `List1` = \[[observed feature]\], `Total1` = 1, ?a = ?C, ?b = ?D, `List2` = \[\[[observed at], <http://www.w3.org/ns/sosa/resultTime>\], \[[observed by], [made by sensor]\], \[[observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>\], \[<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>\]\], `Total2` = 4, ?c = ?E, `List3` = \[[observed at], [observed by], [observed feature], <https://example.org/shape-planning#temperatureCelsius>\]

- translate([observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)
- every ?A for translate([observed feature], ?A): \[<http://www.w3.org/ns/sosa/hasFeatureOfInterest>\]
- 1 = count(\[<http://www.w3.org/ns/sosa/hasFeatureOfInterest>\])
- 1 = 1
- every ?B for translate(?B, <http://www.w3.org/ns/sosa/hasFeatureOfInterest>): \[[observed feature]\]
- 1 = count(\[[observed feature]\])
- 1 = 1
- every \[?C, ?D\] for translate(?C, ?D): \[\[[observed at], <http://www.w3.org/ns/sosa/resultTime>\], \[[observed by], [made by sensor]\], \[[observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>\], \[<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>\]\]
- 4 = count(\[\[[observed at], <http://www.w3.org/ns/sosa/resultTime>\], \[[observed by], [made by sensor]\], \[[observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>\], \[<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>\]\])
- every ?E for input(?E): \[[observed at], [observed by], [observed feature], <https://example.org/shape-planning#temperatureCelsius>\]
- 4 = count(\[[observed at], [observed by], [observed feature], <https://example.org/shape-planning#temperatureCelsius>\])

### check 2 holds([observed by], subject, [Observation])

Clause 58, line 107:

?short = [observed by], ?where = subject, ?class = [Observation], ?word = ?F, `List0` = \[[made by sensor]\], `Total0` = 1

- mark([observed by], subject, [Observation])
- every ?F for translate([observed by], ?F): \[[made by sensor]\]
- 1 = count(\[[made by sensor]\])
- 1 = 1
- subject in \[subject, value\]

### check 2 holds([observed at], subject, [Observation])

Clause 58, line 107:

?short = [observed at], ?where = subject, ?class = [Observation], ?word = ?F, `List0` = \[<http://www.w3.org/ns/sosa/resultTime>\], `Total0` = 1

- mark([observed at], subject, [Observation])
- every ?F for translate([observed at], ?F): \[<http://www.w3.org/ns/sosa/resultTime>\]
- 1 = count(\[<http://www.w3.org/ns/sosa/resultTime>\])
- 1 = 1
- subject in \[subject, value\]

### check 2 holds(<https://example.org/shape-planning#temperatureCelsius>, subject, [Observation])

Clause 58, line 107:

?short = <https://example.org/shape-planning#temperatureCelsius>, ?where = subject, ?class = [Observation], ?word = ?F, `List0` = \[<http://www.w3.org/ns/sosa/hasSimpleResult>\], `Total0` = 1

- mark(<https://example.org/shape-planning#temperatureCelsius>, subject, [Observation])
- every ?F for translate(<https://example.org/shape-planning#temperatureCelsius>, ?F): \[<http://www.w3.org/ns/sosa/hasSimpleResult>\]
- 1 = count(\[<http://www.w3.org/ns/sosa/hasSimpleResult>\])
- 1 = 1
- subject in \[subject, value\]

### check 2 holds([observed feature], subject, [Observation])

Clause 58, line 107:

?short = [observed feature], ?where = subject, ?class = [Observation], ?word = ?F, `List0` = \[<http://www.w3.org/ns/sosa/hasFeatureOfInterest>\], `Total0` = 1

- mark([observed feature], subject, [Observation])
- every ?F for translate([observed feature], ?F): \[<http://www.w3.org/ns/sosa/hasFeatureOfInterest>\]
- 1 = count(\[<http://www.w3.org/ns/sosa/hasFeatureOfInterest>\])
- 1 = 1
- subject in \[subject, value\]

### check 2 holds([observed by], value, [Sensor])

Clause 58, line 107:

?short = [observed by], ?where = value, ?class = [Sensor], ?word = ?F, `List0` = \[[made by sensor]\], `Total0` = 1

- mark([observed by], value, [Sensor])
- every ?F for translate([observed by], ?F): \[[made by sensor]\]
- 1 = count(\[[made by sensor]\])
- 1 = 1
- value in \[subject, value\]

### check 2 holds([observed feature], value, [FeatureOfInterest])

Clause 58, line 107:

?short = [observed feature], ?where = value, ?class = [FeatureOfInterest], ?word = ?F, `List0` = \[<http://www.w3.org/ns/sosa/hasFeatureOfInterest>\], `Total0` = 1

- mark([observed feature], value, [FeatureOfInterest])
- every ?F for translate([observed feature], ?F): \[<http://www.w3.org/ns/sosa/hasFeatureOfInterest>\]
- 1 = count(\[<http://www.w3.org/ns/sosa/hasFeatureOfInterest>\])
- 1 = 1
- value in \[subject, value\]

## Derived facts

### question 1(?G, ?H)

- question 1([observed by], [made by sensor])
- question 1([observed at], <http://www.w3.org/ns/sosa/resultTime>)
- question 1(<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>)
- question 1([observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

### translate(?G, ?H)

- translate([observed by], [made by sensor])
- translate([observed at], <http://www.w3.org/ns/sosa/resultTime>)
- translate(<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>)
- translate([observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

### input(?G)

- input([observed by])
- input([observed at])
- input(<https://example.org/shape-planning#temperatureCelsius>)
- input([observed feature])

### wanted(?G)

- wanted([made by sensor])
- wanted(<http://www.w3.org/ns/sosa/resultTime>)
- wanted(<http://www.w3.org/ns/sosa/hasSimpleResult>)
- wanted(<http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

### incoming(?G)

- incoming(<https://example.org/shape-planning#ObservationInputShape>)

### question 2(?G, ?H, ?I)

- question 2([observed by], subject, [Observation])
- question 2([observed at], subject, [Observation])
- question 2(<https://example.org/shape-planning#temperatureCelsius>, subject, [Observation])
- question 2([observed feature], subject, [Observation])
- question 2([observed by], value, [Sensor])
- question 2([observed feature], value, [FeatureOfInterest])

### mark(?G, ?H, ?I)

- mark([observed by], subject, [Observation])
- mark([observed at], subject, [Observation])
- mark(<https://example.org/shape-planning#temperatureCelsius>, subject, [Observation])
- mark([observed feature], subject, [Observation])
- mark([observed by], value, [Sensor])
- mark([observed feature], value, [FeatureOfInterest])

### class(?G)

- class([Observation])
- class([Sensor])
- class([FeatureOfInterest])

### question 3(?G)

No answers.

### lacking(?G)

No answers.

### covered(?G)

- covered([Observation])
- covered([Sensor])
- covered([FeatureOfInterest])
- covered([made by sensor])
- covered(<http://www.w3.org/ns/sosa/resultTime>)
- covered(<http://www.w3.org/ns/sosa/hasSimpleResult>)
- covered(<http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

### check 1 holds(?G, ?H)

- check 1 holds([observed by], [made by sensor])
- check 1 holds([observed at], <http://www.w3.org/ns/sosa/resultTime>)
- check 1 holds(<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>)
- check 1 holds([observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

### check 1 fails(?G, ?H)

No answers.

### check 2 holds(?G, ?H, ?I)

- check 2 holds([observed by], subject, [Observation])
- check 2 holds([observed at], subject, [Observation])
- check 2 holds(<https://example.org/shape-planning#temperatureCelsius>, subject, [Observation])
- check 2 holds([observed feature], subject, [Observation])
- check 2 holds([observed by], value, [Sensor])
- check 2 holds([observed feature], value, [FeatureOfInterest])

### check 2 fails(?G, ?H, ?I)

No answers.

## Calls

### question 1(?A, ?B)

- question 1([observed by], [made by sensor])
- question 1([observed at], <http://www.w3.org/ns/sosa/resultTime>)
- question 1(<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>)
- question 1([observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

### translate(?C, ?D)

- translate([observed by], [made by sensor])
- translate([observed at], <http://www.w3.org/ns/sosa/resultTime>)
- translate(<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>)
- translate([observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

### input(?E)

- input([observed by])
- input([observed at])
- input(<https://example.org/shape-planning#temperatureCelsius>)
- input([observed feature])

### wanted([made by sensor])

Yes.

### wanted(<http://www.w3.org/ns/sosa/resultTime>)

Yes.

### wanted(<http://www.w3.org/ns/sosa/hasSimpleResult>)

Yes.

### wanted(<http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

Yes.

### incoming(<https://example.org/shape-planning#ObservationInputShape>)

Yes.

### incoming(<https://example.org/shape-planning#ObservationOutputShape>)

No.

### question 2(?F, ?G, ?H)

- question 2([observed by], subject, [Observation])
- question 2([observed at], subject, [Observation])
- question 2(<https://example.org/shape-planning#temperatureCelsius>, subject, [Observation])
- question 2([observed feature], subject, [Observation])
- question 2([observed by], value, [Sensor])
- question 2([observed feature], value, [FeatureOfInterest])

### mark(?I, ?J, ?K)

- mark([observed by], subject, [Observation])
- mark([observed at], subject, [Observation])
- mark(<https://example.org/shape-planning#temperatureCelsius>, subject, [Observation])
- mark([observed feature], subject, [Observation])
- mark([observed by], value, [Sensor])
- mark([observed feature], value, [FeatureOfInterest])

### class([Observation])

Yes.

### class([Sensor])

Yes.

### class([FeatureOfInterest])

Yes.

### question 3(?L)

No answers.

### lacking(?M)

No answers.

### wanted(?N)

- wanted([made by sensor])
- wanted(<http://www.w3.org/ns/sosa/resultTime>)
- wanted(<http://www.w3.org/ns/sosa/hasSimpleResult>)
- wanted(<http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

### covered([made by sensor])

Yes.

### covered(<http://www.w3.org/ns/sosa/resultTime>)

Yes.

### covered(<http://www.w3.org/ns/sosa/hasSimpleResult>)

Yes.

### covered(<http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

Yes.

### class(?O)

- class([Observation])
- class([Sensor])
- class([FeatureOfInterest])

### covered([Observation])

Yes.

### covered([Sensor])

Yes.

### covered([FeatureOfInterest])

Yes.

### check 1 holds(?P, ?Q)

- check 1 holds([observed by], [made by sensor])
- check 1 holds([observed at], <http://www.w3.org/ns/sosa/resultTime>)
- check 1 holds(<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>)
- check 1 holds([observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

### translate([observed by], ?R)

- translate([observed by], [made by sensor])

### md:count(\[[made by sensor]\], ?S)

- md:count(\[[made by sensor]\], 1)

### translate(?T, [made by sensor])

- translate([observed by], [made by sensor])

### md:count(\[[observed by]\], ?U)

- md:count(\[[observed by]\], 1)

### md:count(\[\[[observed at], <http://www.w3.org/ns/sosa/resultTime>\], \[[observed by], [made by sensor]\], \[[observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>\], \[<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>\]\], ?V)

- md:count(\[\[[observed at], <http://www.w3.org/ns/sosa/resultTime>\], \[[observed by], [made by sensor]\], \[[observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>\], \[<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>\]\], 4)

### md:count(\[[observed at], [observed by], [observed feature], <https://example.org/shape-planning#temperatureCelsius>\], 4)

Yes.

### translate([observed at], ?R)

- translate([observed at], <http://www.w3.org/ns/sosa/resultTime>)

### md:count(\[<http://www.w3.org/ns/sosa/resultTime>\], ?S)

- md:count(\[<http://www.w3.org/ns/sosa/resultTime>\], 1)

### translate(?T, <http://www.w3.org/ns/sosa/resultTime>)

- translate([observed at], <http://www.w3.org/ns/sosa/resultTime>)

### md:count(\[[observed at]\], ?U)

- md:count(\[[observed at]\], 1)

### translate(<https://example.org/shape-planning#temperatureCelsius>, ?R)

- translate(<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>)

### md:count(\[<http://www.w3.org/ns/sosa/hasSimpleResult>\], ?S)

- md:count(\[<http://www.w3.org/ns/sosa/hasSimpleResult>\], 1)

### translate(?T, <http://www.w3.org/ns/sosa/hasSimpleResult>)

- translate(<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>)

### md:count(\[<https://example.org/shape-planning#temperatureCelsius>\], ?U)

- md:count(\[<https://example.org/shape-planning#temperatureCelsius>\], 1)

### translate([observed feature], ?R)

- translate([observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

### md:count(\[<http://www.w3.org/ns/sosa/hasFeatureOfInterest>\], ?S)

- md:count(\[<http://www.w3.org/ns/sosa/hasFeatureOfInterest>\], 1)

### translate(?T, <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

- translate([observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

### md:count(\[[observed feature]\], ?U)

- md:count(\[[observed feature]\], 1)

### check 1 fails(?W, ?X)

No answers.

### check 1 holds([observed by], [made by sensor])

Yes.

### check 1 holds([observed at], <http://www.w3.org/ns/sosa/resultTime>)

Yes.

### check 1 holds(<https://example.org/shape-planning#temperatureCelsius>, <http://www.w3.org/ns/sosa/hasSimpleResult>)

Yes.

### check 1 holds([observed feature], <http://www.w3.org/ns/sosa/hasFeatureOfInterest>)

Yes.

### check 2 holds(?Y, ?Z, ?A1)

- check 2 holds([observed by], subject, [Observation])
- check 2 holds([observed at], subject, [Observation])
- check 2 holds(<https://example.org/shape-planning#temperatureCelsius>, subject, [Observation])
- check 2 holds([observed feature], subject, [Observation])
- check 2 holds([observed by], value, [Sensor])
- check 2 holds([observed feature], value, [FeatureOfInterest])

### md:in(subject, \[subject, value\])

Yes.

### md:list(\[subject, value\])

Yes.

### md:member(subject, \[subject, value\])

Yes.

### md:member(subject, \[value\])

No.

### md:member(subject, "\[\]")

No.

### md:in(value, \[subject, value\])

Yes.

### md:member(value, \[subject, value\])

Yes.

### md:member(value, \[value\])

Yes.

### md:member(value, "\[\]")

No.

### check 2 fails(?B1, ?C1, ?D1)

No answers.

### check 2 holds([observed by], subject, [Observation])

Yes.

### check 2 holds([observed at], subject, [Observation])

Yes.

### check 2 holds(<https://example.org/shape-planning#temperatureCelsius>, subject, [Observation])

Yes.

### check 2 holds([observed feature], subject, [Observation])

Yes.

### check 2 holds([observed by], value, [Sensor])

Yes.

### check 2 holds([observed feature], value, [FeatureOfInterest])

Yes.

### translate([observed by], [made by sensor])

Yes.

### mark([observed by], value, [Sensor])

Yes.

### mark([observed feature], value, [FeatureOfInterest])

Yes.

### mark([observed at], subject, [Observation])

Yes.

### mark([observed at], subject, [FeatureOfInterest])

No.

### mark([observed at], value, [FeatureOfInterest])

No.

### lacking([observed at])

No.

### lacking([type])

No.

### lacking([Sensor])

No.

### lacking([made by sensor])

No.

[observed by]: https://example.org/shape-planning#observedBy
[made by sensor]: http://www.w3.org/ns/sosa/madeBySensor
[observed at]: https://example.org/shape-planning#observedAt
[observed feature]: https://example.org/shape-planning#observedFeature
[Observation]: http://www.w3.org/ns/sosa/Observation
[Sensor]: http://www.w3.org/ns/sosa/Sensor
[FeatureOfInterest]: http://www.w3.org/ns/sosa/FeatureOfInterest
[type]: http://www.w3.org/1999/02/22-rdf-syntax-ns#type
