# Proof in Logic Markdown

## Answers

### mayUse(?person, ?machine)

- mayUse([Alice], [laser cutter])
- mayUse([Carol], [laser cutter])

### mayNotUse(?person, ?machine)

- mayNotUse([Bob], [laser cutter])
- mayNotUse([Dave], [laser cutter])
- mayNotUse([Erin], [laser cutter])

### unused(?number, ?reason)

- unused(5, changed after it was signed)
- unused(6, signed with a key that nobody else has checked)
- unused(4, not meant for access to machines)

## Check results

### mayUse(?person, ?machine)

- [x] mayUse([Alice], [laser cutter])
- [x] mayUse([Carol], [laser cutter])

### accepted(?message, ?statement)

- [x] accepted(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [trained on])
- [x] accepted(<urn:eyemind:message-log:packages-md.trig#message3/payload>, [trained on])
- [x] accepted(<urn:eyemind:message-log:packages-md.trig#message4/payload>, [trained on])
- [x] accepted(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [booked])
- [x] accepted(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [trained on])

### mayNotUse(?person, ?machine)

- [x] mayNotUse([Bob], [laser cutter])
- [x] mayNotUse([Dave], [laser cutter])
- [x] mayNotUse([Erin], [laser cutter])

### trainedOn(?person, ?machine, ?message)

- [x] trainedOn([Alice], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message1/payload>)
- [x] trainedOn([Carol], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message2/payload>)
- [x] trainedOn([Bob], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message4/payload>)
- [x] trainedOn([Dave], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message5/payload>)
- [x] trainedOn([Erin], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message6/payload>)

### unused(?number, ?reason)

- [x] unused(5, changed after it was signed)
- [x] unused(6, signed with a key that nobody else has checked)
- [x] unused(4, not meant for access to machines)

## Steps

### question 1([Alice], [laser cutter])

Clause 75, line 140:

?person = [Alice], ?machine = [laser cutter]

- mayUse([Alice], [laser cutter])

### mayUse([Alice], [laser cutter])

Clause 69, line 98:

?person = [Alice], ?machine = [laser cutter], ?booking = <urn:eyemind:message-log:packages-md.trig#message7/payload>, ?course = <urn:eyemind:message-log:packages-md.trig#message1/payload>

- booked([Alice], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message7/payload>)
- accepted(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [booked])
- trainedOn([Alice], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message1/payload>)
- accepted(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [trained on])
- meantFor(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [machine access])

### accepted(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [booked])

Clause 67, line 88:

?message = <urn:eyemind:message-log:packages-md.trig#message7/payload>, ?party = [desk], ?statement = [booked]

- signer(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [desk])
- mayState([desk], [booked])

### signer(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [desk])

Clause 65, line 74:

?message = <urn:eyemind:message-log:packages-md.trig#message7/payload>, ?key = <https://example.org/workshop#deskKey>, ?party = [desk]

- signed(<urn:eyemind:message-log:packages-md.trig#message7/payload>, <https://example.org/workshop#deskKey>)
- holder(<https://example.org/workshop#deskKey>, [desk])

### accepted(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [trained on])

Clause 67, line 88:

?message = <urn:eyemind:message-log:packages-md.trig#message1/payload>, ?party = [training office], ?statement = [trained on]

- signer(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [training office])
- mayState([training office], [trained on])

### signer(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [training office])

Clause 65, line 74:

?message = <urn:eyemind:message-log:packages-md.trig#message1/payload>, ?key = <https://example.org/workshop#trainingKey>, ?party = [training office]

- signed(<urn:eyemind:message-log:packages-md.trig#message1/payload>, <https://example.org/workshop#trainingKey>)
- holder(<https://example.org/workshop#trainingKey>, [training office])

### meantFor(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [machine access])

Clause 68, line 93:

?it = `bnode('packages-md.trig#message1', 'message')`, ?message = <urn:eyemind:message-log:packages-md.trig#message1/payload>, ?purpose = [machine access]

- itself(`bnode('packages-md.trig#message1', 'message')`, <urn:eyemind:message-log:packages-md.trig#message1/payload>)
- purpose(`bnode('packages-md.trig#message1', 'message')`, [machine access], <urn:eyemind:message-log:packages-md.trig#message1/payload>)

### question 1([Carol], [laser cutter])

Clause 75, line 140:

?person = [Carol], ?machine = [laser cutter]

- mayUse([Carol], [laser cutter])

### mayUse([Carol], [laser cutter])

Clause 69, line 98:

?person = [Carol], ?machine = [laser cutter], ?booking = <urn:eyemind:message-log:packages-md.trig#message7/payload>, ?course = <urn:eyemind:message-log:packages-md.trig#message2/payload>

- booked([Carol], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message7/payload>)
- accepted(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [booked])
- trainedOn([Carol], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message2/payload>)
- accepted(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [trained on])
- meantFor(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [machine access])

### accepted(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [trained on])

Clause 67, line 88:

?message = <urn:eyemind:message-log:packages-md.trig#message2/payload>, ?party = [partner school], ?statement = [trained on]

- signer(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [partner school])
- mayState([partner school], [trained on])

### signer(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [partner school])

Clause 66, line 79:

?message = <urn:eyemind:message-log:packages-md.trig#message2/payload>, ?key = <https://example.org/workshop#schoolKey>, ?party = [partner school], ?report = <urn:eyemind:message-log:packages-md.trig#message3/payload>, ?it = `bnode('packages-md.trig#message3', 'checked')`, ?checker = [manager]

- unchecked(<urn:eyemind:message-log:packages-md.trig#message2/payload>, <https://example.org/workshop#schoolKey>)
- holder(<https://example.org/workshop#schoolKey>, [partner school])
- about(<urn:eyemind:message-log:packages-md.trig#message3/payload>, `bnode('packages-md.trig#message3', 'checked')`, <urn:eyemind:message-log:packages-md.trig#message2/payload>)
- reportedKey(`bnode('packages-md.trig#message3', 'checked')`, <https://example.org/workshop#schoolKey>, <urn:eyemind:message-log:packages-md.trig#message3/payload>)
- signer(<urn:eyemind:message-log:packages-md.trig#message3/payload>, [manager])
- mayCheck([manager])

### about(<urn:eyemind:message-log:packages-md.trig#message3/payload>, `bnode('packages-md.trig#message3', 'checked')`, <urn:eyemind:message-log:packages-md.trig#message2/payload>)

Clause 63, line 61:

?it = `bnode('packages-md.trig#message3', 'checked')`, ?digest = 2b6a5ac0642b03c815fe1f086f734d820a83b44d3ccedec095a0360e65e8a04e, ?report = <urn:eyemind:message-log:packages-md.trig#message3/payload>, ?message = <urn:eyemind:message-log:packages-md.trig#message2/payload>

- reportedDigest(`bnode('packages-md.trig#message3', 'checked')`, 2b6a5ac0642b03c815fe1f086f734d820a83b44d3ccedec095a0360e65e8a04e, <urn:eyemind:message-log:packages-md.trig#message3/payload>)
- digest(<urn:eyemind:message-log:packages-md.trig#message2/payload>, 2b6a5ac0642b03c815fe1f086f734d820a83b44d3ccedec095a0360e65e8a04e)

### signer(<urn:eyemind:message-log:packages-md.trig#message3/payload>, [manager])

Clause 65, line 74:

?message = <urn:eyemind:message-log:packages-md.trig#message3/payload>, ?key = <https://example.org/workshop#managerKey>, ?party = [manager]

- signed(<urn:eyemind:message-log:packages-md.trig#message3/payload>, <https://example.org/workshop#managerKey>)
- holder(<https://example.org/workshop#managerKey>, [manager])

### meantFor(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [machine access])

Clause 68, line 93:

?it = `bnode('packages-md.trig#message2', 'message')`, ?message = <urn:eyemind:message-log:packages-md.trig#message2/payload>, ?purpose = [machine access]

- itself(`bnode('packages-md.trig#message2', 'message')`, <urn:eyemind:message-log:packages-md.trig#message2/payload>)
- purpose(`bnode('packages-md.trig#message2', 'message')`, [machine access], <urn:eyemind:message-log:packages-md.trig#message2/payload>)

### accepted(<urn:eyemind:message-log:packages-md.trig#message3/payload>, [trained on])

Clause 67, line 88:

?message = <urn:eyemind:message-log:packages-md.trig#message3/payload>, ?party = [manager], ?statement = [trained on]

- signer(<urn:eyemind:message-log:packages-md.trig#message3/payload>, [manager])
- mayState([manager], [trained on])

### accepted(<urn:eyemind:message-log:packages-md.trig#message4/payload>, [trained on])

Clause 67, line 88:

?message = <urn:eyemind:message-log:packages-md.trig#message4/payload>, ?party = [training office], ?statement = [trained on]

- signer(<urn:eyemind:message-log:packages-md.trig#message4/payload>, [training office])
- mayState([training office], [trained on])

### signer(<urn:eyemind:message-log:packages-md.trig#message4/payload>, [training office])

Clause 65, line 74:

?message = <urn:eyemind:message-log:packages-md.trig#message4/payload>, ?key = <https://example.org/workshop#trainingKey>, ?party = [training office]

- signed(<urn:eyemind:message-log:packages-md.trig#message4/payload>, <https://example.org/workshop#trainingKey>)
- holder(<https://example.org/workshop#trainingKey>, [training office])

### meantFor(<urn:eyemind:message-log:packages-md.trig#message4/payload>, <https://example.org/workshop#statistics>)

Clause 68, line 93:

?it = `bnode('packages-md.trig#message4', 'message')`, ?message = <urn:eyemind:message-log:packages-md.trig#message4/payload>, ?purpose = <https://example.org/workshop#statistics>

- itself(`bnode('packages-md.trig#message4', 'message')`, <urn:eyemind:message-log:packages-md.trig#message4/payload>)
- purpose(`bnode('packages-md.trig#message4', 'message')`, <https://example.org/workshop#statistics>, <urn:eyemind:message-log:packages-md.trig#message4/payload>)

### meantFor(<urn:eyemind:message-log:packages-md.trig#message5/payload>, [machine access])

Clause 68, line 93:

?it = `bnode('packages-md.trig#message5', 'message')`, ?message = <urn:eyemind:message-log:packages-md.trig#message5/payload>, ?purpose = [machine access]

- itself(`bnode('packages-md.trig#message5', 'message')`, <urn:eyemind:message-log:packages-md.trig#message5/payload>)
- purpose(`bnode('packages-md.trig#message5', 'message')`, [machine access], <urn:eyemind:message-log:packages-md.trig#message5/payload>)

### meantFor(<urn:eyemind:message-log:packages-md.trig#message6/payload>, [machine access])

Clause 68, line 93:

?it = `bnode('packages-md.trig#message6', 'message')`, ?message = <urn:eyemind:message-log:packages-md.trig#message6/payload>, ?purpose = [machine access]

- itself(`bnode('packages-md.trig#message6', 'message')`, <urn:eyemind:message-log:packages-md.trig#message6/payload>)
- purpose(`bnode('packages-md.trig#message6', 'message')`, [machine access], <urn:eyemind:message-log:packages-md.trig#message6/payload>)

### about(<urn:eyemind:message-log:packages-md.trig#message1/payload>, `bnode('packages-md.trig#message1', 'message')`, <urn:eyemind:message-log:packages-md.trig#message1/payload>)

Clause 64, line 66:

?it = `bnode('packages-md.trig#message1', 'message')`, ?report = <urn:eyemind:message-log:packages-md.trig#message1/payload>

- itself(`bnode('packages-md.trig#message1', 'message')`, <urn:eyemind:message-log:packages-md.trig#message1/payload>)

### about(<urn:eyemind:message-log:packages-md.trig#message2/payload>, `bnode('packages-md.trig#message2', 'message')`, <urn:eyemind:message-log:packages-md.trig#message2/payload>)

Clause 64, line 66:

?it = `bnode('packages-md.trig#message2', 'message')`, ?report = <urn:eyemind:message-log:packages-md.trig#message2/payload>

- itself(`bnode('packages-md.trig#message2', 'message')`, <urn:eyemind:message-log:packages-md.trig#message2/payload>)

### about(<urn:eyemind:message-log:packages-md.trig#message4/payload>, `bnode('packages-md.trig#message4', 'message')`, <urn:eyemind:message-log:packages-md.trig#message4/payload>)

Clause 64, line 66:

?it = `bnode('packages-md.trig#message4', 'message')`, ?report = <urn:eyemind:message-log:packages-md.trig#message4/payload>

- itself(`bnode('packages-md.trig#message4', 'message')`, <urn:eyemind:message-log:packages-md.trig#message4/payload>)

### about(<urn:eyemind:message-log:packages-md.trig#message5/payload>, `bnode('packages-md.trig#message5', 'message')`, <urn:eyemind:message-log:packages-md.trig#message5/payload>)

Clause 64, line 66:

?it = `bnode('packages-md.trig#message5', 'message')`, ?report = <urn:eyemind:message-log:packages-md.trig#message5/payload>

- itself(`bnode('packages-md.trig#message5', 'message')`, <urn:eyemind:message-log:packages-md.trig#message5/payload>)

### about(<urn:eyemind:message-log:packages-md.trig#message6/payload>, `bnode('packages-md.trig#message6', 'message')`, <urn:eyemind:message-log:packages-md.trig#message6/payload>)

Clause 64, line 66:

?it = `bnode('packages-md.trig#message6', 'message')`, ?report = <urn:eyemind:message-log:packages-md.trig#message6/payload>

- itself(`bnode('packages-md.trig#message6', 'message')`, <urn:eyemind:message-log:packages-md.trig#message6/payload>)

### question 2([Bob], [laser cutter])

Clause 77, line 141:

?person = [Bob], ?machine = [laser cutter]

- mayNotUse([Bob], [laser cutter])

### mayNotUse([Bob], [laser cutter])

Clause 70, line 106:

?person = [Bob], ?machine = [laser cutter], ?booking = <urn:eyemind:message-log:packages-md.trig#message7/payload>

- booked([Bob], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message7/payload>)
- accepted(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [booked])
- not mayUse([Bob], [laser cutter])

### question 2([Dave], [laser cutter])

Clause 77, line 141:

?person = [Dave], ?machine = [laser cutter]

- mayNotUse([Dave], [laser cutter])

### mayNotUse([Dave], [laser cutter])

Clause 70, line 106:

?person = [Dave], ?machine = [laser cutter], ?booking = <urn:eyemind:message-log:packages-md.trig#message7/payload>

- booked([Dave], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message7/payload>)
- accepted(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [booked])
- not mayUse([Dave], [laser cutter])

### question 2([Erin], [laser cutter])

Clause 77, line 141:

?person = [Erin], ?machine = [laser cutter]

- mayNotUse([Erin], [laser cutter])

### mayNotUse([Erin], [laser cutter])

Clause 70, line 106:

?person = [Erin], ?machine = [laser cutter], ?booking = <urn:eyemind:message-log:packages-md.trig#message7/payload>

- booked([Erin], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message7/payload>)
- accepted(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [booked])
- not mayUse([Erin], [laser cutter])

### question 3(5, changed after it was signed)

Clause 79, line 142:

?number = 5, ?reason = changed after it was signed

- unused(5, changed after it was signed)

### unused(5, changed after it was signed)

Clause 72, line 120:

?message = <urn:eyemind:message-log:packages-md.trig#message5/payload>, ?number = 5, ?key = <https://example.org/workshop#trainingKey>

- course(<urn:eyemind:message-log:packages-md.trig#message5/payload>, 5)
- broken(<urn:eyemind:message-log:packages-md.trig#message5/payload>, <https://example.org/workshop#trainingKey>)
- not accepted(<urn:eyemind:message-log:packages-md.trig#message5/payload>, [trained on])

### course(<urn:eyemind:message-log:packages-md.trig#message5/payload>, 5)

Clause 71, line 114:

?person = [Dave], ?machine = [laser cutter], ?message = <urn:eyemind:message-log:packages-md.trig#message5/payload>, ?envelope = <urn:eyemind:message-log:packages-md.trig#message5>, ?number = 5

- trainedOn([Dave], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message5/payload>)
- payload(<urn:eyemind:message-log:packages-md.trig#message5>, <urn:eyemind:message-log:packages-md.trig#message5/payload>)
- number(<urn:eyemind:message-log:packages-md.trig#message5>, 5)

### question 3(6, signed with a key that nobody else has checked)

Clause 79, line 142:

?number = 6, ?reason = signed with a key that nobody else has checked

- unused(6, signed with a key that nobody else has checked)

### unused(6, signed with a key that nobody else has checked)

Clause 73, line 126:

?message = <urn:eyemind:message-log:packages-md.trig#message6/payload>, ?number = 6, ?key = <https://example.org/workshop#oldManagerKey>

- course(<urn:eyemind:message-log:packages-md.trig#message6/payload>, 6)
- unchecked(<urn:eyemind:message-log:packages-md.trig#message6/payload>, <https://example.org/workshop#oldManagerKey>)
- not accepted(<urn:eyemind:message-log:packages-md.trig#message6/payload>, [trained on])

### course(<urn:eyemind:message-log:packages-md.trig#message6/payload>, 6)

Clause 71, line 114:

?person = [Erin], ?machine = [laser cutter], ?message = <urn:eyemind:message-log:packages-md.trig#message6/payload>, ?envelope = <urn:eyemind:message-log:packages-md.trig#message6>, ?number = 6

- trainedOn([Erin], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message6/payload>)
- payload(<urn:eyemind:message-log:packages-md.trig#message6>, <urn:eyemind:message-log:packages-md.trig#message6/payload>)
- number(<urn:eyemind:message-log:packages-md.trig#message6>, 6)

### question 3(4, not meant for access to machines)

Clause 79, line 142:

?number = 4, ?reason = not meant for access to machines

- unused(4, not meant for access to machines)

### unused(4, not meant for access to machines)

Clause 74, line 132:

?message = <urn:eyemind:message-log:packages-md.trig#message4/payload>, ?number = 4

- course(<urn:eyemind:message-log:packages-md.trig#message4/payload>, 4)
- accepted(<urn:eyemind:message-log:packages-md.trig#message4/payload>, [trained on])
- not meantFor(<urn:eyemind:message-log:packages-md.trig#message4/payload>, [machine access])

### course(<urn:eyemind:message-log:packages-md.trig#message4/payload>, 4)

Clause 71, line 114:

?person = [Bob], ?machine = [laser cutter], ?message = <urn:eyemind:message-log:packages-md.trig#message4/payload>, ?envelope = <urn:eyemind:message-log:packages-md.trig#message4>, ?number = 4

- trainedOn([Bob], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message4/payload>)
- payload(<urn:eyemind:message-log:packages-md.trig#message4>, <urn:eyemind:message-log:packages-md.trig#message4/payload>)
- number(<urn:eyemind:message-log:packages-md.trig#message4>, 4)

### course(<urn:eyemind:message-log:packages-md.trig#message1/payload>, 1)

Clause 71, line 114:

?person = [Alice], ?machine = [laser cutter], ?message = <urn:eyemind:message-log:packages-md.trig#message1/payload>, ?envelope = <urn:eyemind:message-log:packages-md.trig#message1>, ?number = 1

- trainedOn([Alice], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message1/payload>)
- payload(<urn:eyemind:message-log:packages-md.trig#message1>, <urn:eyemind:message-log:packages-md.trig#message1/payload>)
- number(<urn:eyemind:message-log:packages-md.trig#message1>, 1)

### course(<urn:eyemind:message-log:packages-md.trig#message2/payload>, 2)

Clause 71, line 114:

?person = [Carol], ?machine = [laser cutter], ?message = <urn:eyemind:message-log:packages-md.trig#message2/payload>, ?envelope = <urn:eyemind:message-log:packages-md.trig#message2>, ?number = 2

- trainedOn([Carol], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message2/payload>)
- payload(<urn:eyemind:message-log:packages-md.trig#message2>, <urn:eyemind:message-log:packages-md.trig#message2/payload>)
- number(<urn:eyemind:message-log:packages-md.trig#message2>, 2)

### check 1 holds([Alice], [laser cutter])

Clause 81, line 148:

?person = [Alice], ?machine = [laser cutter], ?message = <urn:eyemind:message-log:packages-md.trig#message1/payload>, ?number = 1, ?reason = ?A, `List0` = "\[\]", `Total0` = 0

- mayUse([Alice], [laser cutter])
- trainedOn([Alice], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message1/payload>)
- course(<urn:eyemind:message-log:packages-md.trig#message1/payload>, 1)
- every ?A for unused(1, ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds([Carol], [laser cutter])

Clause 81, line 148:

?person = [Carol], ?machine = [laser cutter], ?message = <urn:eyemind:message-log:packages-md.trig#message2/payload>, ?number = 2, ?reason = ?A, `List0` = "\[\]", `Total0` = 0

- mayUse([Carol], [laser cutter])
- trainedOn([Carol], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message2/payload>)
- course(<urn:eyemind:message-log:packages-md.trig#message2/payload>, 2)
- every ?A for unused(2, ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [trained on])

Clause 85, line 156:

?message = <urn:eyemind:message-log:packages-md.trig#message1/payload>, ?statement = [trained on], ?key = ?B, `List0` = "\[\]", `Total0` = 0

- accepted(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [trained on])
- every ?B for broken(<urn:eyemind:message-log:packages-md.trig#message1/payload>, ?B): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(<urn:eyemind:message-log:packages-md.trig#message3/payload>, [trained on])

Clause 85, line 156:

?message = <urn:eyemind:message-log:packages-md.trig#message3/payload>, ?statement = [trained on], ?key = ?B, `List0` = "\[\]", `Total0` = 0

- accepted(<urn:eyemind:message-log:packages-md.trig#message3/payload>, [trained on])
- every ?B for broken(<urn:eyemind:message-log:packages-md.trig#message3/payload>, ?B): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(<urn:eyemind:message-log:packages-md.trig#message4/payload>, [trained on])

Clause 85, line 156:

?message = <urn:eyemind:message-log:packages-md.trig#message4/payload>, ?statement = [trained on], ?key = ?B, `List0` = "\[\]", `Total0` = 0

- accepted(<urn:eyemind:message-log:packages-md.trig#message4/payload>, [trained on])
- every ?B for broken(<urn:eyemind:message-log:packages-md.trig#message4/payload>, ?B): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [booked])

Clause 85, line 156:

?message = <urn:eyemind:message-log:packages-md.trig#message7/payload>, ?statement = [booked], ?key = ?B, `List0` = "\[\]", `Total0` = 0

- accepted(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [booked])
- every ?B for broken(<urn:eyemind:message-log:packages-md.trig#message7/payload>, ?B): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [trained on])

Clause 85, line 156:

?message = <urn:eyemind:message-log:packages-md.trig#message2/payload>, ?statement = [trained on], ?key = ?B, `List0` = "\[\]", `Total0` = 0

- accepted(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [trained on])
- every ?B for broken(<urn:eyemind:message-log:packages-md.trig#message2/payload>, ?B): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds([Bob], [laser cutter])

Clause 89, line 162:

?person = [Bob], ?machine = [laser cutter], ?message = <urn:eyemind:message-log:packages-md.trig#message7/payload>, `List0` = "\[\]", `Total0` = 0

- mayNotUse([Bob], [laser cutter])
- booked([Bob], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message7/payload>)
- every "\[\]" for mayUse([Bob], [laser cutter]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds([Dave], [laser cutter])

Clause 89, line 162:

?person = [Dave], ?machine = [laser cutter], ?message = <urn:eyemind:message-log:packages-md.trig#message7/payload>, `List0` = "\[\]", `Total0` = 0

- mayNotUse([Dave], [laser cutter])
- booked([Dave], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message7/payload>)
- every "\[\]" for mayUse([Dave], [laser cutter]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds([Erin], [laser cutter])

Clause 89, line 162:

?person = [Erin], ?machine = [laser cutter], ?message = <urn:eyemind:message-log:packages-md.trig#message7/payload>, `List0` = "\[\]", `Total0` = 0

- mayNotUse([Erin], [laser cutter])
- booked([Erin], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message7/payload>)
- every "\[\]" for mayUse([Erin], [laser cutter]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 4 holds([Alice], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message1/payload>)

Clause 93, line 169:

?person = [Alice], ?machine = [laser cutter], ?message = <urn:eyemind:message-log:packages-md.trig#message1/payload>, ?envelope = <urn:eyemind:message-log:packages-md.trig#message1>, ?number = 1, `List0` = \["\[\]"\], `Total0` = 1, ?it = ?C, `List1` = \[`bnode('packages-md.trig#message1', 'message')`\], `Total1` = 1, ?reason = ?D, `List2` = "\[\]", `Total2` = 0

- trainedOn([Alice], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message1/payload>)
- payload(<urn:eyemind:message-log:packages-md.trig#message1>, <urn:eyemind:message-log:packages-md.trig#message1/payload>)
- number(<urn:eyemind:message-log:packages-md.trig#message1>, 1)
- every "\[\]" for accepted(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [trained on]): \["\[\]"\]
- 1 = count(\["\[\]"\])
- every ?C for itself(?C, <urn:eyemind:message-log:packages-md.trig#message1/payload>), purpose(?C, [machine access], <urn:eyemind:message-log:packages-md.trig#message1/payload>): \[`bnode('packages-md.trig#message1', 'message')`\]
- 1 = count(\[`bnode('packages-md.trig#message1', 'message')`\])
- every ?D for unused(1, ?D): \[\]
- 0 = count(\[\])
- 1 \* 1 + 0 = 1

### check 4 holds([Carol], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message2/payload>)

Clause 93, line 169:

?person = [Carol], ?machine = [laser cutter], ?message = <urn:eyemind:message-log:packages-md.trig#message2/payload>, ?envelope = <urn:eyemind:message-log:packages-md.trig#message2>, ?number = 2, `List0` = \["\[\]"\], `Total0` = 1, ?it = ?C, `List1` = \[`bnode('packages-md.trig#message2', 'message')`\], `Total1` = 1, ?reason = ?D, `List2` = "\[\]", `Total2` = 0

- trainedOn([Carol], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message2/payload>)
- payload(<urn:eyemind:message-log:packages-md.trig#message2>, <urn:eyemind:message-log:packages-md.trig#message2/payload>)
- number(<urn:eyemind:message-log:packages-md.trig#message2>, 2)
- every "\[\]" for accepted(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [trained on]): \["\[\]"\]
- 1 = count(\["\[\]"\])
- every ?C for itself(?C, <urn:eyemind:message-log:packages-md.trig#message2/payload>), purpose(?C, [machine access], <urn:eyemind:message-log:packages-md.trig#message2/payload>): \[`bnode('packages-md.trig#message2', 'message')`\]
- 1 = count(\[`bnode('packages-md.trig#message2', 'message')`\])
- every ?D for unused(2, ?D): \[\]
- 0 = count(\[\])
- 1 \* 1 + 0 = 1

### check 4 holds([Bob], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message4/payload>)

Clause 93, line 169:

?person = [Bob], ?machine = [laser cutter], ?message = <urn:eyemind:message-log:packages-md.trig#message4/payload>, ?envelope = <urn:eyemind:message-log:packages-md.trig#message4>, ?number = 4, `List0` = \["\[\]"\], `Total0` = 1, ?it = ?C, `List1` = "\[\]", `Total1` = 0, ?reason = ?D, `List2` = \[not meant for access to machines\], `Total2` = 1

- trainedOn([Bob], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message4/payload>)
- payload(<urn:eyemind:message-log:packages-md.trig#message4>, <urn:eyemind:message-log:packages-md.trig#message4/payload>)
- number(<urn:eyemind:message-log:packages-md.trig#message4>, 4)
- every "\[\]" for accepted(<urn:eyemind:message-log:packages-md.trig#message4/payload>, [trained on]): \["\[\]"\]
- 1 = count(\["\[\]"\])
- every ?C for itself(?C, <urn:eyemind:message-log:packages-md.trig#message4/payload>), purpose(?C, [machine access], <urn:eyemind:message-log:packages-md.trig#message4/payload>): \[\]
- 0 = count(\[\])
- every ?D for unused(4, ?D): \[not meant for access to machines\]
- 1 = count(\[not meant for access to machines\])
- 1 \* 0 + 1 = 1

### check 4 holds([Dave], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message5/payload>)

Clause 93, line 169:

?person = [Dave], ?machine = [laser cutter], ?message = <urn:eyemind:message-log:packages-md.trig#message5/payload>, ?envelope = <urn:eyemind:message-log:packages-md.trig#message5>, ?number = 5, `List0` = "\[\]", `Total0` = 0, ?it = ?C, `List1` = \[`bnode('packages-md.trig#message5', 'message')`\], `Total1` = 1, ?reason = ?D, `List2` = \[changed after it was signed\], `Total2` = 1

- trainedOn([Dave], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message5/payload>)
- payload(<urn:eyemind:message-log:packages-md.trig#message5>, <urn:eyemind:message-log:packages-md.trig#message5/payload>)
- number(<urn:eyemind:message-log:packages-md.trig#message5>, 5)
- every "\[\]" for accepted(<urn:eyemind:message-log:packages-md.trig#message5/payload>, [trained on]): \[\]
- 0 = count(\[\])
- every ?C for itself(?C, <urn:eyemind:message-log:packages-md.trig#message5/payload>), purpose(?C, [machine access], <urn:eyemind:message-log:packages-md.trig#message5/payload>): \[`bnode('packages-md.trig#message5', 'message')`\]
- 1 = count(\[`bnode('packages-md.trig#message5', 'message')`\])
- every ?D for unused(5, ?D): \[changed after it was signed\]
- 1 = count(\[changed after it was signed\])
- 0 \* 1 + 1 = 1

### check 4 holds([Erin], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message6/payload>)

Clause 93, line 169:

?person = [Erin], ?machine = [laser cutter], ?message = <urn:eyemind:message-log:packages-md.trig#message6/payload>, ?envelope = <urn:eyemind:message-log:packages-md.trig#message6>, ?number = 6, `List0` = "\[\]", `Total0` = 0, ?it = ?C, `List1` = \[`bnode('packages-md.trig#message6', 'message')`\], `Total1` = 1, ?reason = ?D, `List2` = \[signed with a key that nobody else has checked\], `Total2` = 1

- trainedOn([Erin], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message6/payload>)
- payload(<urn:eyemind:message-log:packages-md.trig#message6>, <urn:eyemind:message-log:packages-md.trig#message6/payload>)
- number(<urn:eyemind:message-log:packages-md.trig#message6>, 6)
- every "\[\]" for accepted(<urn:eyemind:message-log:packages-md.trig#message6/payload>, [trained on]): \[\]
- 0 = count(\[\])
- every ?C for itself(?C, <urn:eyemind:message-log:packages-md.trig#message6/payload>), purpose(?C, [machine access], <urn:eyemind:message-log:packages-md.trig#message6/payload>): \[`bnode('packages-md.trig#message6', 'message')`\]
- 1 = count(\[`bnode('packages-md.trig#message6', 'message')`\])
- every ?D for unused(6, ?D): \[signed with a key that nobody else has checked\]
- 1 = count(\[signed with a key that nobody else has checked\])
- 0 \* 1 + 1 = 1

### check 5 holds(5, changed after it was signed)

Clause 97, line 175:

?number = 5, ?reason = changed after it was signed, ?envelope = <urn:eyemind:message-log:packages-md.trig#message5>, ?message = <urn:eyemind:message-log:packages-md.trig#message5/payload>, ?person = [Dave], ?machine = [laser cutter]

- unused(5, changed after it was signed)
- number(<urn:eyemind:message-log:packages-md.trig#message5>, 5)
- payload(<urn:eyemind:message-log:packages-md.trig#message5>, <urn:eyemind:message-log:packages-md.trig#message5/payload>)
- trainedOn([Dave], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message5/payload>)

### check 5 holds(6, signed with a key that nobody else has checked)

Clause 97, line 175:

?number = 6, ?reason = signed with a key that nobody else has checked, ?envelope = <urn:eyemind:message-log:packages-md.trig#message6>, ?message = <urn:eyemind:message-log:packages-md.trig#message6/payload>, ?person = [Erin], ?machine = [laser cutter]

- unused(6, signed with a key that nobody else has checked)
- number(<urn:eyemind:message-log:packages-md.trig#message6>, 6)
- payload(<urn:eyemind:message-log:packages-md.trig#message6>, <urn:eyemind:message-log:packages-md.trig#message6/payload>)
- trainedOn([Erin], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message6/payload>)

### check 5 holds(4, not meant for access to machines)

Clause 97, line 175:

?number = 4, ?reason = not meant for access to machines, ?envelope = <urn:eyemind:message-log:packages-md.trig#message4>, ?message = <urn:eyemind:message-log:packages-md.trig#message4/payload>, ?person = [Bob], ?machine = [laser cutter]

- unused(4, not meant for access to machines)
- number(<urn:eyemind:message-log:packages-md.trig#message4>, 4)
- payload(<urn:eyemind:message-log:packages-md.trig#message4>, <urn:eyemind:message-log:packages-md.trig#message4/payload>)
- trainedOn([Bob], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message4/payload>)

## Derived facts

### question 1(?E, ?F)

- question 1([Alice], [laser cutter])
- question 1([Carol], [laser cutter])

### mayUse(?E, ?F)

- mayUse([Alice], [laser cutter])
- mayUse([Carol], [laser cutter])

### accepted(?E, ?F)

- accepted(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [trained on])
- accepted(<urn:eyemind:message-log:packages-md.trig#message3/payload>, [trained on])
- accepted(<urn:eyemind:message-log:packages-md.trig#message4/payload>, [trained on])
- accepted(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [booked])
- accepted(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [trained on])

### meantFor(?E, ?F)

- meantFor(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [machine access])
- meantFor(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [machine access])
- meantFor(<urn:eyemind:message-log:packages-md.trig#message4/payload>, <https://example.org/workshop#statistics>)
- meantFor(<urn:eyemind:message-log:packages-md.trig#message5/payload>, [machine access])
- meantFor(<urn:eyemind:message-log:packages-md.trig#message6/payload>, [machine access])

### signer(?E, ?F)

- signer(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [training office])
- signer(<urn:eyemind:message-log:packages-md.trig#message3/payload>, [manager])
- signer(<urn:eyemind:message-log:packages-md.trig#message4/payload>, [training office])
- signer(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [desk])
- signer(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [partner school])

### about(?E, ?F, ?G)

- about(<urn:eyemind:message-log:packages-md.trig#message3/payload>, `bnode('packages-md.trig#message3', 'checked')`, <urn:eyemind:message-log:packages-md.trig#message2/payload>)
- about(<urn:eyemind:message-log:packages-md.trig#message1/payload>, `bnode('packages-md.trig#message1', 'message')`, <urn:eyemind:message-log:packages-md.trig#message1/payload>)
- about(<urn:eyemind:message-log:packages-md.trig#message2/payload>, `bnode('packages-md.trig#message2', 'message')`, <urn:eyemind:message-log:packages-md.trig#message2/payload>)
- about(<urn:eyemind:message-log:packages-md.trig#message4/payload>, `bnode('packages-md.trig#message4', 'message')`, <urn:eyemind:message-log:packages-md.trig#message4/payload>)
- about(<urn:eyemind:message-log:packages-md.trig#message5/payload>, `bnode('packages-md.trig#message5', 'message')`, <urn:eyemind:message-log:packages-md.trig#message5/payload>)
- about(<urn:eyemind:message-log:packages-md.trig#message6/payload>, `bnode('packages-md.trig#message6', 'message')`, <urn:eyemind:message-log:packages-md.trig#message6/payload>)

### question 2(?E, ?F)

- question 2([Bob], [laser cutter])
- question 2([Dave], [laser cutter])
- question 2([Erin], [laser cutter])

### mayNotUse(?E, ?F)

- mayNotUse([Bob], [laser cutter])
- mayNotUse([Dave], [laser cutter])
- mayNotUse([Erin], [laser cutter])

### question 3(?E, ?F)

- question 3(5, changed after it was signed)
- question 3(6, signed with a key that nobody else has checked)
- question 3(4, not meant for access to machines)

### unused(?E, ?F)

- unused(5, changed after it was signed)
- unused(6, signed with a key that nobody else has checked)
- unused(4, not meant for access to machines)

### course(?E, ?F)

- course(<urn:eyemind:message-log:packages-md.trig#message1/payload>, 1)
- course(<urn:eyemind:message-log:packages-md.trig#message2/payload>, 2)
- course(<urn:eyemind:message-log:packages-md.trig#message4/payload>, 4)
- course(<urn:eyemind:message-log:packages-md.trig#message5/payload>, 5)
- course(<urn:eyemind:message-log:packages-md.trig#message6/payload>, 6)

### check 1 holds(?E, ?F)

- check 1 holds([Alice], [laser cutter])
- check 1 holds([Carol], [laser cutter])

### check 1 fails(?E, ?F)

No answers.

### check 2 holds(?E, ?F)

- check 2 holds(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [trained on])
- check 2 holds(<urn:eyemind:message-log:packages-md.trig#message3/payload>, [trained on])
- check 2 holds(<urn:eyemind:message-log:packages-md.trig#message4/payload>, [trained on])
- check 2 holds(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [booked])
- check 2 holds(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [trained on])

### check 2 fails(?E, ?F)

No answers.

### check 3 holds(?E, ?F)

- check 3 holds([Bob], [laser cutter])
- check 3 holds([Dave], [laser cutter])
- check 3 holds([Erin], [laser cutter])

### check 3 fails(?E, ?F)

No answers.

### check 4 holds(?E, ?F, ?G)

- check 4 holds([Alice], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message1/payload>)
- check 4 holds([Carol], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message2/payload>)
- check 4 holds([Bob], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message4/payload>)
- check 4 holds([Dave], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message5/payload>)
- check 4 holds([Erin], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message6/payload>)

### check 4 fails(?E, ?F, ?G)

No answers.

### check 5 holds(?E, ?F)

- check 5 holds(5, changed after it was signed)
- check 5 holds(6, signed with a key that nobody else has checked)
- check 5 holds(4, not meant for access to machines)

### check 5 fails(?E, ?F)

No answers.

## Calls

### question 1(?A, ?B)

- question 1([Alice], [laser cutter])
- question 1([Carol], [laser cutter])

### mayUse(?C, ?D)

- mayUse([Alice], [laser cutter])
- mayUse([Carol], [laser cutter])

### accepted(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [booked])

Yes.

### accepted(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [trained on])

Yes.

### meantFor(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [machine access])

Yes.

### accepted(<urn:eyemind:message-log:packages-md.trig#message4/payload>, [trained on])

Yes.

### meantFor(<urn:eyemind:message-log:packages-md.trig#message4/payload>, [machine access])

No.

### accepted(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [trained on])

Yes.

### meantFor(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [machine access])

Yes.

### accepted(<urn:eyemind:message-log:packages-md.trig#message5/payload>, [trained on])

No.

### accepted(<urn:eyemind:message-log:packages-md.trig#message6/payload>, [trained on])

No.

### signer(?E, ?F)

- signer(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [training office])
- signer(<urn:eyemind:message-log:packages-md.trig#message3/payload>, [manager])
- signer(<urn:eyemind:message-log:packages-md.trig#message4/payload>, [training office])
- signer(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [desk])
- signer(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [partner school])

### about(?G, ?H, <urn:eyemind:message-log:packages-md.trig#message2/payload>)

- about(<urn:eyemind:message-log:packages-md.trig#message3/payload>, `bnode('packages-md.trig#message3', 'checked')`, <urn:eyemind:message-log:packages-md.trig#message2/payload>)
- about(<urn:eyemind:message-log:packages-md.trig#message2/payload>, `bnode('packages-md.trig#message2', 'message')`, <urn:eyemind:message-log:packages-md.trig#message2/payload>)

### signer(<urn:eyemind:message-log:packages-md.trig#message3/payload>, ?I)

- signer(<urn:eyemind:message-log:packages-md.trig#message3/payload>, [manager])

### about(?G, ?H, <urn:eyemind:message-log:packages-md.trig#message6/payload>)

- about(<urn:eyemind:message-log:packages-md.trig#message6/payload>, `bnode('packages-md.trig#message6', 'message')`, <urn:eyemind:message-log:packages-md.trig#message6/payload>)

### signer(<urn:eyemind:message-log:packages-md.trig#message6/payload>, ?I)

No answers.

### question 2(?J, ?K)

- question 2([Bob], [laser cutter])
- question 2([Dave], [laser cutter])
- question 2([Erin], [laser cutter])

### mayNotUse(?L, ?M)

- mayNotUse([Bob], [laser cutter])
- mayNotUse([Dave], [laser cutter])
- mayNotUse([Erin], [laser cutter])

### mayUse([Alice], [laser cutter])

Yes.

### mayUse([Bob], [laser cutter])

No.

### mayUse([Carol], [laser cutter])

Yes.

### mayUse([Dave], [laser cutter])

No.

### mayUse([Erin], [laser cutter])

No.

### question 3(?N, ?O)

- question 3(5, changed after it was signed)
- question 3(6, signed with a key that nobody else has checked)
- question 3(4, not meant for access to machines)

### unused(?P, ?Q)

- unused(5, changed after it was signed)
- unused(6, signed with a key that nobody else has checked)
- unused(4, not meant for access to machines)

### course(?R, ?S)

- course(<urn:eyemind:message-log:packages-md.trig#message1/payload>, 1)
- course(<urn:eyemind:message-log:packages-md.trig#message2/payload>, 2)
- course(<urn:eyemind:message-log:packages-md.trig#message4/payload>, 4)
- course(<urn:eyemind:message-log:packages-md.trig#message5/payload>, 5)
- course(<urn:eyemind:message-log:packages-md.trig#message6/payload>, 6)

### check 1 holds(?T, ?U)

- check 1 holds([Alice], [laser cutter])
- check 1 holds([Carol], [laser cutter])

### course(<urn:eyemind:message-log:packages-md.trig#message1/payload>, ?V)

- course(<urn:eyemind:message-log:packages-md.trig#message1/payload>, 1)

### unused(1, ?W)

No answers.

### md:count("\[\]", ?X)

- md:count("\[\]", 0)

### course(<urn:eyemind:message-log:packages-md.trig#message2/payload>, ?V)

- course(<urn:eyemind:message-log:packages-md.trig#message2/payload>, 2)

### unused(2, ?W)

No answers.

### check 1 fails(?Y, ?Z)

No answers.

### check 1 holds([Alice], [laser cutter])

Yes.

### check 1 holds([Carol], [laser cutter])

Yes.

### check 2 holds(?A1, ?B1)

- check 2 holds(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [trained on])
- check 2 holds(<urn:eyemind:message-log:packages-md.trig#message3/payload>, [trained on])
- check 2 holds(<urn:eyemind:message-log:packages-md.trig#message4/payload>, [trained on])
- check 2 holds(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [booked])
- check 2 holds(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [trained on])

### accepted(?C1, ?D1)

- accepted(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [trained on])
- accepted(<urn:eyemind:message-log:packages-md.trig#message3/payload>, [trained on])
- accepted(<urn:eyemind:message-log:packages-md.trig#message4/payload>, [trained on])
- accepted(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [booked])
- accepted(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [trained on])

### check 2 fails(?E1, ?F1)

No answers.

### check 2 holds(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [trained on])

Yes.

### check 2 holds(<urn:eyemind:message-log:packages-md.trig#message3/payload>, [trained on])

Yes.

### check 2 holds(<urn:eyemind:message-log:packages-md.trig#message4/payload>, [trained on])

Yes.

### check 2 holds(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [booked])

Yes.

### check 2 holds(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [trained on])

Yes.

### check 3 holds(?G1, ?H1)

- check 3 holds([Bob], [laser cutter])
- check 3 holds([Dave], [laser cutter])
- check 3 holds([Erin], [laser cutter])

### check 3 fails(?I1, ?J1)

No answers.

### check 3 holds([Bob], [laser cutter])

Yes.

### check 3 holds([Dave], [laser cutter])

Yes.

### check 3 holds([Erin], [laser cutter])

Yes.

### check 4 holds(?K1, ?L1, ?M1)

- check 4 holds([Alice], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message1/payload>)
- check 4 holds([Carol], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message2/payload>)
- check 4 holds([Bob], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message4/payload>)
- check 4 holds([Dave], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message5/payload>)
- check 4 holds([Erin], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message6/payload>)

### md:count(\["\[\]"\], ?N1)

- md:count(\["\[\]"\], 1)

### md:count(\[`bnode('packages-md.trig#message1', 'message')`\], ?O1)

- md:count(\[`bnode('packages-md.trig#message1', 'message')`\], 1)

### md:count(\[`bnode('packages-md.trig#message2', 'message')`\], ?O1)

- md:count(\[`bnode('packages-md.trig#message2', 'message')`\], 1)

### unused(4, ?P1)

- unused(4, not meant for access to machines)

### md:count(\[not meant for access to machines\], ?Q1)

- md:count(\[not meant for access to machines\], 1)

### md:count(\[`bnode('packages-md.trig#message5', 'message')`\], ?O1)

- md:count(\[`bnode('packages-md.trig#message5', 'message')`\], 1)

### unused(5, ?P1)

- unused(5, changed after it was signed)

### md:count(\[changed after it was signed\], ?Q1)

- md:count(\[changed after it was signed\], 1)

### md:count(\[`bnode('packages-md.trig#message6', 'message')`\], ?O1)

- md:count(\[`bnode('packages-md.trig#message6', 'message')`\], 1)

### unused(6, ?P1)

- unused(6, signed with a key that nobody else has checked)

### md:count(\[signed with a key that nobody else has checked\], ?Q1)

- md:count(\[signed with a key that nobody else has checked\], 1)

### check 4 fails(?R1, ?S1, ?T1)

No answers.

### check 4 holds([Alice], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message1/payload>)

Yes.

### check 4 holds([Carol], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message2/payload>)

Yes.

### check 4 holds([Bob], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message4/payload>)

Yes.

### check 4 holds([Dave], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message5/payload>)

Yes.

### check 4 holds([Erin], [laser cutter], <urn:eyemind:message-log:packages-md.trig#message6/payload>)

Yes.

### check 5 holds(?U1, ?V1)

- check 5 holds(5, changed after it was signed)
- check 5 holds(6, signed with a key that nobody else has checked)
- check 5 holds(4, not meant for access to machines)

### check 5 fails(?W1, ?X1)

No answers.

### check 5 holds(5, changed after it was signed)

Yes.

### check 5 holds(6, signed with a key that nobody else has checked)

Yes.

### check 5 holds(4, not meant for access to machines)

Yes.

[Alice]: https://example.org/workshop#alice
[laser cutter]: https://example.org/workshop#laserCutter
[Carol]: https://example.org/workshop#carol
[Bob]: https://example.org/workshop#bob
[Dave]: https://example.org/workshop#dave
[Erin]: https://example.org/workshop#erin
[trained on]: https://example.org/workshop#trainedOn
[booked]: https://example.org/workshop#booked
[machine access]: https://example.org/workshop#machineAccess
[desk]: https://example.org/workshop#desk
[training office]: https://example.org/workshop#trainingOffice
[partner school]: https://example.org/workshop#partnerSchool
[manager]: https://example.org/workshop#manager
