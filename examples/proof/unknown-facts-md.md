# Proof in Logic Markdown

## Answers

### status(open, ?field, ?status)

- status(open, partner code, known)
- status(open, decision, absent)
- status(open, rent, unknown)
- status(open, partner rent, unknown)

### result(?file, ?outcome, ?value)

- result(complete, rent is high, true)
- result(complete, rent plus 100, 750)
- result(complete, both rents are equal, true)
- result(complete, high and true, true)
- result(complete, high or false, true)
- result(open, high and false, false)
- result(complete, high and false, false)
- result(open, high or true, true)
- result(complete, high or true, true)

### lacks(?file, ?outcome, ?field)

- lacks(open, rent is high, rent)
- lacks(open, rent plus 100, rent)
- lacks(open, both rents are equal, rent)
- lacks(open, both rents are equal, partner rent)
- lacks(open, high and true, rent)
- lacks(open, high or false, rent)

## Check results

### result(?file, ?outcome, ?value)

- [x] result(complete, rent is high, true)
- [x] result(complete, rent plus 100, 750)
- [x] result(complete, both rents are equal, true)
- [x] result(complete, high and true, true)
- [x] result(complete, high or false, true)
- [x] result(open, high and false, false)
- [x] result(complete, high and false, false)
- [x] result(open, high or true, true)
- [x] result(complete, high or true, true)

### lacks(?file, ?outcome, ?field)

- [x] lacks(open, rent is high, rent)
- [x] lacks(open, rent plus 100, rent)
- [x] lacks(open, both rents are equal, rent)
- [x] lacks(open, both rents are equal, partner rent)
- [x] lacks(open, high and true, rent)
- [x] lacks(open, high or false, rent)

### status(?file, ?field, ?status)

- [x] status(open, partner code, known)
- [x] status(complete, rent, known)
- [x] status(complete, partner rent, known)
- [x] status(complete, partner code, known)
- [x] status(open, decision, absent)
- [x] status(complete, decision, absent)
- [x] status(open, rent, unknown)
- [x] status(open, partner rent, unknown)

## Steps

### question 1(partner code, known)

Clause 34, line 113:

?field = partner code, ?status = known

- status(open, partner code, known)

### status(open, partner code, known)

Clause 21, line 43:

?file = open, ?field = partner code

- has(open, partner code)

### has(open, partner code)

Clause 20, line 39:

?file = open, ?field = partner code, ?value = A

- filled(open, partner code, A)

### question 1(decision, absent)

Clause 34, line 113:

?field = decision, ?status = absent

- status(open, decision, absent)

### status(open, decision, absent)

Clause 22, line 47:

?file = open, ?field = decision

- absent(open, decision)

### question 1(rent, unknown)

Clause 34, line 113:

?field = rent, ?status = unknown

- status(open, rent, unknown)

### status(open, rent, unknown)

Clause 23, line 51:

?file = open, ?field = rent

- file(open)
- field(rent)
- not has(open, rent)
- not absent(open, rent)

### question 1(partner rent, unknown)

Clause 34, line 113:

?field = partner rent, ?status = unknown

- status(open, partner rent, unknown)

### status(open, partner rent, unknown)

Clause 23, line 51:

?file = open, ?field = partner rent

- file(open)
- field(partner rent)
- not has(open, partner rent)
- not absent(open, partner rent)

### status(complete, rent, known)

Clause 21, line 43:

?file = complete, ?field = rent

- has(complete, rent)

### has(complete, rent)

Clause 20, line 39:

?file = complete, ?field = rent, ?value = 650

- filled(complete, rent, 650)

### status(complete, partner rent, known)

Clause 21, line 43:

?file = complete, ?field = partner rent

- has(complete, partner rent)

### has(complete, partner rent)

Clause 20, line 39:

?file = complete, ?field = partner rent, ?value = 650

- filled(complete, partner rent, 650)

### status(complete, partner code, known)

Clause 21, line 43:

?file = complete, ?field = partner code

- has(complete, partner code)

### has(complete, partner code)

Clause 20, line 39:

?file = complete, ?field = partner code, ?value = A

- filled(complete, partner code, A)

### status(complete, decision, absent)

Clause 22, line 47:

?file = complete, ?field = decision

- absent(complete, decision)

### question 2(complete, rent is high, true)

Clause 36, line 114:

?file = complete, ?outcome = rent is high, ?value = true

- result(complete, rent is high, true)

### result(complete, rent is high, true)

Clause 24, line 58:

?file = complete, ?rent = 650, ?limit = 500

- filled(complete, rent, 650)
- limit(500)
- ?rent must be a number or a date
- ?limit must be a number or a date
- 650 \> 500

### question 2(complete, rent plus 100, 750)

Clause 36, line 114:

?file = complete, ?outcome = rent plus 100, ?value = 750

- result(complete, rent plus 100, 750)

### result(complete, rent plus 100, 750)

Clause 26, line 70:

?file = complete, ?rent = 650, ?amount = 750

- filled(complete, rent, 650)
- ?rent must be a number
- 750 = 650 + 100

### question 2(complete, both rents are equal, true)

Clause 36, line 114:

?file = complete, ?outcome = both rents are equal, ?value = true

- result(complete, both rents are equal, true)

### result(complete, both rents are equal, true)

Clause 27, line 75:

?file = complete, ?rent = 650

- filled(complete, rent, 650)
- filled(complete, partner rent, 650)

### question 2(complete, high and true, true)

Clause 36, line 114:

?file = complete, ?outcome = high and true, ?value = true

- result(complete, high and true, true)

### result(complete, high and true, true)

Clause 29, line 88:

?file = complete, ?truth = true

- result(complete, rent is high, true)

### question 2(complete, high or false, true)

Clause 36, line 114:

?file = complete, ?outcome = high or false, ?value = true

- result(complete, high or false, true)

### result(complete, high or false, true)

Clause 30, line 92:

?file = complete, ?truth = true

- result(complete, rent is high, true)

### question 2(open, high and false, false)

Clause 36, line 114:

?file = open, ?outcome = high and false, ?value = false

- result(open, high and false, false)

### result(open, high and false, false)

Clause 31, line 98:

?file = open

- file(open)

### question 2(complete, high and false, false)

Clause 36, line 114:

?file = complete, ?outcome = high and false, ?value = false

- result(complete, high and false, false)

### result(complete, high and false, false)

Clause 31, line 98:

?file = complete

- file(complete)

### question 2(open, high or true, true)

Clause 36, line 114:

?file = open, ?outcome = high or true, ?value = true

- result(open, high or true, true)

### result(open, high or true, true)

Clause 32, line 102:

?file = open

- file(open)

### question 2(complete, high or true, true)

Clause 36, line 114:

?file = complete, ?outcome = high or true, ?value = true

- result(complete, high or true, true)

### result(complete, high or true, true)

Clause 32, line 102:

?file = complete

- file(complete)

### question 3(open, rent is high, rent)

Clause 38, line 115:

?file = open, ?outcome = rent is high, ?field = rent

- lacks(open, rent is high, rent)

### lacks(open, rent is high, rent)

Clause 33, line 106:

?outcome = rent is high, ?field = rent, ?file = open

- needs(rent is high, rent)
- status(open, rent, unknown)

### question 3(open, rent plus 100, rent)

Clause 38, line 115:

?file = open, ?outcome = rent plus 100, ?field = rent

- lacks(open, rent plus 100, rent)

### lacks(open, rent plus 100, rent)

Clause 33, line 106:

?outcome = rent plus 100, ?field = rent, ?file = open

- needs(rent plus 100, rent)
- status(open, rent, unknown)

### question 3(open, both rents are equal, rent)

Clause 38, line 115:

?file = open, ?outcome = both rents are equal, ?field = rent

- lacks(open, both rents are equal, rent)

### lacks(open, both rents are equal, rent)

Clause 33, line 106:

?outcome = both rents are equal, ?field = rent, ?file = open

- needs(both rents are equal, rent)
- status(open, rent, unknown)

### question 3(open, both rents are equal, partner rent)

Clause 38, line 115:

?file = open, ?outcome = both rents are equal, ?field = partner rent

- lacks(open, both rents are equal, partner rent)

### lacks(open, both rents are equal, partner rent)

Clause 33, line 106:

?outcome = both rents are equal, ?field = partner rent, ?file = open

- needs(both rents are equal, partner rent)
- status(open, partner rent, unknown)

### question 3(open, high and true, rent)

Clause 38, line 115:

?file = open, ?outcome = high and true, ?field = rent

- lacks(open, high and true, rent)

### lacks(open, high and true, rent)

Clause 33, line 106:

?outcome = high and true, ?field = rent, ?file = open

- needs(high and true, rent)
- status(open, rent, unknown)

### question 3(open, high or false, rent)

Clause 38, line 115:

?file = open, ?outcome = high or false, ?field = rent

- lacks(open, high or false, rent)

### lacks(open, high or false, rent)

Clause 33, line 106:

?outcome = high or false, ?field = rent, ?file = open

- needs(high or false, rent)
- status(open, rent, unknown)

### check 1 holds(complete, rent is high, true)

Clause 40, line 121:

?file = complete, ?outcome = rent is high, ?value = true, ?field = ?A, `List0` = "\[\]", `Total0` = 0, ?any = ?B, `List1` = \[true\], `Total1` = 1

- result(complete, rent is high, true)
- file(complete)
- every ?A for lacks(complete, rent is high, ?A): \[\]
- 0 = count(\[\])
- 0 = 0
- every ?B for result(complete, rent is high, ?B): \[true\]
- 1 = count(\[true\])
- 1 = 1

### check 1 holds(complete, rent plus 100, 750)

Clause 40, line 121:

?file = complete, ?outcome = rent plus 100, ?value = 750, ?field = ?A, `List0` = "\[\]", `Total0` = 0, ?any = ?B, `List1` = \[750\], `Total1` = 1

- result(complete, rent plus 100, 750)
- file(complete)
- every ?A for lacks(complete, rent plus 100, ?A): \[\]
- 0 = count(\[\])
- 0 = 0
- every ?B for result(complete, rent plus 100, ?B): \[750\]
- 1 = count(\[750\])
- 1 = 1

### check 1 holds(complete, both rents are equal, true)

Clause 40, line 121:

?file = complete, ?outcome = both rents are equal, ?value = true, ?field = ?A, `List0` = "\[\]", `Total0` = 0, ?any = ?B, `List1` = \[true\], `Total1` = 1

- result(complete, both rents are equal, true)
- file(complete)
- every ?A for lacks(complete, both rents are equal, ?A): \[\]
- 0 = count(\[\])
- 0 = 0
- every ?B for result(complete, both rents are equal, ?B): \[true\]
- 1 = count(\[true\])
- 1 = 1

### check 1 holds(complete, high and true, true)

Clause 40, line 121:

?file = complete, ?outcome = high and true, ?value = true, ?field = ?A, `List0` = "\[\]", `Total0` = 0, ?any = ?B, `List1` = \[true\], `Total1` = 1

- result(complete, high and true, true)
- file(complete)
- every ?A for lacks(complete, high and true, ?A): \[\]
- 0 = count(\[\])
- 0 = 0
- every ?B for result(complete, high and true, ?B): \[true\]
- 1 = count(\[true\])
- 1 = 1

### check 1 holds(complete, high or false, true)

Clause 40, line 121:

?file = complete, ?outcome = high or false, ?value = true, ?field = ?A, `List0` = "\[\]", `Total0` = 0, ?any = ?B, `List1` = \[true\], `Total1` = 1

- result(complete, high or false, true)
- file(complete)
- every ?A for lacks(complete, high or false, ?A): \[\]
- 0 = count(\[\])
- 0 = 0
- every ?B for result(complete, high or false, ?B): \[true\]
- 1 = count(\[true\])
- 1 = 1

### check 1 holds(open, high and false, false)

Clause 40, line 121:

?file = open, ?outcome = high and false, ?value = false, ?field = ?A, `List0` = "\[\]", `Total0` = 0, ?any = ?B, `List1` = \[false\], `Total1` = 1

- result(open, high and false, false)
- file(open)
- every ?A for lacks(open, high and false, ?A): \[\]
- 0 = count(\[\])
- 0 = 0
- every ?B for result(open, high and false, ?B): \[false\]
- 1 = count(\[false\])
- 1 = 1

### check 1 holds(complete, high and false, false)

Clause 40, line 121:

?file = complete, ?outcome = high and false, ?value = false, ?field = ?A, `List0` = "\[\]", `Total0` = 0, ?any = ?B, `List1` = \[false\], `Total1` = 1

- result(complete, high and false, false)
- file(complete)
- every ?A for lacks(complete, high and false, ?A): \[\]
- 0 = count(\[\])
- 0 = 0
- every ?B for result(complete, high and false, ?B): \[false\]
- 1 = count(\[false\])
- 1 = 1

### check 1 holds(open, high or true, true)

Clause 40, line 121:

?file = open, ?outcome = high or true, ?value = true, ?field = ?A, `List0` = "\[\]", `Total0` = 0, ?any = ?B, `List1` = \[true\], `Total1` = 1

- result(open, high or true, true)
- file(open)
- every ?A for lacks(open, high or true, ?A): \[\]
- 0 = count(\[\])
- 0 = 0
- every ?B for result(open, high or true, ?B): \[true\]
- 1 = count(\[true\])
- 1 = 1

### check 1 holds(complete, high or true, true)

Clause 40, line 121:

?file = complete, ?outcome = high or true, ?value = true, ?field = ?A, `List0` = "\[\]", `Total0` = 0, ?any = ?B, `List1` = \[true\], `Total1` = 1

- result(complete, high or true, true)
- file(complete)
- every ?A for lacks(complete, high or true, ?A): \[\]
- 0 = count(\[\])
- 0 = 0
- every ?B for result(complete, high or true, ?B): \[true\]
- 1 = count(\[true\])
- 1 = 1

### check 2 holds(open, rent is high, rent)

Clause 44, line 127:

?file = open, ?outcome = rent is high, ?field = rent, ?value = ?C, `List0` = "\[\]", `Total0` = 0

- lacks(open, rent is high, rent)
- needs(rent is high, rent)
- every ?C for filled(open, rent, ?C): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(open, rent plus 100, rent)

Clause 44, line 127:

?file = open, ?outcome = rent plus 100, ?field = rent, ?value = ?C, `List0` = "\[\]", `Total0` = 0

- lacks(open, rent plus 100, rent)
- needs(rent plus 100, rent)
- every ?C for filled(open, rent, ?C): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(open, both rents are equal, rent)

Clause 44, line 127:

?file = open, ?outcome = both rents are equal, ?field = rent, ?value = ?C, `List0` = "\[\]", `Total0` = 0

- lacks(open, both rents are equal, rent)
- needs(both rents are equal, rent)
- every ?C for filled(open, rent, ?C): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(open, both rents are equal, partner rent)

Clause 44, line 127:

?file = open, ?outcome = both rents are equal, ?field = partner rent, ?value = ?C, `List0` = "\[\]", `Total0` = 0

- lacks(open, both rents are equal, partner rent)
- needs(both rents are equal, partner rent)
- every ?C for filled(open, partner rent, ?C): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(open, high and true, rent)

Clause 44, line 127:

?file = open, ?outcome = high and true, ?field = rent, ?value = ?C, `List0` = "\[\]", `Total0` = 0

- lacks(open, high and true, rent)
- needs(high and true, rent)
- every ?C for filled(open, rent, ?C): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(open, high or false, rent)

Clause 44, line 127:

?file = open, ?outcome = high or false, ?field = rent, ?value = ?C, `List0` = "\[\]", `Total0` = 0

- lacks(open, high or false, rent)
- needs(high or false, rent)
- every ?C for filled(open, rent, ?C): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds(open, partner code, known)

Clause 48, line 134:

?file = open, ?field = partner code, ?status = known, ?any = ?D, `List0` = \[known\], `Total0` = 1

- status(open, partner code, known)
- field(partner code)
- every ?D for status(open, partner code, ?D): \[known\]
- 1 = count(\[known\])
- 1 = 1

### check 3 holds(complete, rent, known)

Clause 48, line 134:

?file = complete, ?field = rent, ?status = known, ?any = ?D, `List0` = \[known\], `Total0` = 1

- status(complete, rent, known)
- field(rent)
- every ?D for status(complete, rent, ?D): \[known\]
- 1 = count(\[known\])
- 1 = 1

### check 3 holds(complete, partner rent, known)

Clause 48, line 134:

?file = complete, ?field = partner rent, ?status = known, ?any = ?D, `List0` = \[known\], `Total0` = 1

- status(complete, partner rent, known)
- field(partner rent)
- every ?D for status(complete, partner rent, ?D): \[known\]
- 1 = count(\[known\])
- 1 = 1

### check 3 holds(complete, partner code, known)

Clause 48, line 134:

?file = complete, ?field = partner code, ?status = known, ?any = ?D, `List0` = \[known\], `Total0` = 1

- status(complete, partner code, known)
- field(partner code)
- every ?D for status(complete, partner code, ?D): \[known\]
- 1 = count(\[known\])
- 1 = 1

### check 3 holds(open, decision, absent)

Clause 48, line 134:

?file = open, ?field = decision, ?status = absent, ?any = ?D, `List0` = \[absent\], `Total0` = 1

- status(open, decision, absent)
- field(decision)
- every ?D for status(open, decision, ?D): \[absent\]
- 1 = count(\[absent\])
- 1 = 1

### check 3 holds(complete, decision, absent)

Clause 48, line 134:

?file = complete, ?field = decision, ?status = absent, ?any = ?D, `List0` = \[absent\], `Total0` = 1

- status(complete, decision, absent)
- field(decision)
- every ?D for status(complete, decision, ?D): \[absent\]
- 1 = count(\[absent\])
- 1 = 1

### check 3 holds(open, rent, unknown)

Clause 48, line 134:

?file = open, ?field = rent, ?status = unknown, ?any = ?D, `List0` = \[unknown\], `Total0` = 1

- status(open, rent, unknown)
- field(rent)
- every ?D for status(open, rent, ?D): \[unknown\]
- 1 = count(\[unknown\])
- 1 = 1

### check 3 holds(open, partner rent, unknown)

Clause 48, line 134:

?file = open, ?field = partner rent, ?status = unknown, ?any = ?D, `List0` = \[unknown\], `Total0` = 1

- status(open, partner rent, unknown)
- field(partner rent)
- every ?D for status(open, partner rent, ?D): \[unknown\]
- 1 = count(\[unknown\])
- 1 = 1

## Derived facts

### question 1(?E, ?F)

- question 1(partner code, known)
- question 1(decision, absent)
- question 1(rent, unknown)
- question 1(partner rent, unknown)

### status(?E, ?F, ?G)

- status(open, partner code, known)
- status(complete, rent, known)
- status(complete, partner rent, known)
- status(complete, partner code, known)
- status(open, decision, absent)
- status(complete, decision, absent)
- status(open, rent, unknown)
- status(open, partner rent, unknown)

### has(?E, ?F)

- has(open, partner code)
- has(complete, rent)
- has(complete, partner rent)
- has(complete, partner code)

### question 2(?E, ?F, ?G)

- question 2(complete, rent is high, true)
- question 2(complete, rent plus 100, 750)
- question 2(complete, both rents are equal, true)
- question 2(complete, high and true, true)
- question 2(complete, high or false, true)
- question 2(open, high and false, false)
- question 2(complete, high and false, false)
- question 2(open, high or true, true)
- question 2(complete, high or true, true)

### result(?E, ?F, ?G)

- result(complete, rent is high, true)
- result(complete, rent plus 100, 750)
- result(complete, both rents are equal, true)
- result(complete, high and true, true)
- result(complete, high or false, true)
- result(open, high and false, false)
- result(complete, high and false, false)
- result(open, high or true, true)
- result(complete, high or true, true)

### question 3(?E, ?F, ?G)

- question 3(open, rent is high, rent)
- question 3(open, rent plus 100, rent)
- question 3(open, both rents are equal, rent)
- question 3(open, both rents are equal, partner rent)
- question 3(open, high and true, rent)
- question 3(open, high or false, rent)

### lacks(?E, ?F, ?G)

- lacks(open, rent is high, rent)
- lacks(open, rent plus 100, rent)
- lacks(open, both rents are equal, rent)
- lacks(open, both rents are equal, partner rent)
- lacks(open, high and true, rent)
- lacks(open, high or false, rent)

### check 1 holds(?E, ?F, ?G)

- check 1 holds(complete, rent is high, true)
- check 1 holds(complete, rent plus 100, 750)
- check 1 holds(complete, both rents are equal, true)
- check 1 holds(complete, high and true, true)
- check 1 holds(complete, high or false, true)
- check 1 holds(open, high and false, false)
- check 1 holds(complete, high and false, false)
- check 1 holds(open, high or true, true)
- check 1 holds(complete, high or true, true)

### check 1 fails(?E, ?F, ?G)

No answers.

### check 2 holds(?E, ?F, ?G)

- check 2 holds(open, rent is high, rent)
- check 2 holds(open, rent plus 100, rent)
- check 2 holds(open, both rents are equal, rent)
- check 2 holds(open, both rents are equal, partner rent)
- check 2 holds(open, high and true, rent)
- check 2 holds(open, high or false, rent)

### check 2 fails(?E, ?F, ?G)

No answers.

### check 3 holds(?E, ?F, ?G)

- check 3 holds(open, partner code, known)
- check 3 holds(complete, rent, known)
- check 3 holds(complete, partner rent, known)
- check 3 holds(complete, partner code, known)
- check 3 holds(open, decision, absent)
- check 3 holds(complete, decision, absent)
- check 3 holds(open, rent, unknown)
- check 3 holds(open, partner rent, unknown)

### check 3 fails(?E, ?F, ?G)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(partner code, known)
- question 1(decision, absent)
- question 1(rent, unknown)
- question 1(partner rent, unknown)

### status(open, ?C, ?D)

- status(open, partner code, known)
- status(open, decision, absent)
- status(open, rent, unknown)
- status(open, partner rent, unknown)

### has(?E, ?F)

- has(open, partner code)
- has(complete, rent)
- has(complete, partner rent)
- has(complete, partner code)

### has(open, rent)

No.

### has(open, partner rent)

No.

### has(open, partner code)

Yes.

### has(open, decision)

No.

### has(complete, rent)

Yes.

### has(complete, partner rent)

Yes.

### has(complete, partner code)

Yes.

### has(complete, decision)

No.

### question 2(?G, ?H, ?I)

- question 2(complete, rent is high, true)
- question 2(complete, rent plus 100, 750)
- question 2(complete, both rents are equal, true)
- question 2(complete, high and true, true)
- question 2(complete, high or false, true)
- question 2(open, high and false, false)
- question 2(complete, high and false, false)
- question 2(open, high or true, true)
- question 2(complete, high or true, true)

### result(?J, ?K, ?L)

- result(complete, rent is high, true)
- result(complete, rent plus 100, 750)
- result(complete, both rents are equal, true)
- result(complete, high and true, true)
- result(complete, high or false, true)
- result(open, high and false, false)
- result(complete, high and false, false)
- result(open, high or true, true)
- result(complete, high or true, true)

### result(?M, rent is high, ?N)

- result(complete, rent is high, true)

### question 3(?O, ?P, ?Q)

- question 3(open, rent is high, rent)
- question 3(open, rent plus 100, rent)
- question 3(open, both rents are equal, rent)
- question 3(open, both rents are equal, partner rent)
- question 3(open, high and true, rent)
- question 3(open, high or false, rent)

### lacks(?R, ?S, ?T)

- lacks(open, rent is high, rent)
- lacks(open, rent plus 100, rent)
- lacks(open, both rents are equal, rent)
- lacks(open, both rents are equal, partner rent)
- lacks(open, high and true, rent)
- lacks(open, high or false, rent)

### status(?U, rent, unknown)

- status(open, rent, unknown)

### status(?U, partner rent, unknown)

- status(open, partner rent, unknown)

### check 1 holds(?V, ?W, ?X)

- check 1 holds(complete, rent is high, true)
- check 1 holds(complete, rent plus 100, 750)
- check 1 holds(complete, both rents are equal, true)
- check 1 holds(complete, high and true, true)
- check 1 holds(complete, high or false, true)
- check 1 holds(open, high and false, false)
- check 1 holds(complete, high and false, false)
- check 1 holds(open, high or true, true)
- check 1 holds(complete, high or true, true)

### lacks(complete, rent is high, ?Y)

No answers.

### md:count("\[\]", ?Z)

- md:count("\[\]", 0)

### result(complete, rent is high, ?A1)

- result(complete, rent is high, true)

### md:count(\[true\], ?B1)

- md:count(\[true\], 1)

### lacks(complete, rent plus 100, ?Y)

No answers.

### result(complete, rent plus 100, ?A1)

- result(complete, rent plus 100, 750)

### md:count(\[750\], ?B1)

- md:count(\[750\], 1)

### lacks(complete, both rents are equal, ?Y)

No answers.

### result(complete, both rents are equal, ?A1)

- result(complete, both rents are equal, true)

### lacks(complete, high and true, ?Y)

No answers.

### result(complete, high and true, ?A1)

- result(complete, high and true, true)

### lacks(complete, high or false, ?Y)

No answers.

### result(complete, high or false, ?A1)

- result(complete, high or false, true)

### lacks(open, high and false, ?Y)

No answers.

### result(open, high and false, ?A1)

- result(open, high and false, false)

### md:count(\[false\], ?B1)

- md:count(\[false\], 1)

### lacks(complete, high and false, ?Y)

No answers.

### result(complete, high and false, ?A1)

- result(complete, high and false, false)

### lacks(open, high or true, ?Y)

No answers.

### result(open, high or true, ?A1)

- result(open, high or true, true)

### lacks(complete, high or true, ?Y)

No answers.

### result(complete, high or true, ?A1)

- result(complete, high or true, true)

### check 1 fails(?C1, ?D1, ?E1)

No answers.

### check 1 holds(complete, rent is high, true)

Yes.

### check 1 holds(complete, rent plus 100, 750)

Yes.

### check 1 holds(complete, both rents are equal, true)

Yes.

### check 1 holds(complete, high and true, true)

Yes.

### check 1 holds(complete, high or false, true)

Yes.

### check 1 holds(open, high and false, false)

Yes.

### check 1 holds(complete, high and false, false)

Yes.

### check 1 holds(open, high or true, true)

Yes.

### check 1 holds(complete, high or true, true)

Yes.

### check 2 holds(?F1, ?G1, ?H1)

- check 2 holds(open, rent is high, rent)
- check 2 holds(open, rent plus 100, rent)
- check 2 holds(open, both rents are equal, rent)
- check 2 holds(open, both rents are equal, partner rent)
- check 2 holds(open, high and true, rent)
- check 2 holds(open, high or false, rent)

### check 2 fails(?I1, ?J1, ?K1)

No answers.

### check 2 holds(open, rent is high, rent)

Yes.

### check 2 holds(open, rent plus 100, rent)

Yes.

### check 2 holds(open, both rents are equal, rent)

Yes.

### check 2 holds(open, both rents are equal, partner rent)

Yes.

### check 2 holds(open, high and true, rent)

Yes.

### check 2 holds(open, high or false, rent)

Yes.

### check 3 holds(?L1, ?M1, ?N1)

- check 3 holds(open, partner code, known)
- check 3 holds(complete, rent, known)
- check 3 holds(complete, partner rent, known)
- check 3 holds(complete, partner code, known)
- check 3 holds(open, decision, absent)
- check 3 holds(complete, decision, absent)
- check 3 holds(open, rent, unknown)
- check 3 holds(open, partner rent, unknown)

### status(?O1, ?P1, ?Q1)

- status(open, partner code, known)
- status(complete, rent, known)
- status(complete, partner rent, known)
- status(complete, partner code, known)
- status(open, decision, absent)
- status(complete, decision, absent)
- status(open, rent, unknown)
- status(open, partner rent, unknown)

### status(open, partner code, ?R1)

- status(open, partner code, known)

### md:count(\[known\], ?S1)

- md:count(\[known\], 1)

### status(complete, rent, ?R1)

- status(complete, rent, known)

### status(complete, partner rent, ?R1)

- status(complete, partner rent, known)

### status(complete, partner code, ?R1)

- status(complete, partner code, known)

### status(open, decision, ?R1)

- status(open, decision, absent)

### md:count(\[absent\], ?S1)

- md:count(\[absent\], 1)

### status(complete, decision, ?R1)

- status(complete, decision, absent)

### status(open, rent, ?R1)

- status(open, rent, unknown)

### md:count(\[unknown\], ?S1)

- md:count(\[unknown\], 1)

### status(open, partner rent, ?R1)

- status(open, partner rent, unknown)

### check 3 fails(?T1, ?U1, ?V1)

No answers.

### check 3 holds(open, partner code, known)

Yes.

### check 3 holds(complete, rent, known)

Yes.

### check 3 holds(complete, partner rent, known)

Yes.

### check 3 holds(complete, partner code, known)

Yes.

### check 3 holds(open, decision, absent)

Yes.

### check 3 holds(complete, decision, absent)

Yes.

### check 3 holds(open, rent, unknown)

Yes.

### check 3 holds(open, partner rent, unknown)

Yes.

### status(open, decision, absent)

Yes.

### status(open, rent, unknown)

Yes.

### status(open, partner code, known)

Yes.

### result(open, high and false, false)

Yes.

### result(open, high or true, true)

Yes.

### result(open, rent is high, false)

No.

### result(complete, rent is high, true)

Yes.

### result(complete, rent plus 100, 750)

Yes.

### result(complete, both rents are equal, true)

Yes.

### result(complete, high and true, true)

Yes.

### result(complete, high or false, true)

Yes.

### lacks(open, both rents are equal, partner rent)

Yes.
