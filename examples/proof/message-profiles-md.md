# Proof in Logic Markdown

## Answers

### known(?name, ?document, ?date)

- known(Alice, <https://alice.example/profile>, 2026-12-30)
- known(Bob, <https://bob.example/>, 2026-12-29)

### unknown(?name)

- unknown(Carol)

## Check results

### known(?name, ?document, ?date)

- [x] known(Alice, <https://alice.example/profile>, 2026-12-30)
- [x] known(Bob, <https://bob.example/>, 2026-12-29)

### unknown(?name)

- [x] unknown(Carol)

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

### check 1 holds(Alice, <https://alice.example/profile>, 2026-12-30)

Clause 24, line 48 of file 1:

?name = Alice, ?document = <https://alice.example/profile>, ?date = 2026-12-30, ?anyDocument = ?A, ?anyDate = ?B, `List0` = \[\[<https://alice.example/profile>, 2026-12-30\]\], `Total0` = 1

- known(Alice, <https://alice.example/profile>, 2026-12-30)
- every \[?A, ?B\] for known(Alice, ?A, ?B): \[\[<https://alice.example/profile>, 2026-12-30\]\]
- 1 = count(\[\[<https://alice.example/profile>, 2026-12-30\]\])
- 1 = 1

### check 1 holds(Bob, <https://bob.example/>, 2026-12-29)

Clause 24, line 48 of file 1:

?name = Bob, ?document = <https://bob.example/>, ?date = 2026-12-29, ?anyDocument = ?A, ?anyDate = ?B, `List0` = \[\[<https://bob.example/>, 2026-12-29\]\], `Total0` = 1

- known(Bob, <https://bob.example/>, 2026-12-29)
- every \[?A, ?B\] for known(Bob, ?A, ?B): \[\[<https://bob.example/>, 2026-12-29\]\]
- 1 = count(\[\[<https://bob.example/>, 2026-12-29\]\])
- 1 = 1

### check 2 holds(Carol)

Clause 28, line 54 of file 1:

?name = Carol, ?document = ?C, ?date = ?D, `List0` = "\[\]", `Total0` = 0

- unknown(Carol)
- every \[?C, ?D\] for known(Carol, ?C, ?D): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?E, ?F, ?G)

- question 1(Alice, <https://alice.example/profile>, 2026-12-30)
- question 1(Bob, <https://bob.example/>, 2026-12-29)

### known(?E, ?F, ?G)

- known(Alice, <https://alice.example/profile>, 2026-12-30)
- known(Bob, <https://bob.example/>, 2026-12-29)

### retrieved(?E, ?F, ?G)

- retrieved(<urn:eyemind:message-log:message-profiles-md.trig#message1/payload>, <https://alice.example/profile>, 2026-12-30)
- retrieved(<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>, <https://bob.example/>, 2026-12-29)

### question 2(?E)

- question 2(Carol)

### unknown(?E)

- unknown(Carol)

### traced(?E)

- traced(<urn:eyemind:message-log:message-profiles-md.trig#message1/payload>)
- traced(<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>)

### check 1 holds(?E, ?F, ?G)

- check 1 holds(Alice, <https://alice.example/profile>, 2026-12-30)
- check 1 holds(Bob, <https://bob.example/>, 2026-12-29)

### check 1 fails(?E, ?F, ?G)

No answers.

### check 2 holds(?E)

- check 2 holds(Carol)

### check 2 fails(?E)

No answers.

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

### check 1 holds(?N, ?O, ?P)

- check 1 holds(Alice, <https://alice.example/profile>, 2026-12-30)
- check 1 holds(Bob, <https://bob.example/>, 2026-12-29)

### known(Alice, ?Q, ?R)

- known(Alice, <https://alice.example/profile>, 2026-12-30)

### md:count(\[\[<https://alice.example/profile>, 2026-12-30\]\], ?S)

- md:count(\[\[<https://alice.example/profile>, 2026-12-30\]\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?T)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?U)

- md:srl\_compare(1, 1, "=")

### known(Bob, ?Q, ?R)

- known(Bob, <https://bob.example/>, 2026-12-29)

### md:count(\[\[<https://bob.example/>, 2026-12-29\]\], ?S)

- md:count(\[\[<https://bob.example/>, 2026-12-29\]\], 1)

### check 1 fails(?V, ?W, ?X)

No answers.

### check 1 holds(Alice, <https://alice.example/profile>, 2026-12-30)

Yes.

### check 1 holds(Bob, <https://bob.example/>, 2026-12-29)

Yes.

### check 2 holds(?Y)

- check 2 holds(Carol)

### known(Carol, ?Z, ?A1)

No answers.

### md:count("\[\]", ?B1)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?C1)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?D1)

- md:srl\_compare(0, 0, "=")

### check 2 fails(?E1)

No answers.

### check 2 holds(Carol)

Yes.
