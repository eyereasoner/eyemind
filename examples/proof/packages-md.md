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

## Derived facts

### question 1(?C, ?D)

- question 1([Alice], [laser cutter])
- question 1([Carol], [laser cutter])

### mayUse(?C, ?D)

- mayUse([Alice], [laser cutter])
- mayUse([Carol], [laser cutter])

### accepted(?C, ?D)

- accepted(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [trained on])
- accepted(<urn:eyemind:message-log:packages-md.trig#message3/payload>, [trained on])
- accepted(<urn:eyemind:message-log:packages-md.trig#message4/payload>, [trained on])
- accepted(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [booked])
- accepted(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [trained on])

### meantFor(?C, ?D)

- meantFor(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [machine access])
- meantFor(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [machine access])
- meantFor(<urn:eyemind:message-log:packages-md.trig#message4/payload>, <https://example.org/workshop#statistics>)
- meantFor(<urn:eyemind:message-log:packages-md.trig#message5/payload>, [machine access])
- meantFor(<urn:eyemind:message-log:packages-md.trig#message6/payload>, [machine access])

### signer(?C, ?D)

- signer(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [training office])
- signer(<urn:eyemind:message-log:packages-md.trig#message3/payload>, [manager])
- signer(<urn:eyemind:message-log:packages-md.trig#message4/payload>, [training office])
- signer(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [desk])
- signer(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [partner school])

### about(?C, ?D, ?E)

- about(<urn:eyemind:message-log:packages-md.trig#message3/payload>, `bnode('packages-md.trig#message3', 'checked')`, <urn:eyemind:message-log:packages-md.trig#message2/payload>)
- about(<urn:eyemind:message-log:packages-md.trig#message1/payload>, `bnode('packages-md.trig#message1', 'message')`, <urn:eyemind:message-log:packages-md.trig#message1/payload>)
- about(<urn:eyemind:message-log:packages-md.trig#message2/payload>, `bnode('packages-md.trig#message2', 'message')`, <urn:eyemind:message-log:packages-md.trig#message2/payload>)
- about(<urn:eyemind:message-log:packages-md.trig#message4/payload>, `bnode('packages-md.trig#message4', 'message')`, <urn:eyemind:message-log:packages-md.trig#message4/payload>)
- about(<urn:eyemind:message-log:packages-md.trig#message5/payload>, `bnode('packages-md.trig#message5', 'message')`, <urn:eyemind:message-log:packages-md.trig#message5/payload>)
- about(<urn:eyemind:message-log:packages-md.trig#message6/payload>, `bnode('packages-md.trig#message6', 'message')`, <urn:eyemind:message-log:packages-md.trig#message6/payload>)

### question 2(?C, ?D)

- question 2([Bob], [laser cutter])
- question 2([Dave], [laser cutter])
- question 2([Erin], [laser cutter])

### mayNotUse(?C, ?D)

- mayNotUse([Bob], [laser cutter])
- mayNotUse([Dave], [laser cutter])
- mayNotUse([Erin], [laser cutter])

### question 3(?C, ?D)

- question 3(5, changed after it was signed)
- question 3(6, signed with a key that nobody else has checked)
- question 3(4, not meant for access to machines)

### unused(?C, ?D)

- unused(5, changed after it was signed)
- unused(6, signed with a key that nobody else has checked)
- unused(4, not meant for access to machines)

### course(?C, ?D)

- course(<urn:eyemind:message-log:packages-md.trig#message1/payload>, 1)
- course(<urn:eyemind:message-log:packages-md.trig#message2/payload>, 2)
- course(<urn:eyemind:message-log:packages-md.trig#message4/payload>, 4)
- course(<urn:eyemind:message-log:packages-md.trig#message5/payload>, 5)
- course(<urn:eyemind:message-log:packages-md.trig#message6/payload>, 6)

### check 1 holds(?C, ?D)

- check 1 holds([Alice], [laser cutter])
- check 1 holds([Carol], [laser cutter])

### check 1 fails(?C, ?D)

No answers.

### check 2 holds(?C, ?D)

- check 2 holds(<urn:eyemind:message-log:packages-md.trig#message1/payload>, [trained on])
- check 2 holds(<urn:eyemind:message-log:packages-md.trig#message3/payload>, [trained on])
- check 2 holds(<urn:eyemind:message-log:packages-md.trig#message4/payload>, [trained on])
- check 2 holds(<urn:eyemind:message-log:packages-md.trig#message7/payload>, [booked])
- check 2 holds(<urn:eyemind:message-log:packages-md.trig#message2/payload>, [trained on])

### check 2 fails(?C, ?D)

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
