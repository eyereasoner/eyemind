# Proof in Logic Markdown

## Answers

### ready(workshop, ?answer)

- ready(workshop, no)

### lacking(?machine)

- lacking([lift])

## Check results

### ready(workshop, no)

- [x] ready(workshop, no)

### lacking(?machine)

- [x] lacking([lift])

## Steps

### question 1(no)

Clause 15, line 41:

?answer = no

- ready(workshop, no)

### ready(workshop, no)

Clause 13, line 30:

- exception(yes)

### exception(yes)

Clause 12, line 26:

?machine = [lift]

- lacking([lift])

### lacking([lift])

Clause 11, line 21:

?machine = [lift]

- machine([lift])
- not passed([lift])

### passed(<https://example.org/workshop#drill>)

Clause 10, line 16:

?inspection = <https://example.org/workshop#i1>, ?machine = <https://example.org/workshop#drill>

- inspected(<https://example.org/workshop#i1>, <https://example.org/workshop#drill>)
- result(<https://example.org/workshop#i1>, [passed])

### passed(<https://example.org/workshop#saw>)

Clause 10, line 16:

?inspection = <https://example.org/workshop#i2>, ?machine = <https://example.org/workshop#saw>

- inspected(<https://example.org/workshop#i2>, <https://example.org/workshop#saw>)
- result(<https://example.org/workshop#i2>, [passed])

### question 2([lift])

Clause 17, line 42:

?machine = [lift]

- lacking([lift])

### "$holds:0"

Clause 19, line 48:

?machine = ?A, `List0` = \[<https://example.org/workshop#drill>, <https://example.org/workshop#saw>\], `Total0` = 2, ?any = ?B, `List1` = \[<https://example.org/workshop#drill>, [lift], <https://example.org/workshop#saw>\], `Total1` = 3

- ready(workshop, no)
- every ?A for passed(?A): \[<https://example.org/workshop#drill>, <https://example.org/workshop#saw>\]
- 2 = count(\[<https://example.org/workshop#drill>, <https://example.org/workshop#saw>\])
- every ?B for machine(?B): \[<https://example.org/workshop#drill>, [lift], <https://example.org/workshop#saw>\]
- 3 = count(\[<https://example.org/workshop#drill>, [lift], <https://example.org/workshop#saw>\])
- 2 \< 3

### check 2 holds([lift])

Clause 23, line 52:

?machine = [lift], ?inspection = <https://example.org/workshop#i3>

- lacking([lift])
- inspected(<https://example.org/workshop#i3>, [lift])
- result(<https://example.org/workshop#i3>, [failed])

## Derived facts

### question 1(?C)

- question 1(no)

### ready(?C, ?D)

- ready(workshop, no)

### exception(?C)

- exception(yes)

### lacking(?C)

- lacking([lift])

### passed(?C)

- passed(<https://example.org/workshop#drill>)
- passed(<https://example.org/workshop#saw>)

### question 2(?C)

- question 2([lift])

### "$holds:0"

Yes.

### "$fails:0"

No.

### check 2 holds(?C)

- check 2 holds([lift])

### check 2 fails(?C)

No answers.

## Calls

### question 1(?A)

- question 1(no)

### ready(workshop, ?B)

- ready(workshop, no)

### exception(yes)

Yes.

### lacking(?C)

- lacking([lift])

### passed(<https://example.org/workshop#drill>)

Yes.

### passed(<https://example.org/workshop#saw>)

Yes.

### passed([lift])

No.

### question 2(?D)

- question 2([lift])

### "$holds:0"

Yes.

### ready(workshop, no)

Yes.

### passed(?E)

- passed(<https://example.org/workshop#drill>)
- passed(<https://example.org/workshop#saw>)

### md:count(\[<https://example.org/workshop#drill>, <https://example.org/workshop#saw>\], ?F)

- md:count(\[<https://example.org/workshop#drill>, <https://example.org/workshop#saw>\], 2)

### md:count(\[<https://example.org/workshop#drill>, [lift], <https://example.org/workshop#saw>\], ?G)

- md:count(\[<https://example.org/workshop#drill>, [lift], <https://example.org/workshop#saw>\], 3)

### "$fails:0"

No.

### check 2 holds(?H)

- check 2 holds([lift])

### check 2 fails(?I)

No answers.

### check 2 holds([lift])

Yes.

### ready(workshop, yes)

No.

### lacking([lift])

Yes.

[lift]: https://example.org/workshop#lift
[passed]: https://example.org/workshop#passed
[failed]: https://example.org/workshop#failed
