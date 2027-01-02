# Proof in Logic Markdown

## Answers

### card(?item, ?title)

- card([harbor map], Harbor map)
- card([interview], Dockside interview)

### address(?item, ?address)

- address([harbor map], [the copy])

## Check results

### card(?item, ?title)

- [x] card([harbor map], Harbor map)
- [x] card([interview], Dockside interview)

### address(?item, ?address)

- [x] address([harbor map], [the copy])

## Steps

### question 1([harbor map], Harbor map)

Clause 18, line 36:

?item = [harbor map], ?title = Harbor map

- card([harbor map], Harbor map)

### card([harbor map], Harbor map)

Clause 16, line 22:

?item = [harbor map], ?collection = [local history], ?title = Harbor map

- collection([harbor map], [local history])
- chosen([local history])
- public([harbor map], true)
- title([harbor map], Harbor map)

### question 1([interview], Dockside interview)

Clause 18, line 36:

?item = [interview], ?title = Dockside interview

- card([interview], Dockside interview)

### card([interview], Dockside interview)

Clause 16, line 22:

?item = [interview], ?collection = [oral history], ?title = Dockside interview

- collection([interview], [oral history])
- chosen([oral history])
- public([interview], true)
- title([interview], Dockside interview)

### question 2([harbor map], [the copy])

Clause 20, line 37:

?item = [harbor map], ?address = [the copy]

- address([harbor map], [the copy])

### address([harbor map], [the copy])

Clause 17, line 29:

?item = [harbor map], ?title = Harbor map, ?address = [the copy]

- card([harbor map], Harbor map)
- copy([harbor map], [the copy])

### check 1 holds([harbor map], Harbor map)

Clause 22, line 43:

?item = [harbor map], ?title = Harbor map, `List0` = "\[\]", `Total0` = 0, `List1` = "\[\]", `Total1` = 0

- card([harbor map], Harbor map)
- every "\[\]" for public([harbor map], false): \[\]
- 0 = count(\[\])
- 0 = 0
- every "\[\]" for collection([harbor map], [astronomy]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds([interview], Dockside interview)

Clause 22, line 43:

?item = [interview], ?title = Dockside interview, `List0` = "\[\]", `Total0` = 0, `List1` = "\[\]", `Total1` = 0

- card([interview], Dockside interview)
- every "\[\]" for public([interview], false): \[\]
- 0 = count(\[\])
- 0 = 0
- every "\[\]" for collection([interview], [astronomy]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds([harbor map], [the copy])

Clause 26, line 48:

?item = [harbor map], ?address = [the copy], `List0` = "\[\]", `Total0` = 0

- address([harbor map], [the copy])
- every "\[\]" for public([harbor map], false): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?A, ?B)

- question 1([harbor map], Harbor map)
- question 1([interview], Dockside interview)

### card(?A, ?B)

- card([harbor map], Harbor map)
- card([interview], Dockside interview)

### question 2(?A, ?B)

- question 2([harbor map], [the copy])

### address(?A, ?B)

- address([harbor map], [the copy])

### check 1 holds(?A, ?B)

- check 1 holds([harbor map], Harbor map)
- check 1 holds([interview], Dockside interview)

### check 1 fails(?A, ?B)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds([harbor map], [the copy])

### check 2 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1([harbor map], Harbor map)
- question 1([interview], Dockside interview)

### card(?C, ?D)

- card([harbor map], Harbor map)
- card([interview], Dockside interview)

### question 2(?E, ?F)

- question 2([harbor map], [the copy])

### address(?G, ?H)

- address([harbor map], [the copy])

### check 1 holds(?I, ?J)

- check 1 holds([harbor map], Harbor map)
- check 1 holds([interview], Dockside interview)

### md:count("\[\]", ?K)

- md:count("\[\]", 0)

### check 1 fails(?L, ?M)

No answers.

### check 1 holds([harbor map], Harbor map)

Yes.

### check 1 holds([interview], Dockside interview)

Yes.

### check 2 holds(?N, ?O)

- check 2 holds([harbor map], [the copy])

### check 2 fails(?P, ?Q)

No answers.

### check 2 holds([harbor map], [the copy])

Yes.

### card([harbor map], Harbor map)

Yes.

### card([interview], Dockside interview)

Yes.

### card([star chart], Star chart)

No.

### address([harbor map], [the copy])

Yes.

[harbor map]: https://example.org/catalog#harborMap
[interview]: https://example.org/catalog#dockInterview
[the copy]: https://example.org/library/harbor-map
[local history]: https://example.org/catalog#localHistory
[oral history]: https://example.org/catalog#oralHistory
[astronomy]: https://example.org/catalog#astronomy
[star chart]: https://example.org/catalog#starChart
