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

### name(?person, ?name, ?graph, ?message)

- [x] name(<https://alice.example/profile#me>, Alice, <https://alice.example/profile#me>, <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>)
- [x] name(<https://bob.example/#me>, Bob, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message2/payload>)
- [x] name(<https://carol.example/#me>, Carol, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message4/payload>)

### stream(?stream)

- [x] stream(<https://example.org/profile#names>)

### about(?it, ?digest, "default graph", ?report)

- [x] about(`bnode('message-profiles-md.trig#message3', 'other')`, 1383446f0034ad197ba0dd39428200b8b7fe6119f2da3e58d04e4b68fa0f3abf, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message3/payload>)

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

### check 3 holds(<https://alice.example/profile#me>, Alice, <https://alice.example/profile#me>, <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>)

Clause 32, line 60 of file 1:

?person = <https://alice.example/profile#me>, ?name = Alice, ?graph = <https://alice.example/profile#me>, ?message = <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>, ?document = ?E, ?date = ?F, `List0` = \[\[<https://alice.example/profile>, 2026-12-30\]\], `Total0` = 1, `List1` = "\[\]", `Total1` = 0

- name(<https://alice.example/profile#me>, Alice, <https://alice.example/profile#me>, <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>)
- every \[?E, ?F\] for known(Alice, ?E, ?F): \[\[<https://alice.example/profile>, 2026-12-30\]\]
- 1 = count(\[\[<https://alice.example/profile>, 2026-12-30\]\])
- every "\[\]" for unknown(Alice): \[\]
- 0 = count(\[\])
- 1 = 1 + 0

### check 3 holds(<https://bob.example/#me>, Bob, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message2/payload>)

Clause 32, line 60 of file 1:

?person = <https://bob.example/#me>, ?name = Bob, ?graph = default graph, ?message = <urn:eyemind:message-log:message-profiles-md.trig#message2/payload>, ?document = ?E, ?date = ?F, `List0` = \[\[<https://bob.example/>, 2026-12-29\]\], `Total0` = 1, `List1` = "\[\]", `Total1` = 0

- name(<https://bob.example/#me>, Bob, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message2/payload>)
- every \[?E, ?F\] for known(Bob, ?E, ?F): \[\[<https://bob.example/>, 2026-12-29\]\]
- 1 = count(\[\[<https://bob.example/>, 2026-12-29\]\])
- every "\[\]" for unknown(Bob): \[\]
- 0 = count(\[\])
- 1 = 1 + 0

### check 3 holds(<https://carol.example/#me>, Carol, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message4/payload>)

Clause 32, line 60 of file 1:

?person = <https://carol.example/#me>, ?name = Carol, ?graph = default graph, ?message = <urn:eyemind:message-log:message-profiles-md.trig#message4/payload>, ?document = ?E, ?date = ?F, `List0` = "\[\]", `Total0` = 0, `List1` = \["\[\]"\], `Total1` = 1

- name(<https://carol.example/#me>, Carol, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message4/payload>)
- every \[?E, ?F\] for known(Carol, ?E, ?F): \[\]
- 0 = count(\[\])
- every "\[\]" for unknown(Carol): \["\[\]"\]
- 1 = count(\["\[\]"\])
- 1 = 0 + 1

### check 4 holds(<https://example.org/profile#names>)

Clause 36, line 27 of file 2:

?stream = <https://example.org/profile#names>, ?it = ?G, ?message = ?H, `List0` = \[\[`bnode('message-profiles-md.trig#message1', 'message')`, <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>\]\], `Total0` = 1, ?it_1 = ?I, ?message_1 = ?J, ?document = ?K, ?date = ?L, `List1` = \[\[`bnode('message-profiles-md.trig#message1', 'message')`, <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>, <https://alice.example/profile>, 2026-12-30\]\]

- stream(<https://example.org/profile#names>)
- every \[?G, ?H\] for itself(?G, default graph, ?H): \[\[`bnode('message-profiles-md.trig#message1', 'message')`, <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>\]\]
- 1 = count(\[\[`bnode('message-profiles-md.trig#message1', 'message')`, <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>\]\])
- every \[?I, ?J, ?K, ?L\] for itself(?I, default graph, ?J), retrieved(?J, ?K, ?L): \[\[`bnode('message-profiles-md.trig#message1', 'message')`, <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>, <https://alice.example/profile>, 2026-12-30\]\]
- 1 = count(\[\[`bnode('message-profiles-md.trig#message1', 'message')`, <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>, <https://alice.example/profile>, 2026-12-30\]\])

### check 5 holds(`bnode('message-profiles-md.trig#message3', 'other')`, 1383446f0034ad197ba0dd39428200b8b7fe6119f2da3e58d04e4b68fa0f3abf, <urn:eyemind:message-log:message-profiles-md.trig#message3/payload>)

Clause 40, line 26 of file 3:

?it = `bnode('message-profiles-md.trig#message3', 'other')`, ?digest = 1383446f0034ad197ba0dd39428200b8b7fe6119f2da3e58d04e4b68fa0f3abf, ?report = <urn:eyemind:message-log:message-profiles-md.trig#message3/payload>, ?message = ?M, `List0` = \[<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>\], `Total0` = 1, ?message_1 = ?N, ?document = ?O, ?date = ?P, `List1` = \[\[<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>, <https://bob.example/>, 2026-12-29\]\]

- about(`bnode('message-profiles-md.trig#message3', 'other')`, 1383446f0034ad197ba0dd39428200b8b7fe6119f2da3e58d04e4b68fa0f3abf, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message3/payload>)
- every ?M for digest(?M, 1383446f0034ad197ba0dd39428200b8b7fe6119f2da3e58d04e4b68fa0f3abf): \[<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>\]
- 1 = count(\[<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>\])
- every \[?N, ?O, ?P\] for digest(?N, 1383446f0034ad197ba0dd39428200b8b7fe6119f2da3e58d04e4b68fa0f3abf), retrieved(?N, ?O, ?P): \[\[<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>, <https://bob.example/>, 2026-12-29\]\]
- 1 = count(\[\[<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>, <https://bob.example/>, 2026-12-29\]\])

## Derived facts

### question 1(?Q, ?R, ?S)

- question 1(Alice, <https://alice.example/profile>, 2026-12-30)
- question 1(Bob, <https://bob.example/>, 2026-12-29)

### known(?Q, ?R, ?S)

- known(Alice, <https://alice.example/profile>, 2026-12-30)
- known(Bob, <https://bob.example/>, 2026-12-29)

### retrieved(?Q, ?R, ?S)

- retrieved(<urn:eyemind:message-log:message-profiles-md.trig#message1/payload>, <https://alice.example/profile>, 2026-12-30)
- retrieved(<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>, <https://bob.example/>, 2026-12-29)

### question 2(?Q)

- question 2(Carol)

### unknown(?Q)

- unknown(Carol)

### traced(?Q)

- traced(<urn:eyemind:message-log:message-profiles-md.trig#message1/payload>)
- traced(<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>)

### check 1 holds(?Q, ?R, ?S)

- check 1 holds(Alice, <https://alice.example/profile>, 2026-12-30)
- check 1 holds(Bob, <https://bob.example/>, 2026-12-29)

### check 1 fails(?Q, ?R, ?S)

No answers.

### check 2 holds(?Q)

- check 2 holds(Carol)

### check 2 fails(?Q)

No answers.

### check 3 holds(?Q, ?R, ?S, ?T)

- check 3 holds(<https://alice.example/profile#me>, Alice, <https://alice.example/profile#me>, <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>)
- check 3 holds(<https://bob.example/#me>, Bob, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message2/payload>)
- check 3 holds(<https://carol.example/#me>, Carol, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message4/payload>)

### check 3 fails(?Q, ?R, ?S, ?T)

No answers.

### check 4 holds(?Q)

- check 4 holds(<https://example.org/profile#names>)

### check 4 fails(?Q)

No answers.

### check 5 holds(?Q, ?R, ?S)

- check 5 holds(`bnode('message-profiles-md.trig#message3', 'other')`, 1383446f0034ad197ba0dd39428200b8b7fe6119f2da3e58d04e4b68fa0f3abf, <urn:eyemind:message-log:message-profiles-md.trig#message3/payload>)

### check 5 fails(?Q, ?R, ?S)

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

### check 3 holds(?F1, ?G1, ?H1, ?I1)

- check 3 holds(<https://alice.example/profile#me>, Alice, <https://alice.example/profile#me>, <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>)
- check 3 holds(<https://bob.example/#me>, Bob, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message2/payload>)
- check 3 holds(<https://carol.example/#me>, Carol, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message4/payload>)

### unknown(Alice)

No.

### md:compare(eq, 1, md:native(`add(1, 0)`, \[1, 0\]))

Yes.

### md:eval(md:native(`add(1, 0)`, \[1, 0\]), ?J1)

- md:eval(md:native(`add(1, 0)`, \[1, 0\]), 1)

### md:all\_native(\[1, 0\])

Yes.

### md:all\_native("\[\]")

Yes.

### unknown(Bob)

No.

### unknown(Carol)

Yes.

### md:count(\["\[\]"\], ?K1)

- md:count(\["\[\]"\], 1)

### md:compare(eq, 1, md:native(`add(0, 1)`, \[0, 1\]))

Yes.

### md:eval(md:native(`add(0, 1)`, \[0, 1\]), ?L1)

- md:eval(md:native(`add(0, 1)`, \[0, 1\]), 1)

### md:all\_native(\[0, 1\])

Yes.

### check 3 fails(?M1, ?N1, ?O1, ?P1)

No answers.

### check 3 holds(<https://alice.example/profile#me>, Alice, <https://alice.example/profile#me>, <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>)

Yes.

### check 3 holds(<https://bob.example/#me>, Bob, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message2/payload>)

Yes.

### check 3 holds(<https://carol.example/#me>, Carol, default graph, <urn:eyemind:message-log:message-profiles-md.trig#message4/payload>)

Yes.

### check 4 holds(?Q1)

- check 4 holds(<https://example.org/profile#names>)

### md:count(\[\[`bnode('message-profiles-md.trig#message1', 'message')`, <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>\]\], ?R1)

- md:count(\[\[`bnode('message-profiles-md.trig#message1', 'message')`, <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>\]\], 1)

### md:count(\[\[`bnode('message-profiles-md.trig#message1', 'message')`, <urn:eyemind:message-log:message-profiles-md.trig#message1/payload>, <https://alice.example/profile>, 2026-12-30\]\], 1)

Yes.

### check 4 fails(?S1)

No answers.

### check 4 holds(<https://example.org/profile#names>)

Yes.

### check 5 holds(?T1, ?U1, ?V1)

- check 5 holds(`bnode('message-profiles-md.trig#message3', 'other')`, 1383446f0034ad197ba0dd39428200b8b7fe6119f2da3e58d04e4b68fa0f3abf, <urn:eyemind:message-log:message-profiles-md.trig#message3/payload>)

### md:count(\[<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>\], ?W1)

- md:count(\[<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>\], 1)

### md:count(\[\[<urn:eyemind:message-log:message-profiles-md.trig#message2/payload>, <https://bob.example/>, 2026-12-29\]\], 1)

Yes.

### check 5 fails(?X1, ?Y1, ?Z1)

No answers.

### check 5 holds(`bnode('message-profiles-md.trig#message3', 'other')`, 1383446f0034ad197ba0dd39428200b8b7fe6119f2da3e58d04e4b68fa0f3abf, <urn:eyemind:message-log:message-profiles-md.trig#message3/payload>)

Yes.
