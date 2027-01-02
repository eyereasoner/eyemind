# Proof in Logic Markdown

## Answers

### ship(?order)

- ship([order 1])

### waits(?order, ?reason)

- waits([order 2], [address check])
- waits([order 3], payment)

## Check results

### ship(?order)

- [x] ship([order 1])

## Steps

### question 1([order 1])

Clause 9, line 35:

?order = [order 1]

- ship([order 1])

### ship([order 1])

Clause 6, line 19:

?order = [order 1]

- status([order 1], [paid])
- not held([order 1])

### held([order 2])

Clause 5, line 15:

?order = [order 2], ?reason = [address check]

- hold([order 2], [address check])

### question 2([order 2], [address check])

Clause 11, line 36:

?order = [order 2], ?reason = [address check]

- waits([order 2], [address check])

### waits([order 2], [address check])

Clause 7, line 24:

?order = [order 2], ?reason = [address check]

- status([order 2], [paid])
- hold([order 2], [address check])

### question 2([order 3], payment)

Clause 11, line 36:

?order = [order 3], ?reason = payment

- waits([order 3], payment)

### waits([order 3], payment)

Clause 8, line 29:

?order = [order 3]

- status([order 3], [open])

### check 1 holds([order 1])

Clause 13, line 42:

?order = [order 1], ?reason = ?A, `List0` = "\[\]", `Total0` = 0, ?a = ?B, `List1` = \[[order 1]\], `Total1` = 1, ?b = ?C, ?reason_2 = ?D, `List2` = \[\[[order 2], [address check]\], \[[order 3], payment\]\], `Total2` = 2, ?c = ?E, ?status = ?F, `List3` = \[\[[order 1], [paid]\], \[[order 2], [paid]\], \[[order 3], [open]\]\], `Total3` = 3

- ship([order 1])
- every ?A for waits([order 1], ?A): \[\]
- 0 = count(\[\])
- 0 = 0
- every ?B for ship(?B): \[[order 1]\]
- 1 = count(\[[order 1]\])
- every \[?C, ?D\] for waits(?C, ?D): \[\[[order 2], [address check]\], \[[order 3], payment\]\]
- 2 = count(\[\[[order 2], [address check]\], \[[order 3], payment\]\])
- every \[?E, ?F\] for status(?E, ?F): \[\[[order 1], [paid]\], \[[order 2], [paid]\], \[[order 3], [open]\]\]
- 3 = count(\[\[[order 1], [paid]\], \[[order 2], [paid]\], \[[order 3], [open]\]\])
- 1 + 2 = 3

## Derived facts

### question 1(?G)

- question 1([order 1])

### ship(?G)

- ship([order 1])

### held(?G)

- held([order 2])

### question 2(?G, ?H)

- question 2([order 2], [address check])
- question 2([order 3], payment)

### waits(?G, ?H)

- waits([order 2], [address check])
- waits([order 3], payment)

### check 1 holds(?G)

- check 1 holds([order 1])

### check 1 fails(?G)

No answers.

## Calls

### question 1(?A)

- question 1([order 1])

### ship(?B)

- ship([order 1])

### held([order 1])

No.

### held([order 2])

Yes.

### question 2(?C, ?D)

- question 2([order 2], [address check])
- question 2([order 3], payment)

### waits(?E, ?F)

- waits([order 2], [address check])
- waits([order 3], payment)

### check 1 holds(?G)

- check 1 holds([order 1])

### waits([order 1], ?H)

No answers.

### md:count("\[\]", ?I)

- md:count("\[\]", 0)

### md:count(\[[order 1]\], ?J)

- md:count(\[[order 1]\], 1)

### md:count(\[\[[order 2], [address check]\], \[[order 3], payment\]\], ?K)

- md:count(\[\[[order 2], [address check]\], \[[order 3], payment\]\], 2)

### md:count(\[\[[order 1], [paid]\], \[[order 2], [paid]\], \[[order 3], [open]\]\], ?L)

- md:count(\[\[[order 1], [paid]\], \[[order 2], [paid]\], \[[order 3], [open]\]\], 3)

### check 1 fails(?M)

No answers.

### check 1 holds([order 1])

Yes.

### ship([order 1])

Yes.

### waits([order 2], [address check])

Yes.

### waits([order 3], payment)

Yes.

[order 1]: https://example.org/orders/o1
[order 2]: https://example.org/orders/o2
[address check]: https://example.org/orders/addressCheck
[order 3]: https://example.org/orders/o3
[paid]: https://example.org/orders/paid
[open]: https://example.org/orders/open
