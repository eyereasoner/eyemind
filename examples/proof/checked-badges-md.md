# Proof in Logic Markdown

## Answers

### granted(?person)

- granted([Alice])
- granted([Carol])

### refused(?person)

- refused([Bob])
- refused([Mallory])

### unused(?number, ?reason)

- unused(5, changed after it was signed)
- unused(7, not signed)
- unused(4, not meant for doors)

## Check results

### granted(?person)

- [x] granted([Alice])
- [x] granted([Carol])

### accepted(?message, ?statement)

- [x] accepted(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, [clearance])
- [x] accepted(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, [clearance])
- [x] accepted(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, [requester])
- [x] accepted(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, [clearance])

### refused(?person)

- [x] refused([Bob])
- [x] refused([Mallory])

### clearance(?person, ?level, ?message)

- [x] clearance([Alice], 3, <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)
- [x] clearance([Carol], 3, <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)
- [x] clearance([Bob], 3, <urn:eyemind:message-log:checked-badges-md.trig#message4/payload>)
- [x] clearance([Mallory], 3, <urn:eyemind:message-log:checked-badges-md.trig#message5/payload>)
- [x] clearance([Mallory], 3, <urn:eyemind:message-log:checked-badges-md.trig#message7/payload>)

### unused(?number, ?reason)

- [x] unused(5, changed after it was signed)
- [x] unused(7, not signed)
- [x] unused(4, not meant for doors)

## Steps

### question 1([Alice])

Clause 79, line 163:

?person = [Alice]

- granted([Alice])

### granted([Alice])

Clause 67, line 98:

?person = [Alice]

- asks([Alice])
- cleared([Alice])

### asks([Alice])

Clause 66, line 93:

?request = <https://example.org/badges#request1>, ?person = [Alice], ?message = <urn:eyemind:message-log:checked-badges-md.trig#message8/payload>

- requester(<https://example.org/badges#request1>, [Alice], <urn:eyemind:message-log:checked-badges-md.trig#message8/payload>)
- accepted(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, [requester])

### accepted(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, [requester])

Clause 63, line 77:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, ?party = [badge readers], ?statement = [requester]

- signer(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, [badge readers])
- mayState([badge readers], [requester])

### signer(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, [badge readers])

Clause 60, line 57:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, ?key = <https://example.org/badges#readerKey>, ?party = [badge readers]

- signed(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, <https://example.org/badges#readerKey>)
- holder(<https://example.org/badges#readerKey>, [badge readers])

### cleared([Alice])

Clause 64, line 82:

?person = [Alice], ?level = 3, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>

- clearance([Alice], 3, <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)
- accepted(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, [clearance])
- forDoors(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)
- ?level must be a number or a date
- 3 \>= 3

### accepted(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, [clearance])

Clause 63, line 77:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, ?party = [HR office], ?statement = [clearance]

- signer(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, [HR office])
- mayState([HR office], [clearance])

### signer(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, [HR office])

Clause 60, line 57:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, ?key = <https://example.org/badges#hrKey>, ?party = [HR office]

- signed(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, <https://example.org/badges#hrKey>)
- holder(<https://example.org/badges#hrKey>, [HR office])

### forDoors(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)

Clause 65, line 89:

?it = `bnode('checked-badges-md.trig#message1', 'message')`, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>

- purpose(`bnode('checked-badges-md.trig#message1', 'message')`, [access control], <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)

### question 1([Carol])

Clause 79, line 163:

?person = [Carol]

- granted([Carol])

### granted([Carol])

Clause 67, line 98:

?person = [Carol]

- asks([Carol])
- cleared([Carol])

### asks([Carol])

Clause 66, line 93:

?request = <https://example.org/badges#request3>, ?person = [Carol], ?message = <urn:eyemind:message-log:checked-badges-md.trig#message8/payload>

- requester(<https://example.org/badges#request3>, [Carol], <urn:eyemind:message-log:checked-badges-md.trig#message8/payload>)
- accepted(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, [requester])

### cleared([Carol])

Clause 64, line 82:

?person = [Carol], ?level = 3, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>

- clearance([Carol], 3, <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)
- accepted(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, [clearance])
- forDoors(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)
- ?level must be a number or a date
- 3 \>= 3

### accepted(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, [clearance])

Clause 63, line 77:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, ?party = [partner firm], ?statement = [clearance]

- signer(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, [partner firm])
- mayState([partner firm], [clearance])

### signer(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, [partner firm])

Clause 61, line 62:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, ?key = <https://example.org/badges#partnerKey>, ?checker = [head office], ?party = [partner firm]

- unchecked(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, <https://example.org/badges#partnerKey>)
- vouched(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, <https://example.org/badges#partnerKey>, [head office])
- holder(<https://example.org/badges#partnerKey>, [partner firm])

### vouched(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, <https://example.org/badges#partnerKey>, [head office])

Clause 62, line 68:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, ?digest = 94676fe669bf1a50587ba4ba745b7e02212a7cf82abdfae0034e715d7b047e94, ?checked = `bnode('checked-badges-md.trig#message3', 'checked')`, ?report = <urn:eyemind:message-log:checked-badges-md.trig#message3/payload>, ?key = <https://example.org/badges#partnerKey>, ?own = <https://example.org/badges#headOfficeKey>, ?checker = [head office]

- digest(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, 94676fe669bf1a50587ba4ba745b7e02212a7cf82abdfae0034e715d7b047e94)
- reportedDigest(`bnode('checked-badges-md.trig#message3', 'checked')`, 94676fe669bf1a50587ba4ba745b7e02212a7cf82abdfae0034e715d7b047e94, <urn:eyemind:message-log:checked-badges-md.trig#message3/payload>)
- reportedKey(`bnode('checked-badges-md.trig#message3', 'checked')`, <https://example.org/badges#partnerKey>, <urn:eyemind:message-log:checked-badges-md.trig#message3/payload>)
- signed(<urn:eyemind:message-log:checked-badges-md.trig#message3/payload>, <https://example.org/badges#headOfficeKey>)
- holder(<https://example.org/badges#headOfficeKey>, [head office])
- mayCheck([head office])

### forDoors(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)

Clause 65, line 89:

?it = `bnode('checked-badges-md.trig#message2', 'message')`, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>

- purpose(`bnode('checked-badges-md.trig#message2', 'message')`, [access control], <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)

### asks([Bob])

Clause 66, line 93:

?request = <https://example.org/badges#request2>, ?person = [Bob], ?message = <urn:eyemind:message-log:checked-badges-md.trig#message8/payload>

- requester(<https://example.org/badges#request2>, [Bob], <urn:eyemind:message-log:checked-badges-md.trig#message8/payload>)
- accepted(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, [requester])

### asks([Mallory])

Clause 66, line 93:

?request = <https://example.org/badges#request4>, ?person = [Mallory], ?message = <urn:eyemind:message-log:checked-badges-md.trig#message8/payload>

- requester(<https://example.org/badges#request4>, [Mallory], <urn:eyemind:message-log:checked-badges-md.trig#message8/payload>)
- accepted(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, [requester])

### accepted(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, [clearance])

Clause 63, line 77:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, ?party = [HR office], ?statement = [clearance]

- signer(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, [HR office])
- mayState([HR office], [clearance])

### signer(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, [HR office])

Clause 60, line 57:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, ?key = <https://example.org/badges#hrKey>, ?party = [HR office]

- signed(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, <https://example.org/badges#hrKey>)
- holder(<https://example.org/badges#hrKey>, [HR office])

### signer(<urn:eyemind:message-log:checked-badges-md.trig#message3/payload>, [head office])

Clause 60, line 57:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message3/payload>, ?key = <https://example.org/badges#headOfficeKey>, ?party = [head office]

- signed(<urn:eyemind:message-log:checked-badges-md.trig#message3/payload>, <https://example.org/badges#headOfficeKey>)
- holder(<https://example.org/badges#headOfficeKey>, [head office])

### signer(<urn:eyemind:message-log:checked-badges-md.trig#message6/payload>, [Mallory])

Clause 60, line 57:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message6/payload>, ?key = <https://example.org/badges#malloryKey>, ?party = [Mallory]

- signed(<urn:eyemind:message-log:checked-badges-md.trig#message6/payload>, <https://example.org/badges#malloryKey>)
- holder(<https://example.org/badges#malloryKey>, [Mallory])

### forDoors(<urn:eyemind:message-log:checked-badges-md.trig#message5/payload>)

Clause 65, line 89:

?it = `bnode('checked-badges-md.trig#message5', 'message')`, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message5/payload>

- purpose(`bnode('checked-badges-md.trig#message5', 'message')`, [access control], <urn:eyemind:message-log:checked-badges-md.trig#message5/payload>)

### forDoors(<urn:eyemind:message-log:checked-badges-md.trig#message7/payload>)

Clause 65, line 89:

?it = `bnode('checked-badges-md.trig#message7', 'message')`, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message7/payload>

- purpose(`bnode('checked-badges-md.trig#message7', 'message')`, [access control], <urn:eyemind:message-log:checked-badges-md.trig#message7/payload>)

### question 2([Bob])

Clause 81, line 164:

?person = [Bob]

- refused([Bob])

### refused([Bob])

Clause 68, line 103:

?person = [Bob]

- asks([Bob])
- not cleared([Bob])

### question 2([Mallory])

Clause 81, line 164:

?person = [Mallory]

- refused([Mallory])

### refused([Mallory])

Clause 68, line 103:

?person = [Mallory]

- asks([Mallory])
- not cleared([Mallory])

### question 3(5, changed after it was signed)

Clause 83, line 165:

?number = 5, ?reason = changed after it was signed

- unused(5, changed after it was signed)

### unused(5, changed after it was signed)

Clause 69, line 110:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message5/payload>, ?number = 5, ?key = <https://example.org/badges#hrKey>

- about(<urn:eyemind:message-log:checked-badges-md.trig#message5/payload>, 5)
- broken(<urn:eyemind:message-log:checked-badges-md.trig#message5/payload>, <https://example.org/badges#hrKey>)
- not accepted(<urn:eyemind:message-log:checked-badges-md.trig#message5/payload>, [clearance])

### about(<urn:eyemind:message-log:checked-badges-md.trig#message5/payload>, 5)

Clause 75, line 143:

?person = [Mallory], ?level = 3, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message5/payload>, ?envelope = <urn:eyemind:message-log:checked-badges-md.trig#message5>, ?number = 5

- clearance([Mallory], 3, <urn:eyemind:message-log:checked-badges-md.trig#message5/payload>)
- payload(<urn:eyemind:message-log:checked-badges-md.trig#message5>, <urn:eyemind:message-log:checked-badges-md.trig#message5/payload>)
- number(<urn:eyemind:message-log:checked-badges-md.trig#message5>, 5)

### question 3(7, not signed)

Clause 83, line 165:

?number = 7, ?reason = not signed

- unused(7, not signed)

### unused(7, not signed)

Clause 70, line 116:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message7/payload>, ?number = 7

- about(<urn:eyemind:message-log:checked-badges-md.trig#message7/payload>, 7)
- not carriesSignature(<urn:eyemind:message-log:checked-badges-md.trig#message7/payload>)

### about(<urn:eyemind:message-log:checked-badges-md.trig#message7/payload>, 7)

Clause 75, line 143:

?person = [Mallory], ?level = 3, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message7/payload>, ?envelope = <urn:eyemind:message-log:checked-badges-md.trig#message7>, ?number = 7

- clearance([Mallory], 3, <urn:eyemind:message-log:checked-badges-md.trig#message7/payload>)
- payload(<urn:eyemind:message-log:checked-badges-md.trig#message7>, <urn:eyemind:message-log:checked-badges-md.trig#message7/payload>)
- number(<urn:eyemind:message-log:checked-badges-md.trig#message7>, 7)

### question 3(4, not meant for doors)

Clause 83, line 165:

?number = 4, ?reason = not meant for doors

- unused(4, not meant for doors)

### unused(4, not meant for doors)

Clause 73, line 133:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, ?number = 4

- about(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, 4)
- accepted(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, [clearance])
- not forDoors(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>)

### about(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, 4)

Clause 75, line 143:

?person = [Bob], ?level = 3, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, ?envelope = <urn:eyemind:message-log:checked-badges-md.trig#message4>, ?number = 4

- clearance([Bob], 3, <urn:eyemind:message-log:checked-badges-md.trig#message4/payload>)
- payload(<urn:eyemind:message-log:checked-badges-md.trig#message4>, <urn:eyemind:message-log:checked-badges-md.trig#message4/payload>)
- number(<urn:eyemind:message-log:checked-badges-md.trig#message4>, 4)

### about(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, 1)

Clause 75, line 143:

?person = [Alice], ?level = 3, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, ?envelope = <urn:eyemind:message-log:checked-badges-md.trig#message1>, ?number = 1

- clearance([Alice], 3, <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)
- payload(<urn:eyemind:message-log:checked-badges-md.trig#message1>, <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)
- number(<urn:eyemind:message-log:checked-badges-md.trig#message1>, 1)

### about(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, 2)

Clause 75, line 143:

?person = [Carol], ?level = 3, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, ?envelope = <urn:eyemind:message-log:checked-badges-md.trig#message2>, ?number = 2

- clearance([Carol], 3, <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)
- payload(<urn:eyemind:message-log:checked-badges-md.trig#message2>, <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)
- number(<urn:eyemind:message-log:checked-badges-md.trig#message2>, 2)

### carriesSignature(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)

Clause 76, line 149:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, ?key = <https://example.org/badges#hrKey>

- signed(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, <https://example.org/badges#hrKey>)

### carriesSignature(<urn:eyemind:message-log:checked-badges-md.trig#message3/payload>)

Clause 76, line 149:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message3/payload>, ?key = <https://example.org/badges#headOfficeKey>

- signed(<urn:eyemind:message-log:checked-badges-md.trig#message3/payload>, <https://example.org/badges#headOfficeKey>)

### carriesSignature(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>)

Clause 76, line 149:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, ?key = <https://example.org/badges#hrKey>

- signed(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, <https://example.org/badges#hrKey>)

### carriesSignature(<urn:eyemind:message-log:checked-badges-md.trig#message6/payload>)

Clause 76, line 149:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message6/payload>, ?key = <https://example.org/badges#malloryKey>

- signed(<urn:eyemind:message-log:checked-badges-md.trig#message6/payload>, <https://example.org/badges#malloryKey>)

### carriesSignature(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>)

Clause 76, line 149:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, ?key = <https://example.org/badges#readerKey>

- signed(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, <https://example.org/badges#readerKey>)

### carriesSignature(<urn:eyemind:message-log:checked-badges-md.trig#message5/payload>)

Clause 77, line 153:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message5/payload>, ?key = <https://example.org/badges#hrKey>

- broken(<urn:eyemind:message-log:checked-badges-md.trig#message5/payload>, <https://example.org/badges#hrKey>)

### carriesSignature(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)

Clause 78, line 157:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, ?key = <https://example.org/badges#partnerKey>

- unchecked(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, <https://example.org/badges#partnerKey>)

### signedByParty(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)

Clause 74, line 139:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, ?party = [HR office]

- signer(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, [HR office])

### signedByParty(<urn:eyemind:message-log:checked-badges-md.trig#message3/payload>)

Clause 74, line 139:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message3/payload>, ?party = [head office]

- signer(<urn:eyemind:message-log:checked-badges-md.trig#message3/payload>, [head office])

### signedByParty(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>)

Clause 74, line 139:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, ?party = [HR office]

- signer(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, [HR office])

### signedByParty(<urn:eyemind:message-log:checked-badges-md.trig#message6/payload>)

Clause 74, line 139:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message6/payload>, ?party = [Mallory]

- signer(<urn:eyemind:message-log:checked-badges-md.trig#message6/payload>, [Mallory])

### signedByParty(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>)

Clause 74, line 139:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, ?party = [badge readers]

- signer(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, [badge readers])

### signedByParty(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)

Clause 74, line 139:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, ?party = [partner firm]

- signer(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, [partner firm])

### check 1 holds([Alice])

Clause 85, line 172:

?person = [Alice], ?level = 3, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, ?it = `bnode('checked-badges-md.trig#message1', 'message')`

- granted([Alice])
- clearance([Alice], 3, <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)
- purpose(`bnode('checked-badges-md.trig#message1', 'message')`, [access control], <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)
- ?level must be a number or a date
- 3 \>= 3

### check 1 holds([Carol])

Clause 85, line 172:

?person = [Carol], ?level = 3, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, ?it = `bnode('checked-badges-md.trig#message2', 'message')`

- granted([Carol])
- clearance([Carol], 3, <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)
- purpose(`bnode('checked-badges-md.trig#message2', 'message')`, [access control], <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)
- ?level must be a number or a date
- 3 \>= 3

### check 2 holds(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, [clearance])

Clause 89, line 180:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, ?statement = [clearance], ?key = ?A, `List0` = "\[\]", `Total0` = 0

- accepted(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, [clearance])
- every ?A for broken(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, [clearance])

Clause 89, line 180:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, ?statement = [clearance], ?key = ?A, `List0` = "\[\]", `Total0` = 0

- accepted(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, [clearance])
- every ?A for broken(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, [requester])

Clause 89, line 180:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, ?statement = [requester], ?key = ?A, `List0` = "\[\]", `Total0` = 0

- accepted(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, [requester])
- every ?A for broken(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, [clearance])

Clause 89, line 180:

?message = <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, ?statement = [clearance], ?key = ?A, `List0` = "\[\]", `Total0` = 0

- accepted(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, [clearance])
- every ?A for broken(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds([Bob])

Clause 93, line 186:

?person = [Bob], ?request = <https://example.org/badges#request2>, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, `List0` = "\[\]", `Total0` = 0

- refused([Bob])
- requester(<https://example.org/badges#request2>, [Bob], <urn:eyemind:message-log:checked-badges-md.trig#message8/payload>)
- every "\[\]" for granted([Bob]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds([Mallory])

Clause 93, line 186:

?person = [Mallory], ?request = <https://example.org/badges#request4>, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, `List0` = "\[\]", `Total0` = 0

- refused([Mallory])
- requester(<https://example.org/badges#request4>, [Mallory], <urn:eyemind:message-log:checked-badges-md.trig#message8/payload>)
- every "\[\]" for granted([Mallory]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 4 holds([Alice], 3, <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)

Clause 97, line 193:

?person = [Alice], ?level = 3, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, ?envelope = <urn:eyemind:message-log:checked-badges-md.trig#message1>, ?number = 1, `List0` = \["\[\]"\], `Total0` = 1, ?it = ?B, `List1` = \[`bnode('checked-badges-md.trig#message1', 'message')`\], `Total1` = 1, ?reason = ?C, `List2` = "\[\]", `Total2` = 0

- clearance([Alice], 3, <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)
- payload(<urn:eyemind:message-log:checked-badges-md.trig#message1>, <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)
- number(<urn:eyemind:message-log:checked-badges-md.trig#message1>, 1)
- every "\[\]" for accepted(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, [clearance]): \["\[\]"\]
- 1 = count(\["\[\]"\])
- every ?B for purpose(?B, [access control], <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>): \[`bnode('checked-badges-md.trig#message1', 'message')`\]
- 1 = count(\[`bnode('checked-badges-md.trig#message1', 'message')`\])
- every ?C for unused(1, ?C): \[\]
- 0 = count(\[\])
- 1 \* 1 + 0 = 1

### check 4 holds([Carol], 3, <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)

Clause 97, line 193:

?person = [Carol], ?level = 3, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, ?envelope = <urn:eyemind:message-log:checked-badges-md.trig#message2>, ?number = 2, `List0` = \["\[\]"\], `Total0` = 1, ?it = ?B, `List1` = \[`bnode('checked-badges-md.trig#message2', 'message')`\], `Total1` = 1, ?reason = ?C, `List2` = "\[\]", `Total2` = 0

- clearance([Carol], 3, <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)
- payload(<urn:eyemind:message-log:checked-badges-md.trig#message2>, <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)
- number(<urn:eyemind:message-log:checked-badges-md.trig#message2>, 2)
- every "\[\]" for accepted(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, [clearance]): \["\[\]"\]
- 1 = count(\["\[\]"\])
- every ?B for purpose(?B, [access control], <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>): \[`bnode('checked-badges-md.trig#message2', 'message')`\]
- 1 = count(\[`bnode('checked-badges-md.trig#message2', 'message')`\])
- every ?C for unused(2, ?C): \[\]
- 0 = count(\[\])
- 1 \* 1 + 0 = 1

### check 4 holds([Bob], 3, <urn:eyemind:message-log:checked-badges-md.trig#message4/payload>)

Clause 97, line 193:

?person = [Bob], ?level = 3, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, ?envelope = <urn:eyemind:message-log:checked-badges-md.trig#message4>, ?number = 4, `List0` = \["\[\]"\], `Total0` = 1, ?it = ?B, `List1` = "\[\]", `Total1` = 0, ?reason = ?C, `List2` = \[not meant for doors\], `Total2` = 1

- clearance([Bob], 3, <urn:eyemind:message-log:checked-badges-md.trig#message4/payload>)
- payload(<urn:eyemind:message-log:checked-badges-md.trig#message4>, <urn:eyemind:message-log:checked-badges-md.trig#message4/payload>)
- number(<urn:eyemind:message-log:checked-badges-md.trig#message4>, 4)
- every "\[\]" for accepted(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, [clearance]): \["\[\]"\]
- 1 = count(\["\[\]"\])
- every ?B for purpose(?B, [access control], <urn:eyemind:message-log:checked-badges-md.trig#message4/payload>): \[\]
- 0 = count(\[\])
- every ?C for unused(4, ?C): \[not meant for doors\]
- 1 = count(\[not meant for doors\])
- 1 \* 0 + 1 = 1

### check 4 holds([Mallory], 3, <urn:eyemind:message-log:checked-badges-md.trig#message5/payload>)

Clause 97, line 193:

?person = [Mallory], ?level = 3, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message5/payload>, ?envelope = <urn:eyemind:message-log:checked-badges-md.trig#message5>, ?number = 5, `List0` = "\[\]", `Total0` = 0, ?it = ?B, `List1` = \[`bnode('checked-badges-md.trig#message5', 'message')`\], `Total1` = 1, ?reason = ?C, `List2` = \[changed after it was signed\], `Total2` = 1

- clearance([Mallory], 3, <urn:eyemind:message-log:checked-badges-md.trig#message5/payload>)
- payload(<urn:eyemind:message-log:checked-badges-md.trig#message5>, <urn:eyemind:message-log:checked-badges-md.trig#message5/payload>)
- number(<urn:eyemind:message-log:checked-badges-md.trig#message5>, 5)
- every "\[\]" for accepted(<urn:eyemind:message-log:checked-badges-md.trig#message5/payload>, [clearance]): \[\]
- 0 = count(\[\])
- every ?B for purpose(?B, [access control], <urn:eyemind:message-log:checked-badges-md.trig#message5/payload>): \[`bnode('checked-badges-md.trig#message5', 'message')`\]
- 1 = count(\[`bnode('checked-badges-md.trig#message5', 'message')`\])
- every ?C for unused(5, ?C): \[changed after it was signed\]
- 1 = count(\[changed after it was signed\])
- 0 \* 1 + 1 = 1

### check 4 holds([Mallory], 3, <urn:eyemind:message-log:checked-badges-md.trig#message7/payload>)

Clause 97, line 193:

?person = [Mallory], ?level = 3, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message7/payload>, ?envelope = <urn:eyemind:message-log:checked-badges-md.trig#message7>, ?number = 7, `List0` = "\[\]", `Total0` = 0, ?it = ?B, `List1` = \[`bnode('checked-badges-md.trig#message7', 'message')`\], `Total1` = 1, ?reason = ?C, `List2` = \[not signed\], `Total2` = 1

- clearance([Mallory], 3, <urn:eyemind:message-log:checked-badges-md.trig#message7/payload>)
- payload(<urn:eyemind:message-log:checked-badges-md.trig#message7>, <urn:eyemind:message-log:checked-badges-md.trig#message7/payload>)
- number(<urn:eyemind:message-log:checked-badges-md.trig#message7>, 7)
- every "\[\]" for accepted(<urn:eyemind:message-log:checked-badges-md.trig#message7/payload>, [clearance]): \[\]
- 0 = count(\[\])
- every ?B for purpose(?B, [access control], <urn:eyemind:message-log:checked-badges-md.trig#message7/payload>): \[`bnode('checked-badges-md.trig#message7', 'message')`\]
- 1 = count(\[`bnode('checked-badges-md.trig#message7', 'message')`\])
- every ?C for unused(7, ?C): \[not signed\]
- 1 = count(\[not signed\])
- 0 \* 1 + 1 = 1

### check 5 holds(5, changed after it was signed)

Clause 101, line 199:

?number = 5, ?reason = changed after it was signed, ?envelope = <urn:eyemind:message-log:checked-badges-md.trig#message5>, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message5/payload>, ?person = [Mallory], ?level = 3

- unused(5, changed after it was signed)
- number(<urn:eyemind:message-log:checked-badges-md.trig#message5>, 5)
- payload(<urn:eyemind:message-log:checked-badges-md.trig#message5>, <urn:eyemind:message-log:checked-badges-md.trig#message5/payload>)
- clearance([Mallory], 3, <urn:eyemind:message-log:checked-badges-md.trig#message5/payload>)

### check 5 holds(7, not signed)

Clause 101, line 199:

?number = 7, ?reason = not signed, ?envelope = <urn:eyemind:message-log:checked-badges-md.trig#message7>, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message7/payload>, ?person = [Mallory], ?level = 3

- unused(7, not signed)
- number(<urn:eyemind:message-log:checked-badges-md.trig#message7>, 7)
- payload(<urn:eyemind:message-log:checked-badges-md.trig#message7>, <urn:eyemind:message-log:checked-badges-md.trig#message7/payload>)
- clearance([Mallory], 3, <urn:eyemind:message-log:checked-badges-md.trig#message7/payload>)

### check 5 holds(4, not meant for doors)

Clause 101, line 199:

?number = 4, ?reason = not meant for doors, ?envelope = <urn:eyemind:message-log:checked-badges-md.trig#message4>, ?message = <urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, ?person = [Bob], ?level = 3

- unused(4, not meant for doors)
- number(<urn:eyemind:message-log:checked-badges-md.trig#message4>, 4)
- payload(<urn:eyemind:message-log:checked-badges-md.trig#message4>, <urn:eyemind:message-log:checked-badges-md.trig#message4/payload>)
- clearance([Bob], 3, <urn:eyemind:message-log:checked-badges-md.trig#message4/payload>)

## Derived facts

### question 1(?D)

- question 1([Alice])
- question 1([Carol])

### granted(?D)

- granted([Alice])
- granted([Carol])

### asks(?D)

- asks([Alice])
- asks([Bob])
- asks([Carol])
- asks([Mallory])

### cleared(?D)

- cleared([Alice])
- cleared([Carol])

### accepted(?D, ?E)

- accepted(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, [clearance])
- accepted(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, [clearance])
- accepted(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, [requester])
- accepted(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, [clearance])

### signer(?D, ?E)

- signer(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, [HR office])
- signer(<urn:eyemind:message-log:checked-badges-md.trig#message3/payload>, [head office])
- signer(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, [HR office])
- signer(<urn:eyemind:message-log:checked-badges-md.trig#message6/payload>, [Mallory])
- signer(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, [badge readers])
- signer(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, [partner firm])

### vouched(?D, ?E, ?F)

- vouched(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, <https://example.org/badges#partnerKey>, [head office])

### forDoors(?D)

- forDoors(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)
- forDoors(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)
- forDoors(<urn:eyemind:message-log:checked-badges-md.trig#message5/payload>)
- forDoors(<urn:eyemind:message-log:checked-badges-md.trig#message7/payload>)

### question 2(?D)

- question 2([Bob])
- question 2([Mallory])

### refused(?D)

- refused([Bob])
- refused([Mallory])

### question 3(?D, ?E)

- question 3(5, changed after it was signed)
- question 3(7, not signed)
- question 3(4, not meant for doors)

### unused(?D, ?E)

- unused(5, changed after it was signed)
- unused(7, not signed)
- unused(4, not meant for doors)

### about(?D, ?E)

- about(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, 1)
- about(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, 2)
- about(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, 4)
- about(<urn:eyemind:message-log:checked-badges-md.trig#message5/payload>, 5)
- about(<urn:eyemind:message-log:checked-badges-md.trig#message7/payload>, 7)

### carriesSignature(?D)

- carriesSignature(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)
- carriesSignature(<urn:eyemind:message-log:checked-badges-md.trig#message3/payload>)
- carriesSignature(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>)
- carriesSignature(<urn:eyemind:message-log:checked-badges-md.trig#message6/payload>)
- carriesSignature(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>)
- carriesSignature(<urn:eyemind:message-log:checked-badges-md.trig#message5/payload>)
- carriesSignature(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)

### signedByParty(?D)

- signedByParty(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)
- signedByParty(<urn:eyemind:message-log:checked-badges-md.trig#message3/payload>)
- signedByParty(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>)
- signedByParty(<urn:eyemind:message-log:checked-badges-md.trig#message6/payload>)
- signedByParty(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>)
- signedByParty(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)

### check 1 holds(?D)

- check 1 holds([Alice])
- check 1 holds([Carol])

### check 1 fails(?D)

No answers.

### check 2 holds(?D, ?E)

- check 2 holds(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, [clearance])
- check 2 holds(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, [clearance])
- check 2 holds(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, [requester])
- check 2 holds(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, [clearance])

### check 2 fails(?D, ?E)

No answers.

### check 3 holds(?D)

- check 3 holds([Bob])
- check 3 holds([Mallory])

### check 3 fails(?D)

No answers.

### check 4 holds(?D, ?E, ?F)

- check 4 holds([Alice], 3, <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)
- check 4 holds([Carol], 3, <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)
- check 4 holds([Bob], 3, <urn:eyemind:message-log:checked-badges-md.trig#message4/payload>)
- check 4 holds([Mallory], 3, <urn:eyemind:message-log:checked-badges-md.trig#message5/payload>)
- check 4 holds([Mallory], 3, <urn:eyemind:message-log:checked-badges-md.trig#message7/payload>)

### check 4 fails(?D, ?E, ?F)

No answers.

### check 5 holds(?D, ?E)

- check 5 holds(5, changed after it was signed)
- check 5 holds(7, not signed)
- check 5 holds(4, not meant for doors)

### check 5 fails(?D, ?E)

No answers.

## Calls

### question 1(?A)

- question 1([Alice])
- question 1([Carol])

### granted(?B)

- granted([Alice])
- granted([Carol])

### asks(?C)

- asks([Alice])
- asks([Bob])
- asks([Carol])
- asks([Mallory])

### cleared([Alice])

Yes.

### cleared([Bob])

No.

### cleared([Carol])

Yes.

### cleared([Mallory])

No.

### accepted(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, [requester])

Yes.

### signer(?D, ?E)

- signer(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, [HR office])
- signer(<urn:eyemind:message-log:checked-badges-md.trig#message3/payload>, [head office])
- signer(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, [HR office])
- signer(<urn:eyemind:message-log:checked-badges-md.trig#message6/payload>, [Mallory])
- signer(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, [badge readers])
- signer(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, [partner firm])

### vouched(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, <https://example.org/badges#partnerKey>, ?F)

- vouched(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, <https://example.org/badges#partnerKey>, [head office])

### accepted(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, [clearance])

Yes.

### forDoors(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)

Yes.

### accepted(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, [clearance])

Yes.

### forDoors(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)

Yes.

### accepted(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, [clearance])

Yes.

### forDoors(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>)

No.

### accepted(<urn:eyemind:message-log:checked-badges-md.trig#message5/payload>, [clearance])

No.

### accepted(<urn:eyemind:message-log:checked-badges-md.trig#message7/payload>, [clearance])

No.

### question 2(?G)

- question 2([Bob])
- question 2([Mallory])

### refused(?H)

- refused([Bob])
- refused([Mallory])

### question 3(?I, ?J)

- question 3(5, changed after it was signed)
- question 3(7, not signed)
- question 3(4, not meant for doors)

### unused(?K, ?L)

- unused(5, changed after it was signed)
- unused(7, not signed)
- unused(4, not meant for doors)

### about(?M, ?N)

- about(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, 1)
- about(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, 2)
- about(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, 4)
- about(<urn:eyemind:message-log:checked-badges-md.trig#message5/payload>, 5)
- about(<urn:eyemind:message-log:checked-badges-md.trig#message7/payload>, 7)

### carriesSignature(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)

Yes.

### carriesSignature(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)

Yes.

### carriesSignature(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>)

Yes.

### carriesSignature(<urn:eyemind:message-log:checked-badges-md.trig#message5/payload>)

Yes.

### carriesSignature(<urn:eyemind:message-log:checked-badges-md.trig#message7/payload>)

No.

### signedByParty(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)

Yes.

### signer(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, ?O)

- signer(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, [HR office])

### signer(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, ?O)

- signer(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, [partner firm])

### signer(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, ?O)

- signer(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, [HR office])

### signer(<urn:eyemind:message-log:checked-badges-md.trig#message5/payload>, ?O)

No answers.

### signer(<urn:eyemind:message-log:checked-badges-md.trig#message7/payload>, ?O)

No answers.

### check 1 holds(?P)

- check 1 holds([Alice])
- check 1 holds([Carol])

### check 1 fails(?Q)

No answers.

### check 1 holds([Alice])

Yes.

### check 1 holds([Carol])

Yes.

### check 2 holds(?R, ?S)

- check 2 holds(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, [clearance])
- check 2 holds(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, [clearance])
- check 2 holds(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, [requester])
- check 2 holds(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, [clearance])

### accepted(?T, ?U)

- accepted(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, [clearance])
- accepted(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, [clearance])
- accepted(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, [requester])
- accepted(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, [clearance])

### md:count("\[\]", ?V)

- md:count("\[\]", 0)

### check 2 fails(?W, ?X)

No answers.

### check 2 holds(<urn:eyemind:message-log:checked-badges-md.trig#message1/payload>, [clearance])

Yes.

### check 2 holds(<urn:eyemind:message-log:checked-badges-md.trig#message4/payload>, [clearance])

Yes.

### check 2 holds(<urn:eyemind:message-log:checked-badges-md.trig#message8/payload>, [requester])

Yes.

### check 2 holds(<urn:eyemind:message-log:checked-badges-md.trig#message2/payload>, [clearance])

Yes.

### check 3 holds(?Y)

- check 3 holds([Bob])
- check 3 holds([Mallory])

### granted([Bob])

No.

### granted([Mallory])

No.

### check 3 fails(?Z)

No answers.

### check 3 holds([Bob])

Yes.

### check 3 holds([Mallory])

Yes.

### check 4 holds(?A1, ?B1, ?C1)

- check 4 holds([Alice], 3, <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)
- check 4 holds([Carol], 3, <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)
- check 4 holds([Bob], 3, <urn:eyemind:message-log:checked-badges-md.trig#message4/payload>)
- check 4 holds([Mallory], 3, <urn:eyemind:message-log:checked-badges-md.trig#message5/payload>)
- check 4 holds([Mallory], 3, <urn:eyemind:message-log:checked-badges-md.trig#message7/payload>)

### md:count(\["\[\]"\], ?D1)

- md:count(\["\[\]"\], 1)

### md:count(\[`bnode('checked-badges-md.trig#message1', 'message')`\], ?E1)

- md:count(\[`bnode('checked-badges-md.trig#message1', 'message')`\], 1)

### unused(1, ?F1)

No answers.

### md:count(\[`bnode('checked-badges-md.trig#message2', 'message')`\], ?E1)

- md:count(\[`bnode('checked-badges-md.trig#message2', 'message')`\], 1)

### unused(2, ?F1)

No answers.

### unused(4, ?F1)

- unused(4, not meant for doors)

### md:count(\[not meant for doors\], ?G1)

- md:count(\[not meant for doors\], 1)

### md:count(\[`bnode('checked-badges-md.trig#message5', 'message')`\], ?E1)

- md:count(\[`bnode('checked-badges-md.trig#message5', 'message')`\], 1)

### unused(5, ?F1)

- unused(5, changed after it was signed)

### md:count(\[changed after it was signed\], ?G1)

- md:count(\[changed after it was signed\], 1)

### md:count(\[`bnode('checked-badges-md.trig#message7', 'message')`\], ?E1)

- md:count(\[`bnode('checked-badges-md.trig#message7', 'message')`\], 1)

### unused(7, ?F1)

- unused(7, not signed)

### md:count(\[not signed\], ?G1)

- md:count(\[not signed\], 1)

### check 4 fails(?H1, ?I1, ?J1)

No answers.

### check 4 holds([Alice], 3, <urn:eyemind:message-log:checked-badges-md.trig#message1/payload>)

Yes.

### check 4 holds([Carol], 3, <urn:eyemind:message-log:checked-badges-md.trig#message2/payload>)

Yes.

### check 4 holds([Bob], 3, <urn:eyemind:message-log:checked-badges-md.trig#message4/payload>)

Yes.

### check 4 holds([Mallory], 3, <urn:eyemind:message-log:checked-badges-md.trig#message5/payload>)

Yes.

### check 4 holds([Mallory], 3, <urn:eyemind:message-log:checked-badges-md.trig#message7/payload>)

Yes.

### check 5 holds(?K1, ?L1)

- check 5 holds(5, changed after it was signed)
- check 5 holds(7, not signed)
- check 5 holds(4, not meant for doors)

### check 5 fails(?M1, ?N1)

No answers.

### check 5 holds(5, changed after it was signed)

Yes.

### check 5 holds(7, not signed)

Yes.

### check 5 holds(4, not meant for doors)

Yes.

### granted([Alice])

Yes.

### granted([Carol])

Yes.

[Alice]: https://example.org/badges#alice
[Carol]: https://example.org/badges#carol
[Bob]: https://example.org/badges#bob
[Mallory]: https://example.org/badges#mallory
[clearance]: https://example.org/badges#clearance
[requester]: https://example.org/badges#requester
[badge readers]: https://example.org/badges#readers
[HR office]: https://example.org/badges#hrOffice
[access control]: https://w3id.org/dpv#EnforceAccessControl
[partner firm]: https://example.org/badges#partnerFirm
[head office]: https://example.org/badges#headOffice
