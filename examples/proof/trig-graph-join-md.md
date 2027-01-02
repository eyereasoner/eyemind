# Proof in Logic Markdown

## Answers

### reported(?sensor, ?station, ?value)

- reported([sensor 1], [station 7], 21.5)

### anonymous(?sensor, ?envelope)

- anonymous([sensor 2], [the loose envelope])

## Check results

### reported(?sensor, ?station, ?value)

- [x] reported([sensor 1], [station 7], 21.5)

## Steps

### question 1([sensor 1], [station 7], 21.5)

Clause 7, line 31:

?sensor = [sensor 1], ?station = [station 7], ?value = 21.5

- reported([sensor 1], [station 7], 21.5)

### reported([sensor 1], [station 7], 21.5)

Clause 4, line 15:

?sensor = [sensor 1], ?value = 21.5, ?envelope = [the envelope], ?station = [station 7]

- temperature([sensor 1], 21.5, [the envelope])
- sender([the envelope], [station 7])

### question 2([sensor 2], [the loose envelope])

Clause 9, line 32:

?sensor = [sensor 2], ?envelope = [the loose envelope]

- anonymous([sensor 2], [the loose envelope])

### anonymous([sensor 2], [the loose envelope])

Clause 6, line 24:

?sensor = [sensor 2], ?value = 19, ?envelope = [the loose envelope]

- temperature([sensor 2], 19, [the loose envelope])
- not signed([the loose envelope])

### signed([the envelope])

Clause 5, line 20:

?envelope = [the envelope], ?station = [station 7]

- sender([the envelope], [station 7])

### check 1 holds([sensor 1], [station 7], 21.5)

Clause 11, line 38:

?sensor = [sensor 1], ?station = [station 7], ?value = 21.5, ?envelope = [the envelope], ?a = ?A, ?b = ?B, ?c = ?C, `List0` = \[\[[sensor 1], [station 7], 21.5\]\], `Total0` = 1, ?d = ?D, ?e = ?E, `List1` = \[\[[sensor 2], [the loose envelope]\]\], `Total1` = 1, ?f = ?F, ?g = ?G, ?h = ?H, `List2` = \[\[[sensor 1], 21.5, [the envelope]\], \[[sensor 2], 19, [the loose envelope]\]\], `Total2` = 2

- reported([sensor 1], [station 7], 21.5)
- temperature([sensor 1], 21.5, [the envelope])
- every \[?A, ?B, ?C\] for reported(?A, ?B, ?C): \[\[[sensor 1], [station 7], 21.5\]\]
- 1 = count(\[\[[sensor 1], [station 7], 21.5\]\])
- every \[?D, ?E\] for anonymous(?D, ?E): \[\[[sensor 2], [the loose envelope]\]\]
- 1 = count(\[\[[sensor 2], [the loose envelope]\]\])
- every \[?F, ?G, ?H\] for temperature(?F, ?G, ?H): \[\[[sensor 1], 21.5, [the envelope]\], \[[sensor 2], 19, [the loose envelope]\]\]
- 2 = count(\[\[[sensor 1], 21.5, [the envelope]\], \[[sensor 2], 19, [the loose envelope]\]\])
- 1 + 1 = 2

## Derived facts

### question 1(?I, ?J, ?K)

- question 1([sensor 1], [station 7], 21.5)

### reported(?I, ?J, ?K)

- reported([sensor 1], [station 7], 21.5)

### question 2(?I, ?J)

- question 2([sensor 2], [the loose envelope])

### anonymous(?I, ?J)

- anonymous([sensor 2], [the loose envelope])

### signed(?I)

- signed([the envelope])

### check 1 holds(?I, ?J, ?K)

- check 1 holds([sensor 1], [station 7], 21.5)

### check 1 fails(?I, ?J, ?K)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1([sensor 1], [station 7], 21.5)

### reported(?D, ?E, ?F)

- reported([sensor 1], [station 7], 21.5)

### question 2(?G, ?H)

- question 2([sensor 2], [the loose envelope])

### anonymous(?I, ?J)

- anonymous([sensor 2], [the loose envelope])

### signed([the envelope])

Yes.

### signed([the loose envelope])

No.

### check 1 holds(?K, ?L, ?M)

- check 1 holds([sensor 1], [station 7], 21.5)

### md:count(\[\[[sensor 1], [station 7], 21.5\]\], ?N)

- md:count(\[\[[sensor 1], [station 7], 21.5\]\], 1)

### md:count(\[\[[sensor 2], [the loose envelope]\]\], ?O)

- md:count(\[\[[sensor 2], [the loose envelope]\]\], 1)

### md:count(\[\[[sensor 1], 21.5, [the envelope]\], \[[sensor 2], 19, [the loose envelope]\]\], ?P)

- md:count(\[\[[sensor 1], 21.5, [the envelope]\], \[[sensor 2], 19, [the loose envelope]\]\], 2)

### md:compare(eq, md:native(`add(1, 1)`, \[1, 1\]), 2)

Yes.

### md:eval(md:native(`add(1, 1)`, \[1, 1\]), ?Q)

- md:eval(md:native(`add(1, 1)`, \[1, 1\]), 2)

### md:all\_native(\[1, 1\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:order(2, 2, ?R)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?S)

- md:srl\_compare(2, 2, "=")

### check 1 fails(?T, ?U, ?V)

No answers.

### check 1 holds([sensor 1], [station 7], 21.5)

Yes.

### reported([sensor 1], [station 7], 21.5)

Yes.

### anonymous([sensor 1], [the envelope])

No.

### anonymous([sensor 2], [the loose envelope])

Yes.

[sensor 1]: https://example.org/sensor1
[station 7]: https://example.org/station7
[sensor 2]: https://example.org/sensor2
[the loose envelope]: https://example.org/looseGraph
[the envelope]: https://example.org/sensorGraph
