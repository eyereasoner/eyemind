# Proof in Logic Markdown

## Answers

### known(?name, ?document, ?date)

- known(Alice, <https://alice.example/profile>, 2026-12-30)
- known(Bob, <https://bob.example/>, 2026-12-29)

### unknown(?name)

- unknown(Carol)

## Steps

### question 1(Alice, <https://alice.example/profile>, 2026-12-30)

Clause 20, line 41 of file 1:

?name = Alice, ?document = <https://alice.example/profile>, ?date = 2026-12-30

- known(Alice, <https://alice.example/profile>, 2026-12-30)

### known(Alice, <https://alice.example/profile>, 2026-12-30)

Clause 15, line 25 of file 1:

?person = <https://alice.example/profile#me>, ?name = Alice, ?graph = <https://alice.example/profile#me>, ?message = <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>, ?document = <https://alice.example/profile>, ?date = 2026-12-30

- name(<https://alice.example/profile#me>, Alice, <https://alice.example/profile#me>, <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>)
- retrieved(<urn:eyemind:message-log:message-profiles-md.trig#message1/payload>, <https://alice.example/profile>, 2026-12-30)

### retrieved(<urn:eyemind:message-log:message-profiles-md.trig#message1/payload>, <https://alice.example/profile>, 2026-12-30)

Clause 18, line 16 of file 2:

?stream = <https://example.org/profile#names>, ?it = `bnode('message-profiles-md.trig#message1', 'message')`, ?message = <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>, ?document = <https://alice.example/profile>, ?date = 2026-12-30

- stream(<https://example.org/profile#names>)
- itself(`bnode('message-profiles-md.trig#message1', 'message')`, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>)
- from(`bnode('message-profiles-md.trig#message1', 'message')`, <https://alice.example/profile>, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>)
- on(`bnode('message-profiles-md.trig#message1', 'message')`, 2026-12-30, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>)

### question 1(Bob, <https://bob.example/>, 2026-12-29)

Clause 20, line 41 of file 1:

?name = Bob, ?document = <https://bob.example/>, ?date = 2026-12-29

- known(Bob, <https://bob.example/>, 2026-12-29)

### known(Bob, <https://bob.example/>, 2026-12-29)

Clause 15, line 25 of file 1:

?person = <https://bob.example/#me>, ?name = Bob, ?graph = default graph, ?message = <urn:eyemind:message-log:message-profiles-md.trig#message2/payload>, ?document = <https://bob.example/>, ?date = 2026-12-29

- name(<https://bob.example/#me>, Bob, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message2/payload>)
- retrieved(<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>, <https://bob.example/>, 2026-12-29)

### retrieved(<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>, <https://bob.example/>, 2026-12-29)

Clause 19, line 15 of file 3:

?message = <urn:eyemind:message-log:message-profiles-md.trig#message2/payload>, ?digest = 1383446f0034ad197ba0dd39428200b8b7fe6119f2da3e58d04e4b68fa0f3abf, ?it = `bnode('message-profiles-md.trig#message3', 'other')`, ?report = <urn:eyemind:message-log:message-profiles-md.trig#message3/payload>, ?document = <https://bob.example/>, ?date = 2026-12-29

- digest(<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>, 1383446f0034ad197ba0dd39428200b8b7fe6119f2da3e58d04e4b68fa0f3abf)
- about(`bnode('message-profiles-md.trig#message3', 'other')`, 1383446f0034ad197ba0dd39428200b8b7fe6119f2da3e58d04e4b68fa0f3abf, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message3/payload>)
- from(`bnode('message-profiles-md.trig#message3', 'other')`, <https://bob.example/>, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message3/payload>)
- on(`bnode('message-profiles-md.trig#message3', 'other')`, 2026-12-29, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message3/payload>)

### question 2(Carol)

Clause 22, line 42 of file 1:

?name = Carol

- unknown(Carol)

### unknown(Carol)

Clause 17, line 34 of file 1:

?person = <https://carol.example/#me>, ?name = Carol, ?graph = default graph, ?message = <urn:eyemind:message-log:message-profiles-md.trig#message4/payload>

- name(<https://carol.example/#me>, Carol, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message4/payload>)
- not traced(<urn:eyemind:message-log:message-profiles-md.trig#message4/payload>)

### traced(<urn:eyemind:message-log:message-profiles-md.trig#message1/payload>)

Clause 16, line 30 of file 1:

?message = <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>, ?document = <https://alice.example/profile>, ?date = 2026-12-30

- retrieved(<urn:eyemind:message-log:message-profiles-md.trig#message1/payload>, <https://alice.example/profile>, 2026-12-30)

### traced(<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>)

Clause 16, line 30 of file 1:

?message = <urn:eyemind:message-log:message-profiles-md.trig#message2/payload>, ?document = <https://bob.example/>, ?date = 2026-12-29

- retrieved(<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>, <https://bob.example/>, 2026-12-29)

## Derived facts

### question 1(?A, ?B, ?C)

- question 1(Alice, <https://alice.example/profile>, 2026-12-30)
- question 1(Bob, <https://bob.example/>, 2026-12-29)

### known(?A, ?B, ?C)

- known(Alice, <https://alice.example/profile>, 2026-12-30)
- known(Bob, <https://bob.example/>, 2026-12-29)

### retrieved(?A, ?B, ?C)

- retrieved(<urn:eyemind:message-log:message-profiles-md.trig#message1/payload>, <https://alice.example/profile>, 2026-12-30)
- retrieved(<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>, <https://bob.example/>, 2026-12-29)

### question 2(?A)

- question 2(Carol)

### unknown(?A)

- unknown(Carol)

### traced(?A)

- traced(<urn:eyemind:message-log:message-profiles-md.trig#message1/payload>)
- traced(<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>)

## Calls

### question 1(?A, ?B, ?C)

- question 1(Alice, <https://alice.example/profile>, 2026-12-30)
- question 1(Bob, <https://bob.example/>, 2026-12-29)

### known(?D, ?E, ?F)

- known(Alice, <https://alice.example/profile>, 2026-12-30)
- known(Bob, <https://bob.example/>, 2026-12-29)

### retrieved(<urn:eyemind:message-log:message-profiles-md.trig#message1/payload>, ?G, ?H)

- retrieved(<urn:eyemind:message-log:message-profiles-md.trig#message1/payload>, <https://alice.example/profile>, 2026-12-30)

### retrieved(<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>, ?G, ?H)

- retrieved(<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>, <https://bob.example/>, 2026-12-29)

### retrieved(<urn:eyemind:message-log:message-profiles-md.trig#message4/payload>, ?G, ?H)

No answers.

### question 2(?I)

- question 2(Carol)

### unknown(?J)

- unknown(Carol)

### traced(<urn:eyemind:message-log:message-profiles-md.trig#message1/payload>)

Yes.

### traced(<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>)

Yes.

### traced(<urn:eyemind:message-log:message-profiles-md.trig#message4/payload>)

No.

### retrieved(?K, ?L, ?M)

- retrieved(<urn:eyemind:message-log:message-profiles-md.trig#message1/payload>, <https://alice.example/profile>, 2026-12-30)
- retrieved(<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>, <https://bob.example/>, 2026-12-29)
