# Proof in Logic Markdown

## Answers

### under(?word, ?wide)

- under([cycling], [active travel])
- under([active travel], [travel])
- under([cycling], [travel])

### equal(?a, ?b)

- equal([cycling], [biking])
- equal([biking], [bike travel])
- equal([biking], [cycling])
- equal([bike travel], [biking])
- equal([cycling], [bike travel])
- equal([cycling], [cycling])
- equal([biking], [biking])
- equal([bike travel], [bike travel])
- equal([bike travel], [cycling])

### related(?a, ?b)

- related([walking], [cycling])
- related([cycling], [walking])

### listed(?word, ?top)

- listed([cycling], [travel])

## Check results

### under(?word, ?wide)

- [x] under([cycling], [active travel])
- [x] under([active travel], [travel])
- [x] under([cycling], [travel])

### equal(?a, ?b)

- [x] equal([cycling], [biking])
- [x] equal([biking], [bike travel])
- [x] equal([biking], [cycling])
- [x] equal([bike travel], [biking])
- [x] equal([cycling], [bike travel])
- [x] equal([cycling], [cycling])
- [x] equal([biking], [biking])
- [x] equal([bike travel], [bike travel])
- [x] equal([bike travel], [cycling])

### related(?a, ?b)

- [x] related([walking], [cycling])
- [x] related([cycling], [walking])

## Steps

### question 1([cycling], [active travel])

Clause 17, line 60:

?word = [cycling], ?wide = [active travel]

- under([cycling], [active travel])

### under([cycling], [active travel])

Clause 9, line 18:

?word = [cycling], ?wide = [active travel]

- broader([cycling], [active travel])

### question 1([active travel], [travel])

Clause 17, line 60:

?word = [active travel], ?wide = [travel]

- under([active travel], [travel])

### under([active travel], [travel])

Clause 9, line 18:

?word = [active travel], ?wide = [travel]

- broader([active travel], [travel])

### question 1([cycling], [travel])

Clause 17, line 60:

?word = [cycling], ?wide = [travel]

- under([cycling], [travel])

### under([cycling], [travel])

Clause 10, line 22:

?word = [cycling], ?between = [active travel], ?wide = [travel]

- broader([cycling], [active travel])
- under([active travel], [travel])

### question 2([cycling], [biking])

Clause 19, line 61:

?a = [cycling], ?b = [biking]

- equal([cycling], [biking])

### equal([cycling], [biking])

Clause 11, line 29:

?a = [cycling], ?b = [biking]

- match([cycling], [biking])

### question 2([biking], [bike travel])

Clause 19, line 61:

?a = [biking], ?b = [bike travel]

- equal([biking], [bike travel])

### equal([biking], [bike travel])

Clause 11, line 29:

?a = [biking], ?b = [bike travel]

- match([biking], [bike travel])

### question 2([biking], [cycling])

Clause 19, line 61:

?a = [biking], ?b = [cycling]

- equal([biking], [cycling])

### equal([biking], [cycling])

Clause 12, line 33:

?a = [cycling], ?b = [biking]

- match([cycling], [biking])

### question 2([bike travel], [biking])

Clause 19, line 61:

?a = [bike travel], ?b = [biking]

- equal([bike travel], [biking])

### equal([bike travel], [biking])

Clause 12, line 33:

?a = [biking], ?b = [bike travel]

- match([biking], [bike travel])

### question 2([cycling], [bike travel])

Clause 19, line 61:

?a = [cycling], ?b = [bike travel]

- equal([cycling], [bike travel])

### equal([cycling], [bike travel])

Clause 13, line 37:

?a = [cycling], ?b = [biking], ?c = [bike travel]

- equal([cycling], [biking])
- equal([biking], [bike travel])

### question 2([cycling], [cycling])

Clause 19, line 61:

?a = [cycling], ?b = [cycling]

- equal([cycling], [cycling])

### equal([cycling], [cycling])

Clause 13, line 37:

?a = [cycling], ?b = [biking], ?c = [cycling]

- equal([cycling], [biking])
- equal([biking], [cycling])

### question 2([biking], [biking])

Clause 19, line 61:

?a = [biking], ?b = [biking]

- equal([biking], [biking])

### equal([biking], [biking])

Clause 13, line 37:

?a = [biking], ?b = [bike travel], ?c = [biking]

- equal([biking], [bike travel])
- equal([bike travel], [biking])

### question 2([bike travel], [bike travel])

Clause 19, line 61:

?a = [bike travel], ?b = [bike travel]

- equal([bike travel], [bike travel])

### equal([bike travel], [bike travel])

Clause 13, line 37:

?a = [bike travel], ?b = [biking], ?c = [bike travel]

- equal([bike travel], [biking])
- equal([biking], [bike travel])

### question 2([bike travel], [cycling])

Clause 19, line 61:

?a = [bike travel], ?b = [cycling]

- equal([bike travel], [cycling])

### equal([bike travel], [cycling])

Clause 13, line 37:

?a = [bike travel], ?b = [biking], ?c = [cycling]

- equal([bike travel], [biking])
- equal([biking], [cycling])

### question 3([walking], [cycling])

Clause 21, line 62:

?a = [walking], ?b = [cycling]

- related([walking], [cycling])

### related([walking], [cycling])

Clause 14, line 42:

?a = [walking], ?b = [cycling]

- link([walking], [cycling])

### question 3([cycling], [walking])

Clause 21, line 62:

?a = [cycling], ?b = [walking]

- related([cycling], [walking])

### related([cycling], [walking])

Clause 15, line 46:

?a = [walking], ?b = [cycling]

- link([walking], [cycling])

### question 4([cycling], [travel])

Clause 23, line 63:

?word = [cycling], ?top = [travel]

- listed([cycling], [travel])

### listed([cycling], [travel])

Clause 16, line 52:

?collection = <https://example.org/transport#activeModes>, ?word = [cycling], ?top = [travel], ?scheme = <https://example.org/transport#scheme>

- member(<https://example.org/transport#activeModes>, [cycling])
- under([cycling], [travel])
- top(<https://example.org/transport#scheme>, [travel])

### check 1 holds([cycling], [active travel])

Clause 25, line 69:

?word = [cycling], ?wide = [active travel], ?next = [active travel], `List0` = "\[\]", `Total0` = 0

- under([cycling], [active travel])
- broader([cycling], [active travel])
- every "\[\]" for under([active travel], [cycling]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds([active travel], [travel])

Clause 25, line 69:

?word = [active travel], ?wide = [travel], ?next = [travel], `List0` = "\[\]", `Total0` = 0

- under([active travel], [travel])
- broader([active travel], [travel])
- every "\[\]" for under([travel], [active travel]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds([cycling], [travel])

Clause 25, line 69:

?word = [cycling], ?wide = [travel], ?next = [active travel], `List0` = "\[\]", `Total0` = 0

- under([cycling], [travel])
- broader([cycling], [active travel])
- every "\[\]" for under([travel], [cycling]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds([cycling], [biking])

Clause 29, line 74:

?a = [cycling], ?b = [biking]

- equal([cycling], [biking])
- equal([biking], [cycling])

### check 2 holds([biking], [bike travel])

Clause 29, line 74:

?a = [biking], ?b = [bike travel]

- equal([biking], [bike travel])
- equal([bike travel], [biking])

### check 2 holds([biking], [cycling])

Clause 29, line 74:

?a = [biking], ?b = [cycling]

- equal([biking], [cycling])
- equal([cycling], [biking])

### check 2 holds([bike travel], [biking])

Clause 29, line 74:

?a = [bike travel], ?b = [biking]

- equal([bike travel], [biking])
- equal([biking], [bike travel])

### check 2 holds([cycling], [bike travel])

Clause 29, line 74:

?a = [cycling], ?b = [bike travel]

- equal([cycling], [bike travel])
- equal([bike travel], [cycling])

### check 2 holds([cycling], [cycling])

Clause 29, line 74:

?a = [cycling], ?b = [cycling]

- equal([cycling], [cycling])
- equal([cycling], [cycling])

### check 2 holds([biking], [biking])

Clause 29, line 74:

?a = [biking], ?b = [biking]

- equal([biking], [biking])
- equal([biking], [biking])

### check 2 holds([bike travel], [bike travel])

Clause 29, line 74:

?a = [bike travel], ?b = [bike travel]

- equal([bike travel], [bike travel])
- equal([bike travel], [bike travel])

### check 2 holds([bike travel], [cycling])

Clause 29, line 74:

?a = [bike travel], ?b = [cycling]

- equal([bike travel], [cycling])
- equal([cycling], [bike travel])

### check 3 holds([walking], [cycling])

Clause 33, line 78:

?a = [walking], ?b = [cycling]

- related([walking], [cycling])
- related([cycling], [walking])

### check 3 holds([cycling], [walking])

Clause 33, line 78:

?a = [cycling], ?b = [walking]

- related([cycling], [walking])
- related([walking], [cycling])

## Derived facts

### question 1(?A, ?B)

- question 1([cycling], [active travel])
- question 1([active travel], [travel])
- question 1([cycling], [travel])

### under(?A, ?B)

- under([cycling], [active travel])
- under([active travel], [travel])
- under([cycling], [travel])

### question 2(?A, ?B)

- question 2([cycling], [biking])
- question 2([biking], [bike travel])
- question 2([biking], [cycling])
- question 2([bike travel], [biking])
- question 2([cycling], [bike travel])
- question 2([cycling], [cycling])
- question 2([biking], [biking])
- question 2([bike travel], [bike travel])
- question 2([bike travel], [cycling])

### equal(?A, ?B)

- equal([cycling], [biking])
- equal([biking], [bike travel])
- equal([biking], [cycling])
- equal([bike travel], [biking])
- equal([cycling], [bike travel])
- equal([cycling], [cycling])
- equal([biking], [biking])
- equal([bike travel], [bike travel])
- equal([bike travel], [cycling])

### question 3(?A, ?B)

- question 3([walking], [cycling])
- question 3([cycling], [walking])

### related(?A, ?B)

- related([walking], [cycling])
- related([cycling], [walking])

### question 4(?A, ?B)

- question 4([cycling], [travel])

### listed(?A, ?B)

- listed([cycling], [travel])

### check 1 holds(?A, ?B)

- check 1 holds([cycling], [active travel])
- check 1 holds([active travel], [travel])
- check 1 holds([cycling], [travel])

### check 1 fails(?A, ?B)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds([cycling], [biking])
- check 2 holds([biking], [bike travel])
- check 2 holds([biking], [cycling])
- check 2 holds([bike travel], [biking])
- check 2 holds([cycling], [bike travel])
- check 2 holds([cycling], [cycling])
- check 2 holds([biking], [biking])
- check 2 holds([bike travel], [bike travel])
- check 2 holds([bike travel], [cycling])

### check 2 fails(?A, ?B)

No answers.

### check 3 holds(?A, ?B)

- check 3 holds([walking], [cycling])
- check 3 holds([cycling], [walking])

### check 3 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1([cycling], [active travel])
- question 1([active travel], [travel])
- question 1([cycling], [travel])

### under(?C, ?D)

- under([cycling], [active travel])
- under([active travel], [travel])
- under([cycling], [travel])

### under([active travel], ?E)

- under([active travel], [travel])

### under([travel], ?E)

No answers.

### question 2(?F, ?G)

- question 2([cycling], [biking])
- question 2([biking], [bike travel])
- question 2([biking], [cycling])
- question 2([bike travel], [biking])
- question 2([cycling], [bike travel])
- question 2([cycling], [cycling])
- question 2([biking], [biking])
- question 2([bike travel], [bike travel])
- question 2([bike travel], [cycling])

### equal(?H, ?I)

- equal([cycling], [biking])
- equal([biking], [bike travel])
- equal([biking], [cycling])
- equal([bike travel], [biking])
- equal([cycling], [bike travel])
- equal([cycling], [cycling])
- equal([biking], [biking])
- equal([bike travel], [bike travel])
- equal([bike travel], [cycling])

### equal([biking], ?J)

- equal([biking], [bike travel])
- equal([biking], [cycling])
- equal([biking], [biking])

### equal([bike travel], ?J)

- equal([bike travel], [biking])
- equal([bike travel], [bike travel])
- equal([bike travel], [cycling])

### equal([cycling], ?J)

- equal([cycling], [biking])
- equal([cycling], [bike travel])
- equal([cycling], [cycling])

### question 3(?K, ?L)

- question 3([walking], [cycling])
- question 3([cycling], [walking])

### related(?M, ?N)

- related([walking], [cycling])
- related([cycling], [walking])

### question 4(?O, ?P)

- question 4([cycling], [travel])

### listed(?Q, ?R)

- listed([cycling], [travel])

### under([cycling], ?S)

- under([cycling], [active travel])
- under([cycling], [travel])

### under([walking], ?S)

No answers.

### check 1 holds(?T, ?U)

- check 1 holds([cycling], [active travel])
- check 1 holds([active travel], [travel])
- check 1 holds([cycling], [travel])

### under([active travel], [cycling])

No.

### md:count("\[\]", ?V)

- md:count("\[\]", 0)

### under([travel], [active travel])

No.

### under([travel], [cycling])

No.

### check 1 fails(?W, ?X)

No answers.

### check 1 holds([cycling], [active travel])

Yes.

### check 1 holds([active travel], [travel])

Yes.

### check 1 holds([cycling], [travel])

Yes.

### check 2 holds(?Y, ?Z)

- check 2 holds([cycling], [biking])
- check 2 holds([biking], [bike travel])
- check 2 holds([biking], [cycling])
- check 2 holds([bike travel], [biking])
- check 2 holds([cycling], [bike travel])
- check 2 holds([cycling], [cycling])
- check 2 holds([biking], [biking])
- check 2 holds([bike travel], [bike travel])
- check 2 holds([bike travel], [cycling])

### equal([biking], [cycling])

Yes.

### equal([bike travel], [biking])

Yes.

### equal([cycling], [biking])

Yes.

### equal([biking], [bike travel])

Yes.

### equal([bike travel], [cycling])

Yes.

### equal([cycling], [cycling])

Yes.

### equal([biking], [biking])

Yes.

### equal([bike travel], [bike travel])

Yes.

### equal([cycling], [bike travel])

Yes.

### check 2 fails(?A1, ?B1)

No answers.

### check 2 holds([cycling], [biking])

Yes.

### check 2 holds([biking], [bike travel])

Yes.

### check 2 holds([biking], [cycling])

Yes.

### check 2 holds([bike travel], [biking])

Yes.

### check 2 holds([cycling], [bike travel])

Yes.

### check 2 holds([cycling], [cycling])

Yes.

### check 2 holds([biking], [biking])

Yes.

### check 2 holds([bike travel], [bike travel])

Yes.

### check 2 holds([bike travel], [cycling])

Yes.

### check 3 holds(?C1, ?D1)

- check 3 holds([walking], [cycling])
- check 3 holds([cycling], [walking])

### related([cycling], [walking])

Yes.

### related([walking], [cycling])

Yes.

### check 3 fails(?E1, ?F1)

No answers.

### check 3 holds([walking], [cycling])

Yes.

### check 3 holds([cycling], [walking])

Yes.

### listed([active travel], [travel])

No.

### under([cycling], [travel])

Yes.

### listed([cycling], [travel])

Yes.

### listed([walking], [travel])

No.

### listed([cycling], [active travel])

No.

[cycling]: https://example.org/transport#cycling
[active travel]: https://example.org/transport#activeTravel
[travel]: https://example.org/transport#travel
[biking]: https://example.org/transport#biking
[bike travel]: https://example.org/transport#bikeTravel
[walking]: https://example.org/transport#walking
