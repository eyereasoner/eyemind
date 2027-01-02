# Proof in Logic Markdown

## Answers

### broken(?part)

- broken(payment service)
- broken(checkout service)
- broken(website)
- broken(app)

### best(?plan, ?cost)

- best(\[catalog replica, bank backup\], 3)

## Check results

### best(?plan, ?cost)

- [x] best(\[catalog replica, bank backup\], 3)

### broken(?part)

- [x] broken(payment service)
- [x] broken(checkout service)
- [x] broken(website)
- [x] broken(app)

## Steps

### question 1(payment service)

Clause 35, line 108:

?part = payment service

- broken(payment service)

### broken(payment service)

Clause 34, line 101:

?part = payment service, ?needs = \[bank, risk\]

- part(payment service, up, \[bank, risk\])
- not works("\[\]", payment service)

### question 1(checkout service)

Clause 35, line 108:

?part = checkout service

- broken(checkout service)

### broken(checkout service)

Clause 34, line 101:

?part = checkout service, ?needs = \[catalog, payment\]

- part(checkout service, up, \[catalog, payment\])
- not works("\[\]", checkout service)

### question 1(website)

Clause 35, line 108:

?part = website

- broken(website)

### broken(website)

Clause 34, line 101:

?part = website, ?needs = \[checkout\]

- part(website, up, \[checkout\])
- not works("\[\]", website)

### question 1(app)

Clause 35, line 108:

?part = app

- broken(app)

### broken(app)

Clause 34, line 101:

?part = app, ?needs = \[checkout\]

- part(app, up, \[checkout\])
- not works("\[\]", app)

### works(\[catalog replica, bank backup\], risk cache)

Clause 31, line 86:

?plan = \[catalog replica, bank backup\], ?part = risk cache

- waits(\[catalog replica, bank backup\], risk cache, "\[\]")

### waits(\[catalog replica, bank backup\], risk cache, "\[\]")

Clause 28, line 69:

?plan = \[catalog replica, bank backup\], ?cost = 3, ?part = risk cache, ?needs = "\[\]"

- plan(\[catalog replica, bank backup\], 3)
- part(risk cache, up, "\[\]")

### plan(\[catalog replica, bank backup\], 3)

Clause 27, line 63:

?plan = \[catalog replica, bank backup\], ?cost = 3

- choice(4, \[catalog replica, bank backup\], 3)

### choice(4, \[catalog replica, bank backup\], 3)

Clause 26, line 55:

?n = 3, ?plan = \[catalog replica\], ?cost = 2, ?part = bank backup, ?price = 1, ?next = 4, ?sum = 3, `Joined0` = \[catalog replica, bank backup\]

- choice(3, \[catalog replica\], 2)
- repair(3, bank backup, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?cost must be a number
- ?price must be a number
- 3 = 2 + 1
- \[catalog replica, bank backup\] = (...\[catalog replica\], bank backup)

### choice(3, \[catalog replica\], 2)

Clause 25, line 48:

?n = 2, ?plan = \[catalog replica\], ?cost = 2, ?part = bank primary, ?price = 4, ?next = 3

- choice(2, \[catalog replica\], 2)
- repair(2, bank primary, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4

### choice(2, \[catalog replica\], 2)

Clause 26, line 55:

?n = 1, ?plan = "\[\]", ?cost = 0, ?part = catalog replica, ?price = 2, ?next = 2, ?sum = 2, `Joined0` = \[catalog replica\]

- choice(1, "\[\]", 0)
- repair(1, catalog replica, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?cost must be a number
- ?price must be a number
- 2 = 0 + 2
- \[catalog replica\] = (..."\[\]", catalog replica)

### choice(1, "\[\]", 0)

Clause 25, line 48:

?n = 0, ?plan = "\[\]", ?cost = 0, ?part = catalog primary, ?price = 3, ?next = 1

- choice(0, "\[\]", 0)
- repair(0, catalog primary, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4

### choice(0, "\[\]", 0)

Clause 24, line 44:

?state = up, ?needs = \[checkout\]

- part(website, up, \[checkout\])

### works(\[catalog replica, bank backup\], catalog replica)

Clause 31, line 86:

?plan = \[catalog replica, bank backup\], ?part = catalog replica

- waits(\[catalog replica, bank backup\], catalog replica, "\[\]")

### waits(\[catalog replica, bank backup\], catalog replica, "\[\]")

Clause 29, line 74:

?plan = \[catalog replica, bank backup\], ?cost = 3, ?part = catalog replica, ?needs = "\[\]"

- plan(\[catalog replica, bank backup\], 3)
- part(catalog replica, down, "\[\]")
- catalog replica in \[catalog replica, bank backup\]

### works(\[catalog replica, bank backup\], bank backup)

Clause 31, line 86:

?plan = \[catalog replica, bank backup\], ?part = bank backup

- waits(\[catalog replica, bank backup\], bank backup, "\[\]")

### waits(\[catalog replica, bank backup\], bank backup, "\[\]")

Clause 29, line 74:

?plan = \[catalog replica, bank backup\], ?cost = 3, ?part = bank backup, ?needs = "\[\]"

- plan(\[catalog replica, bank backup\], 3)
- part(bank backup, down, "\[\]")
- bank backup in \[catalog replica, bank backup\]

### works(\[catalog replica\], risk cache)

Clause 31, line 86:

?plan = \[catalog replica\], ?part = risk cache

- waits(\[catalog replica\], risk cache, "\[\]")

### waits(\[catalog replica\], risk cache, "\[\]")

Clause 28, line 69:

?plan = \[catalog replica\], ?cost = 2, ?part = risk cache, ?needs = "\[\]"

- plan(\[catalog replica\], 2)
- part(risk cache, up, "\[\]")

### plan(\[catalog replica\], 2)

Clause 27, line 63:

?plan = \[catalog replica\], ?cost = 2

- choice(4, \[catalog replica\], 2)

### choice(4, \[catalog replica\], 2)

Clause 25, line 48:

?n = 3, ?plan = \[catalog replica\], ?cost = 2, ?part = bank backup, ?price = 1, ?next = 4

- choice(3, \[catalog replica\], 2)
- repair(3, bank backup, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4

### works(\[catalog replica, bank primary\], risk cache)

Clause 31, line 86:

?plan = \[catalog replica, bank primary\], ?part = risk cache

- waits(\[catalog replica, bank primary\], risk cache, "\[\]")

### waits(\[catalog replica, bank primary\], risk cache, "\[\]")

Clause 28, line 69:

?plan = \[catalog replica, bank primary\], ?cost = 6, ?part = risk cache, ?needs = "\[\]"

- plan(\[catalog replica, bank primary\], 6)
- part(risk cache, up, "\[\]")

### plan(\[catalog replica, bank primary\], 6)

Clause 27, line 63:

?plan = \[catalog replica, bank primary\], ?cost = 6

- choice(4, \[catalog replica, bank primary\], 6)

### choice(4, \[catalog replica, bank primary\], 6)

Clause 25, line 48:

?n = 3, ?plan = \[catalog replica, bank primary\], ?cost = 6, ?part = bank backup, ?price = 1, ?next = 4

- choice(3, \[catalog replica, bank primary\], 6)
- repair(3, bank backup, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4

### choice(3, \[catalog replica, bank primary\], 6)

Clause 26, line 55:

?n = 2, ?plan = \[catalog replica\], ?cost = 2, ?part = bank primary, ?price = 4, ?next = 3, ?sum = 6, `Joined0` = \[catalog replica, bank primary\]

- choice(2, \[catalog replica\], 2)
- repair(2, bank primary, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?cost must be a number
- ?price must be a number
- 6 = 2 + 4
- \[catalog replica, bank primary\] = (...\[catalog replica\], bank primary)

### works(\[bank primary\], risk cache)

Clause 31, line 86:

?plan = \[bank primary\], ?part = risk cache

- waits(\[bank primary\], risk cache, "\[\]")

### waits(\[bank primary\], risk cache, "\[\]")

Clause 28, line 69:

?plan = \[bank primary\], ?cost = 4, ?part = risk cache, ?needs = "\[\]"

- plan(\[bank primary\], 4)
- part(risk cache, up, "\[\]")

### plan(\[bank primary\], 4)

Clause 27, line 63:

?plan = \[bank primary\], ?cost = 4

- choice(4, \[bank primary\], 4)

### choice(4, \[bank primary\], 4)

Clause 25, line 48:

?n = 3, ?plan = \[bank primary\], ?cost = 4, ?part = bank backup, ?price = 1, ?next = 4

- choice(3, \[bank primary\], 4)
- repair(3, bank backup, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4

### choice(3, \[bank primary\], 4)

Clause 26, line 55:

?n = 2, ?plan = "\[\]", ?cost = 0, ?part = bank primary, ?price = 4, ?next = 3, ?sum = 4, `Joined0` = \[bank primary\]

- choice(2, "\[\]", 0)
- repair(2, bank primary, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?cost must be a number
- ?price must be a number
- 4 = 0 + 4
- \[bank primary\] = (..."\[\]", bank primary)

### choice(2, "\[\]", 0)

Clause 25, line 48:

?n = 1, ?plan = "\[\]", ?cost = 0, ?part = catalog replica, ?price = 2, ?next = 2

- choice(1, "\[\]", 0)
- repair(1, catalog replica, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4

### works(\[catalog primary, bank primary\], risk cache)

Clause 31, line 86:

?plan = \[catalog primary, bank primary\], ?part = risk cache

- waits(\[catalog primary, bank primary\], risk cache, "\[\]")

### waits(\[catalog primary, bank primary\], risk cache, "\[\]")

Clause 28, line 69:

?plan = \[catalog primary, bank primary\], ?cost = 7, ?part = risk cache, ?needs = "\[\]"

- plan(\[catalog primary, bank primary\], 7)
- part(risk cache, up, "\[\]")

### plan(\[catalog primary, bank primary\], 7)

Clause 27, line 63:

?plan = \[catalog primary, bank primary\], ?cost = 7

- choice(4, \[catalog primary, bank primary\], 7)

### choice(4, \[catalog primary, bank primary\], 7)

Clause 25, line 48:

?n = 3, ?plan = \[catalog primary, bank primary\], ?cost = 7, ?part = bank backup, ?price = 1, ?next = 4

- choice(3, \[catalog primary, bank primary\], 7)
- repair(3, bank backup, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4

### choice(3, \[catalog primary, bank primary\], 7)

Clause 26, line 55:

?n = 2, ?plan = \[catalog primary\], ?cost = 3, ?part = bank primary, ?price = 4, ?next = 3, ?sum = 7, `Joined0` = \[catalog primary, bank primary\]

- choice(2, \[catalog primary\], 3)
- repair(2, bank primary, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?cost must be a number
- ?price must be a number
- 7 = 3 + 4
- \[catalog primary, bank primary\] = (...\[catalog primary\], bank primary)

### choice(2, \[catalog primary\], 3)

Clause 25, line 48:

?n = 1, ?plan = \[catalog primary\], ?cost = 3, ?part = catalog replica, ?price = 2, ?next = 2

- choice(1, \[catalog primary\], 3)
- repair(1, catalog replica, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4

### choice(1, \[catalog primary\], 3)

Clause 26, line 55:

?n = 0, ?plan = "\[\]", ?cost = 0, ?part = catalog primary, ?price = 3, ?next = 1, ?sum = 3, `Joined0` = \[catalog primary\]

- choice(0, "\[\]", 0)
- repair(0, catalog primary, 3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 4
- ?cost must be a number
- ?price must be a number
- 3 = 0 + 3
- \[catalog primary\] = (..."\[\]", catalog primary)

### works(\[catalog replica, bank primary, bank backup\], risk cache)

Clause 31, line 86:

?plan = \[catalog replica, bank primary, bank backup\], ?part = risk cache

- waits(\[catalog replica, bank primary, bank backup\], risk cache, "\[\]")

### waits(\[catalog replica, bank primary, bank backup\], risk cache, "\[\]")

Clause 28, line 69:

?plan = \[catalog replica, bank primary, bank backup\], ?cost = 7, ?part = risk cache, ?needs = "\[\]"

- plan(\[catalog replica, bank primary, bank backup\], 7)
- part(risk cache, up, "\[\]")

### plan(\[catalog replica, bank primary, bank backup\], 7)

Clause 27, line 63:

?plan = \[catalog replica, bank primary, bank backup\], ?cost = 7

- choice(4, \[catalog replica, bank primary, bank backup\], 7)

### choice(4, \[catalog replica, bank primary, bank backup\], 7)

Clause 26, line 55:

?n = 3, ?plan = \[catalog replica, bank primary\], ?cost = 6, ?part = bank backup, ?price = 1, ?next = 4, ?sum = 7, `Joined0` = \[catalog replica, bank primary, bank backup\]

- choice(3, \[catalog replica, bank primary\], 6)
- repair(3, bank backup, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?cost must be a number
- ?price must be a number
- 7 = 6 + 1
- \[catalog replica, bank primary, bank backup\] = (...\[catalog replica, bank primary\], bank backup)

### works(\[bank primary, bank backup\], risk cache)

Clause 31, line 86:

?plan = \[bank primary, bank backup\], ?part = risk cache

- waits(\[bank primary, bank backup\], risk cache, "\[\]")

### waits(\[bank primary, bank backup\], risk cache, "\[\]")

Clause 28, line 69:

?plan = \[bank primary, bank backup\], ?cost = 5, ?part = risk cache, ?needs = "\[\]"

- plan(\[bank primary, bank backup\], 5)
- part(risk cache, up, "\[\]")

### plan(\[bank primary, bank backup\], 5)

Clause 27, line 63:

?plan = \[bank primary, bank backup\], ?cost = 5

- choice(4, \[bank primary, bank backup\], 5)

### choice(4, \[bank primary, bank backup\], 5)

Clause 26, line 55:

?n = 3, ?plan = \[bank primary\], ?cost = 4, ?part = bank backup, ?price = 1, ?next = 4, ?sum = 5, `Joined0` = \[bank primary, bank backup\]

- choice(3, \[bank primary\], 4)
- repair(3, bank backup, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?cost must be a number
- ?price must be a number
- 5 = 4 + 1
- \[bank primary, bank backup\] = (...\[bank primary\], bank backup)

### works(\[catalog primary, bank primary, bank backup\], risk cache)

Clause 31, line 86:

?plan = \[catalog primary, bank primary, bank backup\], ?part = risk cache

- waits(\[catalog primary, bank primary, bank backup\], risk cache, "\[\]")

### waits(\[catalog primary, bank primary, bank backup\], risk cache, "\[\]")

Clause 28, line 69:

?plan = \[catalog primary, bank primary, bank backup\], ?cost = 8, ?part = risk cache, ?needs = "\[\]"

- plan(\[catalog primary, bank primary, bank backup\], 8)
- part(risk cache, up, "\[\]")

### plan(\[catalog primary, bank primary, bank backup\], 8)

Clause 27, line 63:

?plan = \[catalog primary, bank primary, bank backup\], ?cost = 8

- choice(4, \[catalog primary, bank primary, bank backup\], 8)

### choice(4, \[catalog primary, bank primary, bank backup\], 8)

Clause 26, line 55:

?n = 3, ?plan = \[catalog primary, bank primary\], ?cost = 7, ?part = bank backup, ?price = 1, ?next = 4, ?sum = 8, `Joined0` = \[catalog primary, bank primary, bank backup\]

- choice(3, \[catalog primary, bank primary\], 7)
- repair(3, bank backup, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?cost must be a number
- ?price must be a number
- 8 = 7 + 1
- \[catalog primary, bank primary, bank backup\] = (...\[catalog primary, bank primary\], bank backup)

### works(\[bank backup\], risk cache)

Clause 31, line 86:

?plan = \[bank backup\], ?part = risk cache

- waits(\[bank backup\], risk cache, "\[\]")

### waits(\[bank backup\], risk cache, "\[\]")

Clause 28, line 69:

?plan = \[bank backup\], ?cost = 1, ?part = risk cache, ?needs = "\[\]"

- plan(\[bank backup\], 1)
- part(risk cache, up, "\[\]")

### plan(\[bank backup\], 1)

Clause 27, line 63:

?plan = \[bank backup\], ?cost = 1

- choice(4, \[bank backup\], 1)

### choice(4, \[bank backup\], 1)

Clause 26, line 55:

?n = 3, ?plan = "\[\]", ?cost = 0, ?part = bank backup, ?price = 1, ?next = 4, ?sum = 1, `Joined0` = \[bank backup\]

- choice(3, "\[\]", 0)
- repair(3, bank backup, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?cost must be a number
- ?price must be a number
- 1 = 0 + 1
- \[bank backup\] = (..."\[\]", bank backup)

### choice(3, "\[\]", 0)

Clause 25, line 48:

?n = 2, ?plan = "\[\]", ?cost = 0, ?part = bank primary, ?price = 4, ?next = 3

- choice(2, "\[\]", 0)
- repair(2, bank primary, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4

### works(\[catalog primary, bank backup\], risk cache)

Clause 31, line 86:

?plan = \[catalog primary, bank backup\], ?part = risk cache

- waits(\[catalog primary, bank backup\], risk cache, "\[\]")

### waits(\[catalog primary, bank backup\], risk cache, "\[\]")

Clause 28, line 69:

?plan = \[catalog primary, bank backup\], ?cost = 4, ?part = risk cache, ?needs = "\[\]"

- plan(\[catalog primary, bank backup\], 4)
- part(risk cache, up, "\[\]")

### plan(\[catalog primary, bank backup\], 4)

Clause 27, line 63:

?plan = \[catalog primary, bank backup\], ?cost = 4

- choice(4, \[catalog primary, bank backup\], 4)

### choice(4, \[catalog primary, bank backup\], 4)

Clause 26, line 55:

?n = 3, ?plan = \[catalog primary\], ?cost = 3, ?part = bank backup, ?price = 1, ?next = 4, ?sum = 4, `Joined0` = \[catalog primary, bank backup\]

- choice(3, \[catalog primary\], 3)
- repair(3, bank backup, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?cost must be a number
- ?price must be a number
- 4 = 3 + 1
- \[catalog primary, bank backup\] = (...\[catalog primary\], bank backup)

### choice(3, \[catalog primary\], 3)

Clause 25, line 48:

?n = 2, ?plan = \[catalog primary\], ?cost = 3, ?part = bank primary, ?price = 4, ?next = 3

- choice(2, \[catalog primary\], 3)
- repair(2, bank primary, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4

### works(\[catalog primary, catalog replica, bank backup\], risk cache)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank backup\], ?part = risk cache

- waits(\[catalog primary, catalog replica, bank backup\], risk cache, "\[\]")

### waits(\[catalog primary, catalog replica, bank backup\], risk cache, "\[\]")

Clause 28, line 69:

?plan = \[catalog primary, catalog replica, bank backup\], ?cost = 6, ?part = risk cache, ?needs = "\[\]"

- plan(\[catalog primary, catalog replica, bank backup\], 6)
- part(risk cache, up, "\[\]")

### plan(\[catalog primary, catalog replica, bank backup\], 6)

Clause 27, line 63:

?plan = \[catalog primary, catalog replica, bank backup\], ?cost = 6

- choice(4, \[catalog primary, catalog replica, bank backup\], 6)

### choice(4, \[catalog primary, catalog replica, bank backup\], 6)

Clause 26, line 55:

?n = 3, ?plan = \[catalog primary, catalog replica\], ?cost = 5, ?part = bank backup, ?price = 1, ?next = 4, ?sum = 6, `Joined0` = \[catalog primary, catalog replica, bank backup\]

- choice(3, \[catalog primary, catalog replica\], 5)
- repair(3, bank backup, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?cost must be a number
- ?price must be a number
- 6 = 5 + 1
- \[catalog primary, catalog replica, bank backup\] = (...\[catalog primary, catalog replica\], bank backup)

### choice(3, \[catalog primary, catalog replica\], 5)

Clause 25, line 48:

?n = 2, ?plan = \[catalog primary, catalog replica\], ?cost = 5, ?part = bank primary, ?price = 4, ?next = 3

- choice(2, \[catalog primary, catalog replica\], 5)
- repair(2, bank primary, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4

### choice(2, \[catalog primary, catalog replica\], 5)

Clause 26, line 55:

?n = 1, ?plan = \[catalog primary\], ?cost = 3, ?part = catalog replica, ?price = 2, ?next = 2, ?sum = 5, `Joined0` = \[catalog primary, catalog replica\]

- choice(1, \[catalog primary\], 3)
- repair(1, catalog replica, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 4
- ?cost must be a number
- ?price must be a number
- 5 = 3 + 2
- \[catalog primary, catalog replica\] = (...\[catalog primary\], catalog replica)

### works(\[catalog replica\], catalog replica)

Clause 31, line 86:

?plan = \[catalog replica\], ?part = catalog replica

- waits(\[catalog replica\], catalog replica, "\[\]")

### waits(\[catalog replica\], catalog replica, "\[\]")

Clause 29, line 74:

?plan = \[catalog replica\], ?cost = 2, ?part = catalog replica, ?needs = "\[\]"

- plan(\[catalog replica\], 2)
- part(catalog replica, down, "\[\]")
- catalog replica in \[catalog replica\]

### works(\[catalog replica, bank primary\], catalog replica)

Clause 31, line 86:

?plan = \[catalog replica, bank primary\], ?part = catalog replica

- waits(\[catalog replica, bank primary\], catalog replica, "\[\]")

### waits(\[catalog replica, bank primary\], catalog replica, "\[\]")

Clause 29, line 74:

?plan = \[catalog replica, bank primary\], ?cost = 6, ?part = catalog replica, ?needs = "\[\]"

- plan(\[catalog replica, bank primary\], 6)
- part(catalog replica, down, "\[\]")
- catalog replica in \[catalog replica, bank primary\]

### works(\[catalog replica, bank primary\], bank primary)

Clause 31, line 86:

?plan = \[catalog replica, bank primary\], ?part = bank primary

- waits(\[catalog replica, bank primary\], bank primary, "\[\]")

### waits(\[catalog replica, bank primary\], bank primary, "\[\]")

Clause 29, line 74:

?plan = \[catalog replica, bank primary\], ?cost = 6, ?part = bank primary, ?needs = "\[\]"

- plan(\[catalog replica, bank primary\], 6)
- part(bank primary, down, "\[\]")
- bank primary in \[catalog replica, bank primary\]

### works(\[bank primary\], bank primary)

Clause 31, line 86:

?plan = \[bank primary\], ?part = bank primary

- waits(\[bank primary\], bank primary, "\[\]")

### waits(\[bank primary\], bank primary, "\[\]")

Clause 29, line 74:

?plan = \[bank primary\], ?cost = 4, ?part = bank primary, ?needs = "\[\]"

- plan(\[bank primary\], 4)
- part(bank primary, down, "\[\]")
- bank primary in \[bank primary\]

### works(\[catalog primary, bank primary\], catalog primary)

Clause 31, line 86:

?plan = \[catalog primary, bank primary\], ?part = catalog primary

- waits(\[catalog primary, bank primary\], catalog primary, "\[\]")

### waits(\[catalog primary, bank primary\], catalog primary, "\[\]")

Clause 29, line 74:

?plan = \[catalog primary, bank primary\], ?cost = 7, ?part = catalog primary, ?needs = "\[\]"

- plan(\[catalog primary, bank primary\], 7)
- part(catalog primary, down, "\[\]")
- catalog primary in \[catalog primary, bank primary\]

### works(\[catalog primary, bank primary\], bank primary)

Clause 31, line 86:

?plan = \[catalog primary, bank primary\], ?part = bank primary

- waits(\[catalog primary, bank primary\], bank primary, "\[\]")

### waits(\[catalog primary, bank primary\], bank primary, "\[\]")

Clause 29, line 74:

?plan = \[catalog primary, bank primary\], ?cost = 7, ?part = bank primary, ?needs = "\[\]"

- plan(\[catalog primary, bank primary\], 7)
- part(bank primary, down, "\[\]")
- bank primary in \[catalog primary, bank primary\]

### works(\[catalog replica, bank primary, bank backup\], catalog replica)

Clause 31, line 86:

?plan = \[catalog replica, bank primary, bank backup\], ?part = catalog replica

- waits(\[catalog replica, bank primary, bank backup\], catalog replica, "\[\]")

### waits(\[catalog replica, bank primary, bank backup\], catalog replica, "\[\]")

Clause 29, line 74:

?plan = \[catalog replica, bank primary, bank backup\], ?cost = 7, ?part = catalog replica, ?needs = "\[\]"

- plan(\[catalog replica, bank primary, bank backup\], 7)
- part(catalog replica, down, "\[\]")
- catalog replica in \[catalog replica, bank primary, bank backup\]

### works(\[catalog replica, bank primary, bank backup\], bank primary)

Clause 31, line 86:

?plan = \[catalog replica, bank primary, bank backup\], ?part = bank primary

- waits(\[catalog replica, bank primary, bank backup\], bank primary, "\[\]")

### waits(\[catalog replica, bank primary, bank backup\], bank primary, "\[\]")

Clause 29, line 74:

?plan = \[catalog replica, bank primary, bank backup\], ?cost = 7, ?part = bank primary, ?needs = "\[\]"

- plan(\[catalog replica, bank primary, bank backup\], 7)
- part(bank primary, down, "\[\]")
- bank primary in \[catalog replica, bank primary, bank backup\]

### works(\[catalog replica, bank primary, bank backup\], bank backup)

Clause 31, line 86:

?plan = \[catalog replica, bank primary, bank backup\], ?part = bank backup

- waits(\[catalog replica, bank primary, bank backup\], bank backup, "\[\]")

### waits(\[catalog replica, bank primary, bank backup\], bank backup, "\[\]")

Clause 29, line 74:

?plan = \[catalog replica, bank primary, bank backup\], ?cost = 7, ?part = bank backup, ?needs = "\[\]"

- plan(\[catalog replica, bank primary, bank backup\], 7)
- part(bank backup, down, "\[\]")
- bank backup in \[catalog replica, bank primary, bank backup\]

### works(\[bank primary, bank backup\], bank primary)

Clause 31, line 86:

?plan = \[bank primary, bank backup\], ?part = bank primary

- waits(\[bank primary, bank backup\], bank primary, "\[\]")

### waits(\[bank primary, bank backup\], bank primary, "\[\]")

Clause 29, line 74:

?plan = \[bank primary, bank backup\], ?cost = 5, ?part = bank primary, ?needs = "\[\]"

- plan(\[bank primary, bank backup\], 5)
- part(bank primary, down, "\[\]")
- bank primary in \[bank primary, bank backup\]

### works(\[bank primary, bank backup\], bank backup)

Clause 31, line 86:

?plan = \[bank primary, bank backup\], ?part = bank backup

- waits(\[bank primary, bank backup\], bank backup, "\[\]")

### waits(\[bank primary, bank backup\], bank backup, "\[\]")

Clause 29, line 74:

?plan = \[bank primary, bank backup\], ?cost = 5, ?part = bank backup, ?needs = "\[\]"

- plan(\[bank primary, bank backup\], 5)
- part(bank backup, down, "\[\]")
- bank backup in \[bank primary, bank backup\]

### works(\[catalog primary, bank primary, bank backup\], catalog primary)

Clause 31, line 86:

?plan = \[catalog primary, bank primary, bank backup\], ?part = catalog primary

- waits(\[catalog primary, bank primary, bank backup\], catalog primary, "\[\]")

### waits(\[catalog primary, bank primary, bank backup\], catalog primary, "\[\]")

Clause 29, line 74:

?plan = \[catalog primary, bank primary, bank backup\], ?cost = 8, ?part = catalog primary, ?needs = "\[\]"

- plan(\[catalog primary, bank primary, bank backup\], 8)
- part(catalog primary, down, "\[\]")
- catalog primary in \[catalog primary, bank primary, bank backup\]

### works(\[catalog primary, bank primary, bank backup\], bank primary)

Clause 31, line 86:

?plan = \[catalog primary, bank primary, bank backup\], ?part = bank primary

- waits(\[catalog primary, bank primary, bank backup\], bank primary, "\[\]")

### waits(\[catalog primary, bank primary, bank backup\], bank primary, "\[\]")

Clause 29, line 74:

?plan = \[catalog primary, bank primary, bank backup\], ?cost = 8, ?part = bank primary, ?needs = "\[\]"

- plan(\[catalog primary, bank primary, bank backup\], 8)
- part(bank primary, down, "\[\]")
- bank primary in \[catalog primary, bank primary, bank backup\]

### works(\[catalog primary, bank primary, bank backup\], bank backup)

Clause 31, line 86:

?plan = \[catalog primary, bank primary, bank backup\], ?part = bank backup

- waits(\[catalog primary, bank primary, bank backup\], bank backup, "\[\]")

### waits(\[catalog primary, bank primary, bank backup\], bank backup, "\[\]")

Clause 29, line 74:

?plan = \[catalog primary, bank primary, bank backup\], ?cost = 8, ?part = bank backup, ?needs = "\[\]"

- plan(\[catalog primary, bank primary, bank backup\], 8)
- part(bank backup, down, "\[\]")
- bank backup in \[catalog primary, bank primary, bank backup\]

### works(\[bank backup\], bank backup)

Clause 31, line 86:

?plan = \[bank backup\], ?part = bank backup

- waits(\[bank backup\], bank backup, "\[\]")

### waits(\[bank backup\], bank backup, "\[\]")

Clause 29, line 74:

?plan = \[bank backup\], ?cost = 1, ?part = bank backup, ?needs = "\[\]"

- plan(\[bank backup\], 1)
- part(bank backup, down, "\[\]")
- bank backup in \[bank backup\]

### works(\[catalog primary, bank backup\], catalog primary)

Clause 31, line 86:

?plan = \[catalog primary, bank backup\], ?part = catalog primary

- waits(\[catalog primary, bank backup\], catalog primary, "\[\]")

### waits(\[catalog primary, bank backup\], catalog primary, "\[\]")

Clause 29, line 74:

?plan = \[catalog primary, bank backup\], ?cost = 4, ?part = catalog primary, ?needs = "\[\]"

- plan(\[catalog primary, bank backup\], 4)
- part(catalog primary, down, "\[\]")
- catalog primary in \[catalog primary, bank backup\]

### works(\[catalog primary, bank backup\], bank backup)

Clause 31, line 86:

?plan = \[catalog primary, bank backup\], ?part = bank backup

- waits(\[catalog primary, bank backup\], bank backup, "\[\]")

### waits(\[catalog primary, bank backup\], bank backup, "\[\]")

Clause 29, line 74:

?plan = \[catalog primary, bank backup\], ?cost = 4, ?part = bank backup, ?needs = "\[\]"

- plan(\[catalog primary, bank backup\], 4)
- part(bank backup, down, "\[\]")
- bank backup in \[catalog primary, bank backup\]

### works(\[catalog primary, catalog replica, bank backup\], catalog primary)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank backup\], ?part = catalog primary

- waits(\[catalog primary, catalog replica, bank backup\], catalog primary, "\[\]")

### waits(\[catalog primary, catalog replica, bank backup\], catalog primary, "\[\]")

Clause 29, line 74:

?plan = \[catalog primary, catalog replica, bank backup\], ?cost = 6, ?part = catalog primary, ?needs = "\[\]"

- plan(\[catalog primary, catalog replica, bank backup\], 6)
- part(catalog primary, down, "\[\]")
- catalog primary in \[catalog primary, catalog replica, bank backup\]

### works(\[catalog primary, catalog replica, bank backup\], catalog replica)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank backup\], ?part = catalog replica

- waits(\[catalog primary, catalog replica, bank backup\], catalog replica, "\[\]")

### waits(\[catalog primary, catalog replica, bank backup\], catalog replica, "\[\]")

Clause 29, line 74:

?plan = \[catalog primary, catalog replica, bank backup\], ?cost = 6, ?part = catalog replica, ?needs = "\[\]"

- plan(\[catalog primary, catalog replica, bank backup\], 6)
- part(catalog replica, down, "\[\]")
- catalog replica in \[catalog primary, catalog replica, bank backup\]

### works(\[catalog primary, catalog replica, bank backup\], bank backup)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank backup\], ?part = bank backup

- waits(\[catalog primary, catalog replica, bank backup\], bank backup, "\[\]")

### waits(\[catalog primary, catalog replica, bank backup\], bank backup, "\[\]")

Clause 29, line 74:

?plan = \[catalog primary, catalog replica, bank backup\], ?cost = 6, ?part = bank backup, ?needs = "\[\]"

- plan(\[catalog primary, catalog replica, bank backup\], 6)
- part(bank backup, down, "\[\]")
- bank backup in \[catalog primary, catalog replica, bank backup\]

### works(\[catalog replica, bank backup\], risk check)

Clause 31, line 86:

?plan = \[catalog replica, bank backup\], ?part = risk check

- waits(\[catalog replica, bank backup\], risk check, "\[\]")

### waits(\[catalog replica, bank backup\], risk check, "\[\]")

Clause 30, line 80:

?plan = \[catalog replica, bank backup\], ?part = risk check, ?need = signal, ?rest = "\[\]", ?other = risk cache

- waits(\[catalog replica, bank backup\], risk check, \[signal\])
- works(\[catalog replica, bank backup\], risk cache)
- gives(risk cache, signal)

### waits(\[catalog replica, bank backup\], risk check, \[signal\])

Clause 28, line 69:

?plan = \[catalog replica, bank backup\], ?cost = 3, ?part = risk check, ?needs = \[signal\]

- plan(\[catalog replica, bank backup\], 3)
- part(risk check, up, \[signal\])

### works("\[\]", risk cache)

Clause 31, line 86:

?plan = "\[\]", ?part = risk cache

- waits("\[\]", risk cache, "\[\]")

### waits("\[\]", risk cache, "\[\]")

Clause 28, line 69:

?plan = "\[\]", ?cost = 0, ?part = risk cache, ?needs = "\[\]"

- plan("\[\]", 0)
- part(risk cache, up, "\[\]")

### plan("\[\]", 0)

Clause 27, line 63:

?plan = "\[\]", ?cost = 0

- choice(4, "\[\]", 0)

### choice(4, "\[\]", 0)

Clause 25, line 48:

?n = 3, ?plan = "\[\]", ?cost = 0, ?part = bank backup, ?price = 1, ?next = 4

- choice(3, "\[\]", 0)
- repair(3, bank backup, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4

### works(\[catalog primary\], risk cache)

Clause 31, line 86:

?plan = \[catalog primary\], ?part = risk cache

- waits(\[catalog primary\], risk cache, "\[\]")

### waits(\[catalog primary\], risk cache, "\[\]")

Clause 28, line 69:

?plan = \[catalog primary\], ?cost = 3, ?part = risk cache, ?needs = "\[\]"

- plan(\[catalog primary\], 3)
- part(risk cache, up, "\[\]")

### plan(\[catalog primary\], 3)

Clause 27, line 63:

?plan = \[catalog primary\], ?cost = 3

- choice(4, \[catalog primary\], 3)

### choice(4, \[catalog primary\], 3)

Clause 25, line 48:

?n = 3, ?plan = \[catalog primary\], ?cost = 3, ?part = bank backup, ?price = 1, ?next = 4

- choice(3, \[catalog primary\], 3)
- repair(3, bank backup, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4

### works(\[catalog primary, catalog replica\], risk cache)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica\], ?part = risk cache

- waits(\[catalog primary, catalog replica\], risk cache, "\[\]")

### waits(\[catalog primary, catalog replica\], risk cache, "\[\]")

Clause 28, line 69:

?plan = \[catalog primary, catalog replica\], ?cost = 5, ?part = risk cache, ?needs = "\[\]"

- plan(\[catalog primary, catalog replica\], 5)
- part(risk cache, up, "\[\]")

### plan(\[catalog primary, catalog replica\], 5)

Clause 27, line 63:

?plan = \[catalog primary, catalog replica\], ?cost = 5

- choice(4, \[catalog primary, catalog replica\], 5)

### choice(4, \[catalog primary, catalog replica\], 5)

Clause 25, line 48:

?n = 3, ?plan = \[catalog primary, catalog replica\], ?cost = 5, ?part = bank backup, ?price = 1, ?next = 4

- choice(3, \[catalog primary, catalog replica\], 5)
- repair(3, bank backup, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4

### works(\[catalog primary, catalog replica, bank primary\], risk cache)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank primary\], ?part = risk cache

- waits(\[catalog primary, catalog replica, bank primary\], risk cache, "\[\]")

### waits(\[catalog primary, catalog replica, bank primary\], risk cache, "\[\]")

Clause 28, line 69:

?plan = \[catalog primary, catalog replica, bank primary\], ?cost = 9, ?part = risk cache, ?needs = "\[\]"

- plan(\[catalog primary, catalog replica, bank primary\], 9)
- part(risk cache, up, "\[\]")

### plan(\[catalog primary, catalog replica, bank primary\], 9)

Clause 27, line 63:

?plan = \[catalog primary, catalog replica, bank primary\], ?cost = 9

- choice(4, \[catalog primary, catalog replica, bank primary\], 9)

### choice(4, \[catalog primary, catalog replica, bank primary\], 9)

Clause 25, line 48:

?n = 3, ?plan = \[catalog primary, catalog replica, bank primary\], ?cost = 9, ?part = bank backup, ?price = 1, ?next = 4

- choice(3, \[catalog primary, catalog replica, bank primary\], 9)
- repair(3, bank backup, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4

### choice(3, \[catalog primary, catalog replica, bank primary\], 9)

Clause 26, line 55:

?n = 2, ?plan = \[catalog primary, catalog replica\], ?cost = 5, ?part = bank primary, ?price = 4, ?next = 3, ?sum = 9, `Joined0` = \[catalog primary, catalog replica, bank primary\]

- choice(2, \[catalog primary, catalog replica\], 5)
- repair(2, bank primary, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 4
- ?cost must be a number
- ?price must be a number
- 9 = 5 + 4
- \[catalog primary, catalog replica, bank primary\] = (...\[catalog primary, catalog replica\], bank primary)

### works(\[catalog primary, catalog replica, bank primary, bank backup\], risk cache)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?part = risk cache

- waits(\[catalog primary, catalog replica, bank primary, bank backup\], risk cache, "\[\]")

### waits(\[catalog primary, catalog replica, bank primary, bank backup\], risk cache, "\[\]")

Clause 28, line 69:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?cost = 10, ?part = risk cache, ?needs = "\[\]"

- plan(\[catalog primary, catalog replica, bank primary, bank backup\], 10)
- part(risk cache, up, "\[\]")

### plan(\[catalog primary, catalog replica, bank primary, bank backup\], 10)

Clause 27, line 63:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?cost = 10

- choice(4, \[catalog primary, catalog replica, bank primary, bank backup\], 10)

### choice(4, \[catalog primary, catalog replica, bank primary, bank backup\], 10)

Clause 26, line 55:

?n = 3, ?plan = \[catalog primary, catalog replica, bank primary\], ?cost = 9, ?part = bank backup, ?price = 1, ?next = 4, ?sum = 10, `Joined0` = \[catalog primary, catalog replica, bank primary, bank backup\]

- choice(3, \[catalog primary, catalog replica, bank primary\], 9)
- repair(3, bank backup, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 4
- ?cost must be a number
- ?price must be a number
- 10 = 9 + 1
- \[catalog primary, catalog replica, bank primary, bank backup\] = (...\[catalog primary, catalog replica, bank primary\], bank backup)

### works(\[catalog primary\], catalog primary)

Clause 31, line 86:

?plan = \[catalog primary\], ?part = catalog primary

- waits(\[catalog primary\], catalog primary, "\[\]")

### waits(\[catalog primary\], catalog primary, "\[\]")

Clause 29, line 74:

?plan = \[catalog primary\], ?cost = 3, ?part = catalog primary, ?needs = "\[\]"

- plan(\[catalog primary\], 3)
- part(catalog primary, down, "\[\]")
- catalog primary in \[catalog primary\]

### works(\[catalog primary, catalog replica\], catalog primary)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica\], ?part = catalog primary

- waits(\[catalog primary, catalog replica\], catalog primary, "\[\]")

### waits(\[catalog primary, catalog replica\], catalog primary, "\[\]")

Clause 29, line 74:

?plan = \[catalog primary, catalog replica\], ?cost = 5, ?part = catalog primary, ?needs = "\[\]"

- plan(\[catalog primary, catalog replica\], 5)
- part(catalog primary, down, "\[\]")
- catalog primary in \[catalog primary, catalog replica\]

### works(\[catalog primary, catalog replica\], catalog replica)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica\], ?part = catalog replica

- waits(\[catalog primary, catalog replica\], catalog replica, "\[\]")

### waits(\[catalog primary, catalog replica\], catalog replica, "\[\]")

Clause 29, line 74:

?plan = \[catalog primary, catalog replica\], ?cost = 5, ?part = catalog replica, ?needs = "\[\]"

- plan(\[catalog primary, catalog replica\], 5)
- part(catalog replica, down, "\[\]")
- catalog replica in \[catalog primary, catalog replica\]

### works(\[catalog primary, catalog replica, bank primary\], catalog primary)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank primary\], ?part = catalog primary

- waits(\[catalog primary, catalog replica, bank primary\], catalog primary, "\[\]")

### waits(\[catalog primary, catalog replica, bank primary\], catalog primary, "\[\]")

Clause 29, line 74:

?plan = \[catalog primary, catalog replica, bank primary\], ?cost = 9, ?part = catalog primary, ?needs = "\[\]"

- plan(\[catalog primary, catalog replica, bank primary\], 9)
- part(catalog primary, down, "\[\]")
- catalog primary in \[catalog primary, catalog replica, bank primary\]

### works(\[catalog primary, catalog replica, bank primary\], catalog replica)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank primary\], ?part = catalog replica

- waits(\[catalog primary, catalog replica, bank primary\], catalog replica, "\[\]")

### waits(\[catalog primary, catalog replica, bank primary\], catalog replica, "\[\]")

Clause 29, line 74:

?plan = \[catalog primary, catalog replica, bank primary\], ?cost = 9, ?part = catalog replica, ?needs = "\[\]"

- plan(\[catalog primary, catalog replica, bank primary\], 9)
- part(catalog replica, down, "\[\]")
- catalog replica in \[catalog primary, catalog replica, bank primary\]

### works(\[catalog primary, catalog replica, bank primary\], bank primary)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank primary\], ?part = bank primary

- waits(\[catalog primary, catalog replica, bank primary\], bank primary, "\[\]")

### waits(\[catalog primary, catalog replica, bank primary\], bank primary, "\[\]")

Clause 29, line 74:

?plan = \[catalog primary, catalog replica, bank primary\], ?cost = 9, ?part = bank primary, ?needs = "\[\]"

- plan(\[catalog primary, catalog replica, bank primary\], 9)
- part(bank primary, down, "\[\]")
- bank primary in \[catalog primary, catalog replica, bank primary\]

### works(\[catalog primary, catalog replica, bank primary, bank backup\], catalog primary)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?part = catalog primary

- waits(\[catalog primary, catalog replica, bank primary, bank backup\], catalog primary, "\[\]")

### waits(\[catalog primary, catalog replica, bank primary, bank backup\], catalog primary, "\[\]")

Clause 29, line 74:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?cost = 10, ?part = catalog primary, ?needs = "\[\]"

- plan(\[catalog primary, catalog replica, bank primary, bank backup\], 10)
- part(catalog primary, down, "\[\]")
- catalog primary in \[catalog primary, catalog replica, bank primary, bank backup\]

### works(\[catalog primary, catalog replica, bank primary, bank backup\], catalog replica)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?part = catalog replica

- waits(\[catalog primary, catalog replica, bank primary, bank backup\], catalog replica, "\[\]")

### waits(\[catalog primary, catalog replica, bank primary, bank backup\], catalog replica, "\[\]")

Clause 29, line 74:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?cost = 10, ?part = catalog replica, ?needs = "\[\]"

- plan(\[catalog primary, catalog replica, bank primary, bank backup\], 10)
- part(catalog replica, down, "\[\]")
- catalog replica in \[catalog primary, catalog replica, bank primary, bank backup\]

### works(\[catalog primary, catalog replica, bank primary, bank backup\], bank primary)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?part = bank primary

- waits(\[catalog primary, catalog replica, bank primary, bank backup\], bank primary, "\[\]")

### waits(\[catalog primary, catalog replica, bank primary, bank backup\], bank primary, "\[\]")

Clause 29, line 74:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?cost = 10, ?part = bank primary, ?needs = "\[\]"

- plan(\[catalog primary, catalog replica, bank primary, bank backup\], 10)
- part(bank primary, down, "\[\]")
- bank primary in \[catalog primary, catalog replica, bank primary, bank backup\]

### works(\[catalog primary, catalog replica, bank primary, bank backup\], bank backup)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?part = bank backup

- waits(\[catalog primary, catalog replica, bank primary, bank backup\], bank backup, "\[\]")

### waits(\[catalog primary, catalog replica, bank primary, bank backup\], bank backup, "\[\]")

Clause 29, line 74:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?cost = 10, ?part = bank backup, ?needs = "\[\]"

- plan(\[catalog primary, catalog replica, bank primary, bank backup\], 10)
- part(bank backup, down, "\[\]")
- bank backup in \[catalog primary, catalog replica, bank primary, bank backup\]

### works(\[catalog replica\], risk check)

Clause 31, line 86:

?plan = \[catalog replica\], ?part = risk check

- waits(\[catalog replica\], risk check, "\[\]")

### waits(\[catalog replica\], risk check, "\[\]")

Clause 30, line 80:

?plan = \[catalog replica\], ?part = risk check, ?need = signal, ?rest = "\[\]", ?other = risk cache

- waits(\[catalog replica\], risk check, \[signal\])
- works(\[catalog replica\], risk cache)
- gives(risk cache, signal)

### waits(\[catalog replica\], risk check, \[signal\])

Clause 28, line 69:

?plan = \[catalog replica\], ?cost = 2, ?part = risk check, ?needs = \[signal\]

- plan(\[catalog replica\], 2)
- part(risk check, up, \[signal\])

### works(\[catalog replica, bank primary\], risk check)

Clause 31, line 86:

?plan = \[catalog replica, bank primary\], ?part = risk check

- waits(\[catalog replica, bank primary\], risk check, "\[\]")

### waits(\[catalog replica, bank primary\], risk check, "\[\]")

Clause 30, line 80:

?plan = \[catalog replica, bank primary\], ?part = risk check, ?need = signal, ?rest = "\[\]", ?other = risk cache

- waits(\[catalog replica, bank primary\], risk check, \[signal\])
- works(\[catalog replica, bank primary\], risk cache)
- gives(risk cache, signal)

### waits(\[catalog replica, bank primary\], risk check, \[signal\])

Clause 28, line 69:

?plan = \[catalog replica, bank primary\], ?cost = 6, ?part = risk check, ?needs = \[signal\]

- plan(\[catalog replica, bank primary\], 6)
- part(risk check, up, \[signal\])

### works(\[bank primary\], risk check)

Clause 31, line 86:

?plan = \[bank primary\], ?part = risk check

- waits(\[bank primary\], risk check, "\[\]")

### waits(\[bank primary\], risk check, "\[\]")

Clause 30, line 80:

?plan = \[bank primary\], ?part = risk check, ?need = signal, ?rest = "\[\]", ?other = risk cache

- waits(\[bank primary\], risk check, \[signal\])
- works(\[bank primary\], risk cache)
- gives(risk cache, signal)

### waits(\[bank primary\], risk check, \[signal\])

Clause 28, line 69:

?plan = \[bank primary\], ?cost = 4, ?part = risk check, ?needs = \[signal\]

- plan(\[bank primary\], 4)
- part(risk check, up, \[signal\])

### works(\[catalog primary, bank primary\], risk check)

Clause 31, line 86:

?plan = \[catalog primary, bank primary\], ?part = risk check

- waits(\[catalog primary, bank primary\], risk check, "\[\]")

### waits(\[catalog primary, bank primary\], risk check, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, bank primary\], ?part = risk check, ?need = signal, ?rest = "\[\]", ?other = risk cache

- waits(\[catalog primary, bank primary\], risk check, \[signal\])
- works(\[catalog primary, bank primary\], risk cache)
- gives(risk cache, signal)

### waits(\[catalog primary, bank primary\], risk check, \[signal\])

Clause 28, line 69:

?plan = \[catalog primary, bank primary\], ?cost = 7, ?part = risk check, ?needs = \[signal\]

- plan(\[catalog primary, bank primary\], 7)
- part(risk check, up, \[signal\])

### works(\[catalog replica, bank primary, bank backup\], risk check)

Clause 31, line 86:

?plan = \[catalog replica, bank primary, bank backup\], ?part = risk check

- waits(\[catalog replica, bank primary, bank backup\], risk check, "\[\]")

### waits(\[catalog replica, bank primary, bank backup\], risk check, "\[\]")

Clause 30, line 80:

?plan = \[catalog replica, bank primary, bank backup\], ?part = risk check, ?need = signal, ?rest = "\[\]", ?other = risk cache

- waits(\[catalog replica, bank primary, bank backup\], risk check, \[signal\])
- works(\[catalog replica, bank primary, bank backup\], risk cache)
- gives(risk cache, signal)

### waits(\[catalog replica, bank primary, bank backup\], risk check, \[signal\])

Clause 28, line 69:

?plan = \[catalog replica, bank primary, bank backup\], ?cost = 7, ?part = risk check, ?needs = \[signal\]

- plan(\[catalog replica, bank primary, bank backup\], 7)
- part(risk check, up, \[signal\])

### works(\[bank primary, bank backup\], risk check)

Clause 31, line 86:

?plan = \[bank primary, bank backup\], ?part = risk check

- waits(\[bank primary, bank backup\], risk check, "\[\]")

### waits(\[bank primary, bank backup\], risk check, "\[\]")

Clause 30, line 80:

?plan = \[bank primary, bank backup\], ?part = risk check, ?need = signal, ?rest = "\[\]", ?other = risk cache

- waits(\[bank primary, bank backup\], risk check, \[signal\])
- works(\[bank primary, bank backup\], risk cache)
- gives(risk cache, signal)

### waits(\[bank primary, bank backup\], risk check, \[signal\])

Clause 28, line 69:

?plan = \[bank primary, bank backup\], ?cost = 5, ?part = risk check, ?needs = \[signal\]

- plan(\[bank primary, bank backup\], 5)
- part(risk check, up, \[signal\])

### works(\[catalog primary, bank primary, bank backup\], risk check)

Clause 31, line 86:

?plan = \[catalog primary, bank primary, bank backup\], ?part = risk check

- waits(\[catalog primary, bank primary, bank backup\], risk check, "\[\]")

### waits(\[catalog primary, bank primary, bank backup\], risk check, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, bank primary, bank backup\], ?part = risk check, ?need = signal, ?rest = "\[\]", ?other = risk cache

- waits(\[catalog primary, bank primary, bank backup\], risk check, \[signal\])
- works(\[catalog primary, bank primary, bank backup\], risk cache)
- gives(risk cache, signal)

### waits(\[catalog primary, bank primary, bank backup\], risk check, \[signal\])

Clause 28, line 69:

?plan = \[catalog primary, bank primary, bank backup\], ?cost = 8, ?part = risk check, ?needs = \[signal\]

- plan(\[catalog primary, bank primary, bank backup\], 8)
- part(risk check, up, \[signal\])

### works(\[bank backup\], risk check)

Clause 31, line 86:

?plan = \[bank backup\], ?part = risk check

- waits(\[bank backup\], risk check, "\[\]")

### waits(\[bank backup\], risk check, "\[\]")

Clause 30, line 80:

?plan = \[bank backup\], ?part = risk check, ?need = signal, ?rest = "\[\]", ?other = risk cache

- waits(\[bank backup\], risk check, \[signal\])
- works(\[bank backup\], risk cache)
- gives(risk cache, signal)

### waits(\[bank backup\], risk check, \[signal\])

Clause 28, line 69:

?plan = \[bank backup\], ?cost = 1, ?part = risk check, ?needs = \[signal\]

- plan(\[bank backup\], 1)
- part(risk check, up, \[signal\])

### works(\[catalog primary, bank backup\], risk check)

Clause 31, line 86:

?plan = \[catalog primary, bank backup\], ?part = risk check

- waits(\[catalog primary, bank backup\], risk check, "\[\]")

### waits(\[catalog primary, bank backup\], risk check, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, bank backup\], ?part = risk check, ?need = signal, ?rest = "\[\]", ?other = risk cache

- waits(\[catalog primary, bank backup\], risk check, \[signal\])
- works(\[catalog primary, bank backup\], risk cache)
- gives(risk cache, signal)

### waits(\[catalog primary, bank backup\], risk check, \[signal\])

Clause 28, line 69:

?plan = \[catalog primary, bank backup\], ?cost = 4, ?part = risk check, ?needs = \[signal\]

- plan(\[catalog primary, bank backup\], 4)
- part(risk check, up, \[signal\])

### works(\[catalog primary, catalog replica, bank backup\], risk check)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank backup\], ?part = risk check

- waits(\[catalog primary, catalog replica, bank backup\], risk check, "\[\]")

### waits(\[catalog primary, catalog replica, bank backup\], risk check, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, catalog replica, bank backup\], ?part = risk check, ?need = signal, ?rest = "\[\]", ?other = risk cache

- waits(\[catalog primary, catalog replica, bank backup\], risk check, \[signal\])
- works(\[catalog primary, catalog replica, bank backup\], risk cache)
- gives(risk cache, signal)

### waits(\[catalog primary, catalog replica, bank backup\], risk check, \[signal\])

Clause 28, line 69:

?plan = \[catalog primary, catalog replica, bank backup\], ?cost = 6, ?part = risk check, ?needs = \[signal\]

- plan(\[catalog primary, catalog replica, bank backup\], 6)
- part(risk check, up, \[signal\])

### works(\[catalog replica, bank backup\], payment service)

Clause 31, line 86:

?plan = \[catalog replica, bank backup\], ?part = payment service

- waits(\[catalog replica, bank backup\], payment service, "\[\]")

### waits(\[catalog replica, bank backup\], payment service, "\[\]")

Clause 30, line 80:

?plan = \[catalog replica, bank backup\], ?part = payment service, ?need = risk, ?rest = "\[\]", ?other = risk check

- waits(\[catalog replica, bank backup\], payment service, \[risk\])
- works(\[catalog replica, bank backup\], risk check)
- gives(risk check, risk)

### waits(\[catalog replica, bank backup\], payment service, \[risk\])

Clause 30, line 80:

?plan = \[catalog replica, bank backup\], ?part = payment service, ?need = bank, ?rest = \[risk\], ?other = bank backup

- waits(\[catalog replica, bank backup\], payment service, \[bank, risk\])
- works(\[catalog replica, bank backup\], bank backup)
- gives(bank backup, bank)

### waits(\[catalog replica, bank backup\], payment service, \[bank, risk\])

Clause 28, line 69:

?plan = \[catalog replica, bank backup\], ?cost = 3, ?part = payment service, ?needs = \[bank, risk\]

- plan(\[catalog replica, bank backup\], 3)
- part(payment service, up, \[bank, risk\])

### works(\[catalog replica, bank backup\], checkout service)

Clause 31, line 86:

?plan = \[catalog replica, bank backup\], ?part = checkout service

- waits(\[catalog replica, bank backup\], checkout service, "\[\]")

### waits(\[catalog replica, bank backup\], checkout service, "\[\]")

Clause 30, line 80:

?plan = \[catalog replica, bank backup\], ?part = checkout service, ?need = payment, ?rest = "\[\]", ?other = payment service

- waits(\[catalog replica, bank backup\], checkout service, \[payment\])
- works(\[catalog replica, bank backup\], payment service)
- gives(payment service, payment)

### waits(\[catalog replica, bank backup\], checkout service, \[payment\])

Clause 30, line 80:

?plan = \[catalog replica, bank backup\], ?part = checkout service, ?need = catalog, ?rest = \[payment\], ?other = catalog replica

- waits(\[catalog replica, bank backup\], checkout service, \[catalog, payment\])
- works(\[catalog replica, bank backup\], catalog replica)
- gives(catalog replica, catalog)

### waits(\[catalog replica, bank backup\], checkout service, \[catalog, payment\])

Clause 28, line 69:

?plan = \[catalog replica, bank backup\], ?cost = 3, ?part = checkout service, ?needs = \[catalog, payment\]

- plan(\[catalog replica, bank backup\], 3)
- part(checkout service, up, \[catalog, payment\])

### works("\[\]", risk check)

Clause 31, line 86:

?plan = "\[\]", ?part = risk check

- waits("\[\]", risk check, "\[\]")

### waits("\[\]", risk check, "\[\]")

Clause 30, line 80:

?plan = "\[\]", ?part = risk check, ?need = signal, ?rest = "\[\]", ?other = risk cache

- waits("\[\]", risk check, \[signal\])
- works("\[\]", risk cache)
- gives(risk cache, signal)

### waits("\[\]", risk check, \[signal\])

Clause 28, line 69:

?plan = "\[\]", ?cost = 0, ?part = risk check, ?needs = \[signal\]

- plan("\[\]", 0)
- part(risk check, up, \[signal\])

### works(\[catalog primary\], risk check)

Clause 31, line 86:

?plan = \[catalog primary\], ?part = risk check

- waits(\[catalog primary\], risk check, "\[\]")

### waits(\[catalog primary\], risk check, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary\], ?part = risk check, ?need = signal, ?rest = "\[\]", ?other = risk cache

- waits(\[catalog primary\], risk check, \[signal\])
- works(\[catalog primary\], risk cache)
- gives(risk cache, signal)

### waits(\[catalog primary\], risk check, \[signal\])

Clause 28, line 69:

?plan = \[catalog primary\], ?cost = 3, ?part = risk check, ?needs = \[signal\]

- plan(\[catalog primary\], 3)
- part(risk check, up, \[signal\])

### works(\[catalog primary, catalog replica\], risk check)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica\], ?part = risk check

- waits(\[catalog primary, catalog replica\], risk check, "\[\]")

### waits(\[catalog primary, catalog replica\], risk check, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, catalog replica\], ?part = risk check, ?need = signal, ?rest = "\[\]", ?other = risk cache

- waits(\[catalog primary, catalog replica\], risk check, \[signal\])
- works(\[catalog primary, catalog replica\], risk cache)
- gives(risk cache, signal)

### waits(\[catalog primary, catalog replica\], risk check, \[signal\])

Clause 28, line 69:

?plan = \[catalog primary, catalog replica\], ?cost = 5, ?part = risk check, ?needs = \[signal\]

- plan(\[catalog primary, catalog replica\], 5)
- part(risk check, up, \[signal\])

### works(\[catalog primary, catalog replica, bank primary\], risk check)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank primary\], ?part = risk check

- waits(\[catalog primary, catalog replica, bank primary\], risk check, "\[\]")

### waits(\[catalog primary, catalog replica, bank primary\], risk check, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, catalog replica, bank primary\], ?part = risk check, ?need = signal, ?rest = "\[\]", ?other = risk cache

- waits(\[catalog primary, catalog replica, bank primary\], risk check, \[signal\])
- works(\[catalog primary, catalog replica, bank primary\], risk cache)
- gives(risk cache, signal)

### waits(\[catalog primary, catalog replica, bank primary\], risk check, \[signal\])

Clause 28, line 69:

?plan = \[catalog primary, catalog replica, bank primary\], ?cost = 9, ?part = risk check, ?needs = \[signal\]

- plan(\[catalog primary, catalog replica, bank primary\], 9)
- part(risk check, up, \[signal\])

### works(\[catalog primary, catalog replica, bank primary, bank backup\], risk check)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?part = risk check

- waits(\[catalog primary, catalog replica, bank primary, bank backup\], risk check, "\[\]")

### waits(\[catalog primary, catalog replica, bank primary, bank backup\], risk check, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?part = risk check, ?need = signal, ?rest = "\[\]", ?other = risk cache

- waits(\[catalog primary, catalog replica, bank primary, bank backup\], risk check, \[signal\])
- works(\[catalog primary, catalog replica, bank primary, bank backup\], risk cache)
- gives(risk cache, signal)

### waits(\[catalog primary, catalog replica, bank primary, bank backup\], risk check, \[signal\])

Clause 28, line 69:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?cost = 10, ?part = risk check, ?needs = \[signal\]

- plan(\[catalog primary, catalog replica, bank primary, bank backup\], 10)
- part(risk check, up, \[signal\])

### works(\[catalog replica, bank primary\], payment service)

Clause 31, line 86:

?plan = \[catalog replica, bank primary\], ?part = payment service

- waits(\[catalog replica, bank primary\], payment service, "\[\]")

### waits(\[catalog replica, bank primary\], payment service, "\[\]")

Clause 30, line 80:

?plan = \[catalog replica, bank primary\], ?part = payment service, ?need = risk, ?rest = "\[\]", ?other = risk check

- waits(\[catalog replica, bank primary\], payment service, \[risk\])
- works(\[catalog replica, bank primary\], risk check)
- gives(risk check, risk)

### waits(\[catalog replica, bank primary\], payment service, \[risk\])

Clause 30, line 80:

?plan = \[catalog replica, bank primary\], ?part = payment service, ?need = bank, ?rest = \[risk\], ?other = bank primary

- waits(\[catalog replica, bank primary\], payment service, \[bank, risk\])
- works(\[catalog replica, bank primary\], bank primary)
- gives(bank primary, bank)

### waits(\[catalog replica, bank primary\], payment service, \[bank, risk\])

Clause 28, line 69:

?plan = \[catalog replica, bank primary\], ?cost = 6, ?part = payment service, ?needs = \[bank, risk\]

- plan(\[catalog replica, bank primary\], 6)
- part(payment service, up, \[bank, risk\])

### works(\[bank primary\], payment service)

Clause 31, line 86:

?plan = \[bank primary\], ?part = payment service

- waits(\[bank primary\], payment service, "\[\]")

### waits(\[bank primary\], payment service, "\[\]")

Clause 30, line 80:

?plan = \[bank primary\], ?part = payment service, ?need = risk, ?rest = "\[\]", ?other = risk check

- waits(\[bank primary\], payment service, \[risk\])
- works(\[bank primary\], risk check)
- gives(risk check, risk)

### waits(\[bank primary\], payment service, \[risk\])

Clause 30, line 80:

?plan = \[bank primary\], ?part = payment service, ?need = bank, ?rest = \[risk\], ?other = bank primary

- waits(\[bank primary\], payment service, \[bank, risk\])
- works(\[bank primary\], bank primary)
- gives(bank primary, bank)

### waits(\[bank primary\], payment service, \[bank, risk\])

Clause 28, line 69:

?plan = \[bank primary\], ?cost = 4, ?part = payment service, ?needs = \[bank, risk\]

- plan(\[bank primary\], 4)
- part(payment service, up, \[bank, risk\])

### works(\[catalog primary, bank primary\], payment service)

Clause 31, line 86:

?plan = \[catalog primary, bank primary\], ?part = payment service

- waits(\[catalog primary, bank primary\], payment service, "\[\]")

### waits(\[catalog primary, bank primary\], payment service, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, bank primary\], ?part = payment service, ?need = risk, ?rest = "\[\]", ?other = risk check

- waits(\[catalog primary, bank primary\], payment service, \[risk\])
- works(\[catalog primary, bank primary\], risk check)
- gives(risk check, risk)

### waits(\[catalog primary, bank primary\], payment service, \[risk\])

Clause 30, line 80:

?plan = \[catalog primary, bank primary\], ?part = payment service, ?need = bank, ?rest = \[risk\], ?other = bank primary

- waits(\[catalog primary, bank primary\], payment service, \[bank, risk\])
- works(\[catalog primary, bank primary\], bank primary)
- gives(bank primary, bank)

### waits(\[catalog primary, bank primary\], payment service, \[bank, risk\])

Clause 28, line 69:

?plan = \[catalog primary, bank primary\], ?cost = 7, ?part = payment service, ?needs = \[bank, risk\]

- plan(\[catalog primary, bank primary\], 7)
- part(payment service, up, \[bank, risk\])

### works(\[catalog replica, bank primary, bank backup\], payment service)

Clause 31, line 86:

?plan = \[catalog replica, bank primary, bank backup\], ?part = payment service

- waits(\[catalog replica, bank primary, bank backup\], payment service, "\[\]")

### waits(\[catalog replica, bank primary, bank backup\], payment service, "\[\]")

Clause 30, line 80:

?plan = \[catalog replica, bank primary, bank backup\], ?part = payment service, ?need = risk, ?rest = "\[\]", ?other = risk check

- waits(\[catalog replica, bank primary, bank backup\], payment service, \[risk\])
- works(\[catalog replica, bank primary, bank backup\], risk check)
- gives(risk check, risk)

### waits(\[catalog replica, bank primary, bank backup\], payment service, \[risk\])

Clause 30, line 80:

?plan = \[catalog replica, bank primary, bank backup\], ?part = payment service, ?need = bank, ?rest = \[risk\], ?other = bank primary

- waits(\[catalog replica, bank primary, bank backup\], payment service, \[bank, risk\])
- works(\[catalog replica, bank primary, bank backup\], bank primary)
- gives(bank primary, bank)

### waits(\[catalog replica, bank primary, bank backup\], payment service, \[bank, risk\])

Clause 28, line 69:

?plan = \[catalog replica, bank primary, bank backup\], ?cost = 7, ?part = payment service, ?needs = \[bank, risk\]

- plan(\[catalog replica, bank primary, bank backup\], 7)
- part(payment service, up, \[bank, risk\])

### works(\[bank primary, bank backup\], payment service)

Clause 31, line 86:

?plan = \[bank primary, bank backup\], ?part = payment service

- waits(\[bank primary, bank backup\], payment service, "\[\]")

### waits(\[bank primary, bank backup\], payment service, "\[\]")

Clause 30, line 80:

?plan = \[bank primary, bank backup\], ?part = payment service, ?need = risk, ?rest = "\[\]", ?other = risk check

- waits(\[bank primary, bank backup\], payment service, \[risk\])
- works(\[bank primary, bank backup\], risk check)
- gives(risk check, risk)

### waits(\[bank primary, bank backup\], payment service, \[risk\])

Clause 30, line 80:

?plan = \[bank primary, bank backup\], ?part = payment service, ?need = bank, ?rest = \[risk\], ?other = bank primary

- waits(\[bank primary, bank backup\], payment service, \[bank, risk\])
- works(\[bank primary, bank backup\], bank primary)
- gives(bank primary, bank)

### waits(\[bank primary, bank backup\], payment service, \[bank, risk\])

Clause 28, line 69:

?plan = \[bank primary, bank backup\], ?cost = 5, ?part = payment service, ?needs = \[bank, risk\]

- plan(\[bank primary, bank backup\], 5)
- part(payment service, up, \[bank, risk\])

### works(\[catalog primary, bank primary, bank backup\], payment service)

Clause 31, line 86:

?plan = \[catalog primary, bank primary, bank backup\], ?part = payment service

- waits(\[catalog primary, bank primary, bank backup\], payment service, "\[\]")

### waits(\[catalog primary, bank primary, bank backup\], payment service, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, bank primary, bank backup\], ?part = payment service, ?need = risk, ?rest = "\[\]", ?other = risk check

- waits(\[catalog primary, bank primary, bank backup\], payment service, \[risk\])
- works(\[catalog primary, bank primary, bank backup\], risk check)
- gives(risk check, risk)

### waits(\[catalog primary, bank primary, bank backup\], payment service, \[risk\])

Clause 30, line 80:

?plan = \[catalog primary, bank primary, bank backup\], ?part = payment service, ?need = bank, ?rest = \[risk\], ?other = bank primary

- waits(\[catalog primary, bank primary, bank backup\], payment service, \[bank, risk\])
- works(\[catalog primary, bank primary, bank backup\], bank primary)
- gives(bank primary, bank)

### waits(\[catalog primary, bank primary, bank backup\], payment service, \[bank, risk\])

Clause 28, line 69:

?plan = \[catalog primary, bank primary, bank backup\], ?cost = 8, ?part = payment service, ?needs = \[bank, risk\]

- plan(\[catalog primary, bank primary, bank backup\], 8)
- part(payment service, up, \[bank, risk\])

### works(\[bank backup\], payment service)

Clause 31, line 86:

?plan = \[bank backup\], ?part = payment service

- waits(\[bank backup\], payment service, "\[\]")

### waits(\[bank backup\], payment service, "\[\]")

Clause 30, line 80:

?plan = \[bank backup\], ?part = payment service, ?need = risk, ?rest = "\[\]", ?other = risk check

- waits(\[bank backup\], payment service, \[risk\])
- works(\[bank backup\], risk check)
- gives(risk check, risk)

### waits(\[bank backup\], payment service, \[risk\])

Clause 30, line 80:

?plan = \[bank backup\], ?part = payment service, ?need = bank, ?rest = \[risk\], ?other = bank backup

- waits(\[bank backup\], payment service, \[bank, risk\])
- works(\[bank backup\], bank backup)
- gives(bank backup, bank)

### waits(\[bank backup\], payment service, \[bank, risk\])

Clause 28, line 69:

?plan = \[bank backup\], ?cost = 1, ?part = payment service, ?needs = \[bank, risk\]

- plan(\[bank backup\], 1)
- part(payment service, up, \[bank, risk\])

### works(\[catalog primary, bank backup\], payment service)

Clause 31, line 86:

?plan = \[catalog primary, bank backup\], ?part = payment service

- waits(\[catalog primary, bank backup\], payment service, "\[\]")

### waits(\[catalog primary, bank backup\], payment service, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, bank backup\], ?part = payment service, ?need = risk, ?rest = "\[\]", ?other = risk check

- waits(\[catalog primary, bank backup\], payment service, \[risk\])
- works(\[catalog primary, bank backup\], risk check)
- gives(risk check, risk)

### waits(\[catalog primary, bank backup\], payment service, \[risk\])

Clause 30, line 80:

?plan = \[catalog primary, bank backup\], ?part = payment service, ?need = bank, ?rest = \[risk\], ?other = bank backup

- waits(\[catalog primary, bank backup\], payment service, \[bank, risk\])
- works(\[catalog primary, bank backup\], bank backup)
- gives(bank backup, bank)

### waits(\[catalog primary, bank backup\], payment service, \[bank, risk\])

Clause 28, line 69:

?plan = \[catalog primary, bank backup\], ?cost = 4, ?part = payment service, ?needs = \[bank, risk\]

- plan(\[catalog primary, bank backup\], 4)
- part(payment service, up, \[bank, risk\])

### works(\[catalog primary, catalog replica, bank backup\], payment service)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank backup\], ?part = payment service

- waits(\[catalog primary, catalog replica, bank backup\], payment service, "\[\]")

### waits(\[catalog primary, catalog replica, bank backup\], payment service, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, catalog replica, bank backup\], ?part = payment service, ?need = risk, ?rest = "\[\]", ?other = risk check

- waits(\[catalog primary, catalog replica, bank backup\], payment service, \[risk\])
- works(\[catalog primary, catalog replica, bank backup\], risk check)
- gives(risk check, risk)

### waits(\[catalog primary, catalog replica, bank backup\], payment service, \[risk\])

Clause 30, line 80:

?plan = \[catalog primary, catalog replica, bank backup\], ?part = payment service, ?need = bank, ?rest = \[risk\], ?other = bank backup

- waits(\[catalog primary, catalog replica, bank backup\], payment service, \[bank, risk\])
- works(\[catalog primary, catalog replica, bank backup\], bank backup)
- gives(bank backup, bank)

### waits(\[catalog primary, catalog replica, bank backup\], payment service, \[bank, risk\])

Clause 28, line 69:

?plan = \[catalog primary, catalog replica, bank backup\], ?cost = 6, ?part = payment service, ?needs = \[bank, risk\]

- plan(\[catalog primary, catalog replica, bank backup\], 6)
- part(payment service, up, \[bank, risk\])

### works(\[catalog replica, bank backup\], website)

Clause 31, line 86:

?plan = \[catalog replica, bank backup\], ?part = website

- waits(\[catalog replica, bank backup\], website, "\[\]")

### waits(\[catalog replica, bank backup\], website, "\[\]")

Clause 30, line 80:

?plan = \[catalog replica, bank backup\], ?part = website, ?need = checkout, ?rest = "\[\]", ?other = checkout service

- waits(\[catalog replica, bank backup\], website, \[checkout\])
- works(\[catalog replica, bank backup\], checkout service)
- gives(checkout service, checkout)

### waits(\[catalog replica, bank backup\], website, \[checkout\])

Clause 28, line 69:

?plan = \[catalog replica, bank backup\], ?cost = 3, ?part = website, ?needs = \[checkout\]

- plan(\[catalog replica, bank backup\], 3)
- part(website, up, \[checkout\])

### works(\[catalog replica, bank backup\], app)

Clause 31, line 86:

?plan = \[catalog replica, bank backup\], ?part = app

- waits(\[catalog replica, bank backup\], app, "\[\]")

### waits(\[catalog replica, bank backup\], app, "\[\]")

Clause 30, line 80:

?plan = \[catalog replica, bank backup\], ?part = app, ?need = checkout, ?rest = "\[\]", ?other = checkout service

- waits(\[catalog replica, bank backup\], app, \[checkout\])
- works(\[catalog replica, bank backup\], checkout service)
- gives(checkout service, checkout)

### waits(\[catalog replica, bank backup\], app, \[checkout\])

Clause 28, line 69:

?plan = \[catalog replica, bank backup\], ?cost = 3, ?part = app, ?needs = \[checkout\]

- plan(\[catalog replica, bank backup\], 3)
- part(app, up, \[checkout\])

### works(\[catalog replica, bank primary\], checkout service)

Clause 31, line 86:

?plan = \[catalog replica, bank primary\], ?part = checkout service

- waits(\[catalog replica, bank primary\], checkout service, "\[\]")

### waits(\[catalog replica, bank primary\], checkout service, "\[\]")

Clause 30, line 80:

?plan = \[catalog replica, bank primary\], ?part = checkout service, ?need = payment, ?rest = "\[\]", ?other = payment service

- waits(\[catalog replica, bank primary\], checkout service, \[payment\])
- works(\[catalog replica, bank primary\], payment service)
- gives(payment service, payment)

### waits(\[catalog replica, bank primary\], checkout service, \[payment\])

Clause 30, line 80:

?plan = \[catalog replica, bank primary\], ?part = checkout service, ?need = catalog, ?rest = \[payment\], ?other = catalog replica

- waits(\[catalog replica, bank primary\], checkout service, \[catalog, payment\])
- works(\[catalog replica, bank primary\], catalog replica)
- gives(catalog replica, catalog)

### waits(\[catalog replica, bank primary\], checkout service, \[catalog, payment\])

Clause 28, line 69:

?plan = \[catalog replica, bank primary\], ?cost = 6, ?part = checkout service, ?needs = \[catalog, payment\]

- plan(\[catalog replica, bank primary\], 6)
- part(checkout service, up, \[catalog, payment\])

### works(\[catalog primary, bank primary\], checkout service)

Clause 31, line 86:

?plan = \[catalog primary, bank primary\], ?part = checkout service

- waits(\[catalog primary, bank primary\], checkout service, "\[\]")

### waits(\[catalog primary, bank primary\], checkout service, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, bank primary\], ?part = checkout service, ?need = payment, ?rest = "\[\]", ?other = payment service

- waits(\[catalog primary, bank primary\], checkout service, \[payment\])
- works(\[catalog primary, bank primary\], payment service)
- gives(payment service, payment)

### waits(\[catalog primary, bank primary\], checkout service, \[payment\])

Clause 30, line 80:

?plan = \[catalog primary, bank primary\], ?part = checkout service, ?need = catalog, ?rest = \[payment\], ?other = catalog primary

- waits(\[catalog primary, bank primary\], checkout service, \[catalog, payment\])
- works(\[catalog primary, bank primary\], catalog primary)
- gives(catalog primary, catalog)

### waits(\[catalog primary, bank primary\], checkout service, \[catalog, payment\])

Clause 28, line 69:

?plan = \[catalog primary, bank primary\], ?cost = 7, ?part = checkout service, ?needs = \[catalog, payment\]

- plan(\[catalog primary, bank primary\], 7)
- part(checkout service, up, \[catalog, payment\])

### works(\[catalog replica, bank primary, bank backup\], checkout service)

Clause 31, line 86:

?plan = \[catalog replica, bank primary, bank backup\], ?part = checkout service

- waits(\[catalog replica, bank primary, bank backup\], checkout service, "\[\]")

### waits(\[catalog replica, bank primary, bank backup\], checkout service, "\[\]")

Clause 30, line 80:

?plan = \[catalog replica, bank primary, bank backup\], ?part = checkout service, ?need = payment, ?rest = "\[\]", ?other = payment service

- waits(\[catalog replica, bank primary, bank backup\], checkout service, \[payment\])
- works(\[catalog replica, bank primary, bank backup\], payment service)
- gives(payment service, payment)

### waits(\[catalog replica, bank primary, bank backup\], checkout service, \[payment\])

Clause 30, line 80:

?plan = \[catalog replica, bank primary, bank backup\], ?part = checkout service, ?need = catalog, ?rest = \[payment\], ?other = catalog replica

- waits(\[catalog replica, bank primary, bank backup\], checkout service, \[catalog, payment\])
- works(\[catalog replica, bank primary, bank backup\], catalog replica)
- gives(catalog replica, catalog)

### waits(\[catalog replica, bank primary, bank backup\], checkout service, \[catalog, payment\])

Clause 28, line 69:

?plan = \[catalog replica, bank primary, bank backup\], ?cost = 7, ?part = checkout service, ?needs = \[catalog, payment\]

- plan(\[catalog replica, bank primary, bank backup\], 7)
- part(checkout service, up, \[catalog, payment\])

### works(\[catalog primary, bank primary, bank backup\], checkout service)

Clause 31, line 86:

?plan = \[catalog primary, bank primary, bank backup\], ?part = checkout service

- waits(\[catalog primary, bank primary, bank backup\], checkout service, "\[\]")

### waits(\[catalog primary, bank primary, bank backup\], checkout service, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, bank primary, bank backup\], ?part = checkout service, ?need = payment, ?rest = "\[\]", ?other = payment service

- waits(\[catalog primary, bank primary, bank backup\], checkout service, \[payment\])
- works(\[catalog primary, bank primary, bank backup\], payment service)
- gives(payment service, payment)

### waits(\[catalog primary, bank primary, bank backup\], checkout service, \[payment\])

Clause 30, line 80:

?plan = \[catalog primary, bank primary, bank backup\], ?part = checkout service, ?need = catalog, ?rest = \[payment\], ?other = catalog primary

- waits(\[catalog primary, bank primary, bank backup\], checkout service, \[catalog, payment\])
- works(\[catalog primary, bank primary, bank backup\], catalog primary)
- gives(catalog primary, catalog)

### waits(\[catalog primary, bank primary, bank backup\], checkout service, \[catalog, payment\])

Clause 28, line 69:

?plan = \[catalog primary, bank primary, bank backup\], ?cost = 8, ?part = checkout service, ?needs = \[catalog, payment\]

- plan(\[catalog primary, bank primary, bank backup\], 8)
- part(checkout service, up, \[catalog, payment\])

### works(\[catalog primary, bank backup\], checkout service)

Clause 31, line 86:

?plan = \[catalog primary, bank backup\], ?part = checkout service

- waits(\[catalog primary, bank backup\], checkout service, "\[\]")

### waits(\[catalog primary, bank backup\], checkout service, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, bank backup\], ?part = checkout service, ?need = payment, ?rest = "\[\]", ?other = payment service

- waits(\[catalog primary, bank backup\], checkout service, \[payment\])
- works(\[catalog primary, bank backup\], payment service)
- gives(payment service, payment)

### waits(\[catalog primary, bank backup\], checkout service, \[payment\])

Clause 30, line 80:

?plan = \[catalog primary, bank backup\], ?part = checkout service, ?need = catalog, ?rest = \[payment\], ?other = catalog primary

- waits(\[catalog primary, bank backup\], checkout service, \[catalog, payment\])
- works(\[catalog primary, bank backup\], catalog primary)
- gives(catalog primary, catalog)

### waits(\[catalog primary, bank backup\], checkout service, \[catalog, payment\])

Clause 28, line 69:

?plan = \[catalog primary, bank backup\], ?cost = 4, ?part = checkout service, ?needs = \[catalog, payment\]

- plan(\[catalog primary, bank backup\], 4)
- part(checkout service, up, \[catalog, payment\])

### works(\[catalog primary, catalog replica, bank backup\], checkout service)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank backup\], ?part = checkout service

- waits(\[catalog primary, catalog replica, bank backup\], checkout service, "\[\]")

### waits(\[catalog primary, catalog replica, bank backup\], checkout service, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, catalog replica, bank backup\], ?part = checkout service, ?need = payment, ?rest = "\[\]", ?other = payment service

- waits(\[catalog primary, catalog replica, bank backup\], checkout service, \[payment\])
- works(\[catalog primary, catalog replica, bank backup\], payment service)
- gives(payment service, payment)

### waits(\[catalog primary, catalog replica, bank backup\], checkout service, \[payment\])

Clause 30, line 80:

?plan = \[catalog primary, catalog replica, bank backup\], ?part = checkout service, ?need = catalog, ?rest = \[payment\], ?other = catalog primary

- waits(\[catalog primary, catalog replica, bank backup\], checkout service, \[catalog, payment\])
- works(\[catalog primary, catalog replica, bank backup\], catalog primary)
- gives(catalog primary, catalog)

### waits(\[catalog primary, catalog replica, bank backup\], checkout service, \[catalog, payment\])

Clause 28, line 69:

?plan = \[catalog primary, catalog replica, bank backup\], ?cost = 6, ?part = checkout service, ?needs = \[catalog, payment\]

- plan(\[catalog primary, catalog replica, bank backup\], 6)
- part(checkout service, up, \[catalog, payment\])

### works(\[catalog primary, catalog replica, bank primary\], payment service)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank primary\], ?part = payment service

- waits(\[catalog primary, catalog replica, bank primary\], payment service, "\[\]")

### waits(\[catalog primary, catalog replica, bank primary\], payment service, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, catalog replica, bank primary\], ?part = payment service, ?need = risk, ?rest = "\[\]", ?other = risk check

- waits(\[catalog primary, catalog replica, bank primary\], payment service, \[risk\])
- works(\[catalog primary, catalog replica, bank primary\], risk check)
- gives(risk check, risk)

### waits(\[catalog primary, catalog replica, bank primary\], payment service, \[risk\])

Clause 30, line 80:

?plan = \[catalog primary, catalog replica, bank primary\], ?part = payment service, ?need = bank, ?rest = \[risk\], ?other = bank primary

- waits(\[catalog primary, catalog replica, bank primary\], payment service, \[bank, risk\])
- works(\[catalog primary, catalog replica, bank primary\], bank primary)
- gives(bank primary, bank)

### waits(\[catalog primary, catalog replica, bank primary\], payment service, \[bank, risk\])

Clause 28, line 69:

?plan = \[catalog primary, catalog replica, bank primary\], ?cost = 9, ?part = payment service, ?needs = \[bank, risk\]

- plan(\[catalog primary, catalog replica, bank primary\], 9)
- part(payment service, up, \[bank, risk\])

### works(\[catalog primary, catalog replica, bank primary, bank backup\], payment service)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?part = payment service

- waits(\[catalog primary, catalog replica, bank primary, bank backup\], payment service, "\[\]")

### waits(\[catalog primary, catalog replica, bank primary, bank backup\], payment service, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?part = payment service, ?need = risk, ?rest = "\[\]", ?other = risk check

- waits(\[catalog primary, catalog replica, bank primary, bank backup\], payment service, \[risk\])
- works(\[catalog primary, catalog replica, bank primary, bank backup\], risk check)
- gives(risk check, risk)

### waits(\[catalog primary, catalog replica, bank primary, bank backup\], payment service, \[risk\])

Clause 30, line 80:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?part = payment service, ?need = bank, ?rest = \[risk\], ?other = bank primary

- waits(\[catalog primary, catalog replica, bank primary, bank backup\], payment service, \[bank, risk\])
- works(\[catalog primary, catalog replica, bank primary, bank backup\], bank primary)
- gives(bank primary, bank)

### waits(\[catalog primary, catalog replica, bank primary, bank backup\], payment service, \[bank, risk\])

Clause 28, line 69:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?cost = 10, ?part = payment service, ?needs = \[bank, risk\]

- plan(\[catalog primary, catalog replica, bank primary, bank backup\], 10)
- part(payment service, up, \[bank, risk\])

### works(\[catalog replica, bank primary\], website)

Clause 31, line 86:

?plan = \[catalog replica, bank primary\], ?part = website

- waits(\[catalog replica, bank primary\], website, "\[\]")

### waits(\[catalog replica, bank primary\], website, "\[\]")

Clause 30, line 80:

?plan = \[catalog replica, bank primary\], ?part = website, ?need = checkout, ?rest = "\[\]", ?other = checkout service

- waits(\[catalog replica, bank primary\], website, \[checkout\])
- works(\[catalog replica, bank primary\], checkout service)
- gives(checkout service, checkout)

### waits(\[catalog replica, bank primary\], website, \[checkout\])

Clause 28, line 69:

?plan = \[catalog replica, bank primary\], ?cost = 6, ?part = website, ?needs = \[checkout\]

- plan(\[catalog replica, bank primary\], 6)
- part(website, up, \[checkout\])

### works(\[catalog replica, bank primary\], app)

Clause 31, line 86:

?plan = \[catalog replica, bank primary\], ?part = app

- waits(\[catalog replica, bank primary\], app, "\[\]")

### waits(\[catalog replica, bank primary\], app, "\[\]")

Clause 30, line 80:

?plan = \[catalog replica, bank primary\], ?part = app, ?need = checkout, ?rest = "\[\]", ?other = checkout service

- waits(\[catalog replica, bank primary\], app, \[checkout\])
- works(\[catalog replica, bank primary\], checkout service)
- gives(checkout service, checkout)

### waits(\[catalog replica, bank primary\], app, \[checkout\])

Clause 28, line 69:

?plan = \[catalog replica, bank primary\], ?cost = 6, ?part = app, ?needs = \[checkout\]

- plan(\[catalog replica, bank primary\], 6)
- part(app, up, \[checkout\])

### works(\[catalog primary, bank primary\], website)

Clause 31, line 86:

?plan = \[catalog primary, bank primary\], ?part = website

- waits(\[catalog primary, bank primary\], website, "\[\]")

### waits(\[catalog primary, bank primary\], website, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, bank primary\], ?part = website, ?need = checkout, ?rest = "\[\]", ?other = checkout service

- waits(\[catalog primary, bank primary\], website, \[checkout\])
- works(\[catalog primary, bank primary\], checkout service)
- gives(checkout service, checkout)

### waits(\[catalog primary, bank primary\], website, \[checkout\])

Clause 28, line 69:

?plan = \[catalog primary, bank primary\], ?cost = 7, ?part = website, ?needs = \[checkout\]

- plan(\[catalog primary, bank primary\], 7)
- part(website, up, \[checkout\])

### works(\[catalog primary, bank primary\], app)

Clause 31, line 86:

?plan = \[catalog primary, bank primary\], ?part = app

- waits(\[catalog primary, bank primary\], app, "\[\]")

### waits(\[catalog primary, bank primary\], app, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, bank primary\], ?part = app, ?need = checkout, ?rest = "\[\]", ?other = checkout service

- waits(\[catalog primary, bank primary\], app, \[checkout\])
- works(\[catalog primary, bank primary\], checkout service)
- gives(checkout service, checkout)

### waits(\[catalog primary, bank primary\], app, \[checkout\])

Clause 28, line 69:

?plan = \[catalog primary, bank primary\], ?cost = 7, ?part = app, ?needs = \[checkout\]

- plan(\[catalog primary, bank primary\], 7)
- part(app, up, \[checkout\])

### works(\[catalog replica, bank primary, bank backup\], website)

Clause 31, line 86:

?plan = \[catalog replica, bank primary, bank backup\], ?part = website

- waits(\[catalog replica, bank primary, bank backup\], website, "\[\]")

### waits(\[catalog replica, bank primary, bank backup\], website, "\[\]")

Clause 30, line 80:

?plan = \[catalog replica, bank primary, bank backup\], ?part = website, ?need = checkout, ?rest = "\[\]", ?other = checkout service

- waits(\[catalog replica, bank primary, bank backup\], website, \[checkout\])
- works(\[catalog replica, bank primary, bank backup\], checkout service)
- gives(checkout service, checkout)

### waits(\[catalog replica, bank primary, bank backup\], website, \[checkout\])

Clause 28, line 69:

?plan = \[catalog replica, bank primary, bank backup\], ?cost = 7, ?part = website, ?needs = \[checkout\]

- plan(\[catalog replica, bank primary, bank backup\], 7)
- part(website, up, \[checkout\])

### works(\[catalog replica, bank primary, bank backup\], app)

Clause 31, line 86:

?plan = \[catalog replica, bank primary, bank backup\], ?part = app

- waits(\[catalog replica, bank primary, bank backup\], app, "\[\]")

### waits(\[catalog replica, bank primary, bank backup\], app, "\[\]")

Clause 30, line 80:

?plan = \[catalog replica, bank primary, bank backup\], ?part = app, ?need = checkout, ?rest = "\[\]", ?other = checkout service

- waits(\[catalog replica, bank primary, bank backup\], app, \[checkout\])
- works(\[catalog replica, bank primary, bank backup\], checkout service)
- gives(checkout service, checkout)

### waits(\[catalog replica, bank primary, bank backup\], app, \[checkout\])

Clause 28, line 69:

?plan = \[catalog replica, bank primary, bank backup\], ?cost = 7, ?part = app, ?needs = \[checkout\]

- plan(\[catalog replica, bank primary, bank backup\], 7)
- part(app, up, \[checkout\])

### works(\[catalog primary, bank primary, bank backup\], website)

Clause 31, line 86:

?plan = \[catalog primary, bank primary, bank backup\], ?part = website

- waits(\[catalog primary, bank primary, bank backup\], website, "\[\]")

### waits(\[catalog primary, bank primary, bank backup\], website, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, bank primary, bank backup\], ?part = website, ?need = checkout, ?rest = "\[\]", ?other = checkout service

- waits(\[catalog primary, bank primary, bank backup\], website, \[checkout\])
- works(\[catalog primary, bank primary, bank backup\], checkout service)
- gives(checkout service, checkout)

### waits(\[catalog primary, bank primary, bank backup\], website, \[checkout\])

Clause 28, line 69:

?plan = \[catalog primary, bank primary, bank backup\], ?cost = 8, ?part = website, ?needs = \[checkout\]

- plan(\[catalog primary, bank primary, bank backup\], 8)
- part(website, up, \[checkout\])

### works(\[catalog primary, bank primary, bank backup\], app)

Clause 31, line 86:

?plan = \[catalog primary, bank primary, bank backup\], ?part = app

- waits(\[catalog primary, bank primary, bank backup\], app, "\[\]")

### waits(\[catalog primary, bank primary, bank backup\], app, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, bank primary, bank backup\], ?part = app, ?need = checkout, ?rest = "\[\]", ?other = checkout service

- waits(\[catalog primary, bank primary, bank backup\], app, \[checkout\])
- works(\[catalog primary, bank primary, bank backup\], checkout service)
- gives(checkout service, checkout)

### waits(\[catalog primary, bank primary, bank backup\], app, \[checkout\])

Clause 28, line 69:

?plan = \[catalog primary, bank primary, bank backup\], ?cost = 8, ?part = app, ?needs = \[checkout\]

- plan(\[catalog primary, bank primary, bank backup\], 8)
- part(app, up, \[checkout\])

### works(\[catalog primary, bank backup\], website)

Clause 31, line 86:

?plan = \[catalog primary, bank backup\], ?part = website

- waits(\[catalog primary, bank backup\], website, "\[\]")

### waits(\[catalog primary, bank backup\], website, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, bank backup\], ?part = website, ?need = checkout, ?rest = "\[\]", ?other = checkout service

- waits(\[catalog primary, bank backup\], website, \[checkout\])
- works(\[catalog primary, bank backup\], checkout service)
- gives(checkout service, checkout)

### waits(\[catalog primary, bank backup\], website, \[checkout\])

Clause 28, line 69:

?plan = \[catalog primary, bank backup\], ?cost = 4, ?part = website, ?needs = \[checkout\]

- plan(\[catalog primary, bank backup\], 4)
- part(website, up, \[checkout\])

### works(\[catalog primary, bank backup\], app)

Clause 31, line 86:

?plan = \[catalog primary, bank backup\], ?part = app

- waits(\[catalog primary, bank backup\], app, "\[\]")

### waits(\[catalog primary, bank backup\], app, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, bank backup\], ?part = app, ?need = checkout, ?rest = "\[\]", ?other = checkout service

- waits(\[catalog primary, bank backup\], app, \[checkout\])
- works(\[catalog primary, bank backup\], checkout service)
- gives(checkout service, checkout)

### waits(\[catalog primary, bank backup\], app, \[checkout\])

Clause 28, line 69:

?plan = \[catalog primary, bank backup\], ?cost = 4, ?part = app, ?needs = \[checkout\]

- plan(\[catalog primary, bank backup\], 4)
- part(app, up, \[checkout\])

### works(\[catalog primary, catalog replica, bank backup\], website)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank backup\], ?part = website

- waits(\[catalog primary, catalog replica, bank backup\], website, "\[\]")

### waits(\[catalog primary, catalog replica, bank backup\], website, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, catalog replica, bank backup\], ?part = website, ?need = checkout, ?rest = "\[\]", ?other = checkout service

- waits(\[catalog primary, catalog replica, bank backup\], website, \[checkout\])
- works(\[catalog primary, catalog replica, bank backup\], checkout service)
- gives(checkout service, checkout)

### waits(\[catalog primary, catalog replica, bank backup\], website, \[checkout\])

Clause 28, line 69:

?plan = \[catalog primary, catalog replica, bank backup\], ?cost = 6, ?part = website, ?needs = \[checkout\]

- plan(\[catalog primary, catalog replica, bank backup\], 6)
- part(website, up, \[checkout\])

### works(\[catalog primary, catalog replica, bank backup\], app)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank backup\], ?part = app

- waits(\[catalog primary, catalog replica, bank backup\], app, "\[\]")

### waits(\[catalog primary, catalog replica, bank backup\], app, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, catalog replica, bank backup\], ?part = app, ?need = checkout, ?rest = "\[\]", ?other = checkout service

- waits(\[catalog primary, catalog replica, bank backup\], app, \[checkout\])
- works(\[catalog primary, catalog replica, bank backup\], checkout service)
- gives(checkout service, checkout)

### waits(\[catalog primary, catalog replica, bank backup\], app, \[checkout\])

Clause 28, line 69:

?plan = \[catalog primary, catalog replica, bank backup\], ?cost = 6, ?part = app, ?needs = \[checkout\]

- plan(\[catalog primary, catalog replica, bank backup\], 6)
- part(app, up, \[checkout\])

### works(\[catalog primary, catalog replica, bank primary\], checkout service)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank primary\], ?part = checkout service

- waits(\[catalog primary, catalog replica, bank primary\], checkout service, "\[\]")

### waits(\[catalog primary, catalog replica, bank primary\], checkout service, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, catalog replica, bank primary\], ?part = checkout service, ?need = payment, ?rest = "\[\]", ?other = payment service

- waits(\[catalog primary, catalog replica, bank primary\], checkout service, \[payment\])
- works(\[catalog primary, catalog replica, bank primary\], payment service)
- gives(payment service, payment)

### waits(\[catalog primary, catalog replica, bank primary\], checkout service, \[payment\])

Clause 30, line 80:

?plan = \[catalog primary, catalog replica, bank primary\], ?part = checkout service, ?need = catalog, ?rest = \[payment\], ?other = catalog primary

- waits(\[catalog primary, catalog replica, bank primary\], checkout service, \[catalog, payment\])
- works(\[catalog primary, catalog replica, bank primary\], catalog primary)
- gives(catalog primary, catalog)

### waits(\[catalog primary, catalog replica, bank primary\], checkout service, \[catalog, payment\])

Clause 28, line 69:

?plan = \[catalog primary, catalog replica, bank primary\], ?cost = 9, ?part = checkout service, ?needs = \[catalog, payment\]

- plan(\[catalog primary, catalog replica, bank primary\], 9)
- part(checkout service, up, \[catalog, payment\])

### works(\[catalog primary, catalog replica, bank primary, bank backup\], checkout service)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?part = checkout service

- waits(\[catalog primary, catalog replica, bank primary, bank backup\], checkout service, "\[\]")

### waits(\[catalog primary, catalog replica, bank primary, bank backup\], checkout service, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?part = checkout service, ?need = payment, ?rest = "\[\]", ?other = payment service

- waits(\[catalog primary, catalog replica, bank primary, bank backup\], checkout service, \[payment\])
- works(\[catalog primary, catalog replica, bank primary, bank backup\], payment service)
- gives(payment service, payment)

### waits(\[catalog primary, catalog replica, bank primary, bank backup\], checkout service, \[payment\])

Clause 30, line 80:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?part = checkout service, ?need = catalog, ?rest = \[payment\], ?other = catalog primary

- waits(\[catalog primary, catalog replica, bank primary, bank backup\], checkout service, \[catalog, payment\])
- works(\[catalog primary, catalog replica, bank primary, bank backup\], catalog primary)
- gives(catalog primary, catalog)

### waits(\[catalog primary, catalog replica, bank primary, bank backup\], checkout service, \[catalog, payment\])

Clause 28, line 69:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?cost = 10, ?part = checkout service, ?needs = \[catalog, payment\]

- plan(\[catalog primary, catalog replica, bank primary, bank backup\], 10)
- part(checkout service, up, \[catalog, payment\])

### works(\[catalog primary, catalog replica, bank primary\], website)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank primary\], ?part = website

- waits(\[catalog primary, catalog replica, bank primary\], website, "\[\]")

### waits(\[catalog primary, catalog replica, bank primary\], website, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, catalog replica, bank primary\], ?part = website, ?need = checkout, ?rest = "\[\]", ?other = checkout service

- waits(\[catalog primary, catalog replica, bank primary\], website, \[checkout\])
- works(\[catalog primary, catalog replica, bank primary\], checkout service)
- gives(checkout service, checkout)

### waits(\[catalog primary, catalog replica, bank primary\], website, \[checkout\])

Clause 28, line 69:

?plan = \[catalog primary, catalog replica, bank primary\], ?cost = 9, ?part = website, ?needs = \[checkout\]

- plan(\[catalog primary, catalog replica, bank primary\], 9)
- part(website, up, \[checkout\])

### works(\[catalog primary, catalog replica, bank primary\], app)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank primary\], ?part = app

- waits(\[catalog primary, catalog replica, bank primary\], app, "\[\]")

### waits(\[catalog primary, catalog replica, bank primary\], app, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, catalog replica, bank primary\], ?part = app, ?need = checkout, ?rest = "\[\]", ?other = checkout service

- waits(\[catalog primary, catalog replica, bank primary\], app, \[checkout\])
- works(\[catalog primary, catalog replica, bank primary\], checkout service)
- gives(checkout service, checkout)

### waits(\[catalog primary, catalog replica, bank primary\], app, \[checkout\])

Clause 28, line 69:

?plan = \[catalog primary, catalog replica, bank primary\], ?cost = 9, ?part = app, ?needs = \[checkout\]

- plan(\[catalog primary, catalog replica, bank primary\], 9)
- part(app, up, \[checkout\])

### works(\[catalog primary, catalog replica, bank primary, bank backup\], website)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?part = website

- waits(\[catalog primary, catalog replica, bank primary, bank backup\], website, "\[\]")

### waits(\[catalog primary, catalog replica, bank primary, bank backup\], website, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?part = website, ?need = checkout, ?rest = "\[\]", ?other = checkout service

- waits(\[catalog primary, catalog replica, bank primary, bank backup\], website, \[checkout\])
- works(\[catalog primary, catalog replica, bank primary, bank backup\], checkout service)
- gives(checkout service, checkout)

### waits(\[catalog primary, catalog replica, bank primary, bank backup\], website, \[checkout\])

Clause 28, line 69:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?cost = 10, ?part = website, ?needs = \[checkout\]

- plan(\[catalog primary, catalog replica, bank primary, bank backup\], 10)
- part(website, up, \[checkout\])

### works(\[catalog primary, catalog replica, bank primary, bank backup\], app)

Clause 31, line 86:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?part = app

- waits(\[catalog primary, catalog replica, bank primary, bank backup\], app, "\[\]")

### waits(\[catalog primary, catalog replica, bank primary, bank backup\], app, "\[\]")

Clause 30, line 80:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?part = app, ?need = checkout, ?rest = "\[\]", ?other = checkout service

- waits(\[catalog primary, catalog replica, bank primary, bank backup\], app, \[checkout\])
- works(\[catalog primary, catalog replica, bank primary, bank backup\], checkout service)
- gives(checkout service, checkout)

### waits(\[catalog primary, catalog replica, bank primary, bank backup\], app, \[checkout\])

Clause 28, line 69:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?cost = 10, ?part = app, ?needs = \[checkout\]

- plan(\[catalog primary, catalog replica, bank primary, bank backup\], 10)
- part(app, up, \[checkout\])

### waits(\[catalog replica\], payment service, \[bank, risk\])

Clause 28, line 69:

?plan = \[catalog replica\], ?cost = 2, ?part = payment service, ?needs = \[bank, risk\]

- plan(\[catalog replica\], 2)
- part(payment service, up, \[bank, risk\])

### waits(\[catalog replica\], checkout service, \[catalog, payment\])

Clause 28, line 69:

?plan = \[catalog replica\], ?cost = 2, ?part = checkout service, ?needs = \[catalog, payment\]

- plan(\[catalog replica\], 2)
- part(checkout service, up, \[catalog, payment\])

### waits(\[catalog replica\], website, \[checkout\])

Clause 28, line 69:

?plan = \[catalog replica\], ?cost = 2, ?part = website, ?needs = \[checkout\]

- plan(\[catalog replica\], 2)
- part(website, up, \[checkout\])

### waits(\[catalog replica\], app, \[checkout\])

Clause 28, line 69:

?plan = \[catalog replica\], ?cost = 2, ?part = app, ?needs = \[checkout\]

- plan(\[catalog replica\], 2)
- part(app, up, \[checkout\])

### waits(\[bank primary\], checkout service, \[catalog, payment\])

Clause 28, line 69:

?plan = \[bank primary\], ?cost = 4, ?part = checkout service, ?needs = \[catalog, payment\]

- plan(\[bank primary\], 4)
- part(checkout service, up, \[catalog, payment\])

### waits(\[bank primary\], website, \[checkout\])

Clause 28, line 69:

?plan = \[bank primary\], ?cost = 4, ?part = website, ?needs = \[checkout\]

- plan(\[bank primary\], 4)
- part(website, up, \[checkout\])

### waits(\[bank primary\], app, \[checkout\])

Clause 28, line 69:

?plan = \[bank primary\], ?cost = 4, ?part = app, ?needs = \[checkout\]

- plan(\[bank primary\], 4)
- part(app, up, \[checkout\])

### waits(\[bank primary, bank backup\], checkout service, \[catalog, payment\])

Clause 28, line 69:

?plan = \[bank primary, bank backup\], ?cost = 5, ?part = checkout service, ?needs = \[catalog, payment\]

- plan(\[bank primary, bank backup\], 5)
- part(checkout service, up, \[catalog, payment\])

### waits(\[bank primary, bank backup\], website, \[checkout\])

Clause 28, line 69:

?plan = \[bank primary, bank backup\], ?cost = 5, ?part = website, ?needs = \[checkout\]

- plan(\[bank primary, bank backup\], 5)
- part(website, up, \[checkout\])

### waits(\[bank primary, bank backup\], app, \[checkout\])

Clause 28, line 69:

?plan = \[bank primary, bank backup\], ?cost = 5, ?part = app, ?needs = \[checkout\]

- plan(\[bank primary, bank backup\], 5)
- part(app, up, \[checkout\])

### waits(\[bank backup\], checkout service, \[catalog, payment\])

Clause 28, line 69:

?plan = \[bank backup\], ?cost = 1, ?part = checkout service, ?needs = \[catalog, payment\]

- plan(\[bank backup\], 1)
- part(checkout service, up, \[catalog, payment\])

### waits(\[bank backup\], website, \[checkout\])

Clause 28, line 69:

?plan = \[bank backup\], ?cost = 1, ?part = website, ?needs = \[checkout\]

- plan(\[bank backup\], 1)
- part(website, up, \[checkout\])

### waits(\[bank backup\], app, \[checkout\])

Clause 28, line 69:

?plan = \[bank backup\], ?cost = 1, ?part = app, ?needs = \[checkout\]

- plan(\[bank backup\], 1)
- part(app, up, \[checkout\])

### waits("\[\]", payment service, \[bank, risk\])

Clause 28, line 69:

?plan = "\[\]", ?cost = 0, ?part = payment service, ?needs = \[bank, risk\]

- plan("\[\]", 0)
- part(payment service, up, \[bank, risk\])

### waits("\[\]", checkout service, \[catalog, payment\])

Clause 28, line 69:

?plan = "\[\]", ?cost = 0, ?part = checkout service, ?needs = \[catalog, payment\]

- plan("\[\]", 0)
- part(checkout service, up, \[catalog, payment\])

### waits("\[\]", website, \[checkout\])

Clause 28, line 69:

?plan = "\[\]", ?cost = 0, ?part = website, ?needs = \[checkout\]

- plan("\[\]", 0)
- part(website, up, \[checkout\])

### waits("\[\]", app, \[checkout\])

Clause 28, line 69:

?plan = "\[\]", ?cost = 0, ?part = app, ?needs = \[checkout\]

- plan("\[\]", 0)
- part(app, up, \[checkout\])

### waits(\[catalog primary\], payment service, \[bank, risk\])

Clause 28, line 69:

?plan = \[catalog primary\], ?cost = 3, ?part = payment service, ?needs = \[bank, risk\]

- plan(\[catalog primary\], 3)
- part(payment service, up, \[bank, risk\])

### waits(\[catalog primary\], checkout service, \[catalog, payment\])

Clause 28, line 69:

?plan = \[catalog primary\], ?cost = 3, ?part = checkout service, ?needs = \[catalog, payment\]

- plan(\[catalog primary\], 3)
- part(checkout service, up, \[catalog, payment\])

### waits(\[catalog primary\], website, \[checkout\])

Clause 28, line 69:

?plan = \[catalog primary\], ?cost = 3, ?part = website, ?needs = \[checkout\]

- plan(\[catalog primary\], 3)
- part(website, up, \[checkout\])

### waits(\[catalog primary\], app, \[checkout\])

Clause 28, line 69:

?plan = \[catalog primary\], ?cost = 3, ?part = app, ?needs = \[checkout\]

- plan(\[catalog primary\], 3)
- part(app, up, \[checkout\])

### waits(\[catalog primary, catalog replica\], payment service, \[bank, risk\])

Clause 28, line 69:

?plan = \[catalog primary, catalog replica\], ?cost = 5, ?part = payment service, ?needs = \[bank, risk\]

- plan(\[catalog primary, catalog replica\], 5)
- part(payment service, up, \[bank, risk\])

### waits(\[catalog primary, catalog replica\], checkout service, \[catalog, payment\])

Clause 28, line 69:

?plan = \[catalog primary, catalog replica\], ?cost = 5, ?part = checkout service, ?needs = \[catalog, payment\]

- plan(\[catalog primary, catalog replica\], 5)
- part(checkout service, up, \[catalog, payment\])

### waits(\[catalog primary, catalog replica\], website, \[checkout\])

Clause 28, line 69:

?plan = \[catalog primary, catalog replica\], ?cost = 5, ?part = website, ?needs = \[checkout\]

- plan(\[catalog primary, catalog replica\], 5)
- part(website, up, \[checkout\])

### waits(\[catalog primary, catalog replica\], app, \[checkout\])

Clause 28, line 69:

?plan = \[catalog primary, catalog replica\], ?cost = 5, ?part = app, ?needs = \[checkout\]

- plan(\[catalog primary, catalog replica\], 5)
- part(app, up, \[checkout\])

### waits(\[catalog replica\], checkout service, \[payment\])

Clause 30, line 80:

?plan = \[catalog replica\], ?part = checkout service, ?need = catalog, ?rest = \[payment\], ?other = catalog replica

- waits(\[catalog replica\], checkout service, \[catalog, payment\])
- works(\[catalog replica\], catalog replica)
- gives(catalog replica, catalog)

### waits(\[catalog primary\], checkout service, \[payment\])

Clause 30, line 80:

?plan = \[catalog primary\], ?part = checkout service, ?need = catalog, ?rest = \[payment\], ?other = catalog primary

- waits(\[catalog primary\], checkout service, \[catalog, payment\])
- works(\[catalog primary\], catalog primary)
- gives(catalog primary, catalog)

### waits(\[catalog primary, catalog replica\], checkout service, \[payment\])

Clause 30, line 80:

?plan = \[catalog primary, catalog replica\], ?part = checkout service, ?need = catalog, ?rest = \[payment\], ?other = catalog primary

- waits(\[catalog primary, catalog replica\], checkout service, \[catalog, payment\])
- works(\[catalog primary, catalog replica\], catalog primary)
- gives(catalog primary, catalog)

### question 2(\[catalog replica, bank backup\], 3)

Clause 37, line 109:

?plan = \[catalog replica, bank backup\], ?cost = 3

- best(\[catalog replica, bank backup\], 3)

### best(\[catalog replica, bank backup\], 3)

Clause 33, line 96:

?plan = \[catalog replica, bank backup\], ?cost = 3, ?any = ?A, ?other = ?B, `List0` = \[3, 4, 6, 6, 7, 7, 8, 9, 10\], `Total0` = 3

- restores(\[catalog replica, bank backup\], 3)
- every ?A for restores(?B, ?A), ?any must be a number or a date: \[3, 4, 6, 6, 7, 7, 8, 9, 10\]
- 3 = min(\[3, 4, 6, 6, 7, 7, 8, 9, 10\])
- ?cost must be a number
- 3 = 3

### restores(\[catalog replica, bank backup\], 3)

Clause 32, line 90:

?plan = \[catalog replica, bank backup\], ?cost = 3

- plan(\[catalog replica, bank backup\], 3)
- works(\[catalog replica, bank backup\], website)
- works(\[catalog replica, bank backup\], app)

### 3 = min(\[3, 4, 6, 6, 7, 7, 8, 9, 10\])

Clause 233:

`A` = 3, `As` = \[4, 6, 6, 7, 7, 8, 9, 10\], `V` = 3

- md:furthest(min, \[4, 6, 6, 7, 7, 8, 9, 10\], 3, 3)

### restores(\[catalog replica, bank primary\], 6)

Clause 32, line 90:

?plan = \[catalog replica, bank primary\], ?cost = 6

- plan(\[catalog replica, bank primary\], 6)
- works(\[catalog replica, bank primary\], website)
- works(\[catalog replica, bank primary\], app)

### restores(\[catalog primary, bank primary\], 7)

Clause 32, line 90:

?plan = \[catalog primary, bank primary\], ?cost = 7

- plan(\[catalog primary, bank primary\], 7)
- works(\[catalog primary, bank primary\], website)
- works(\[catalog primary, bank primary\], app)

### restores(\[catalog replica, bank primary, bank backup\], 7)

Clause 32, line 90:

?plan = \[catalog replica, bank primary, bank backup\], ?cost = 7

- plan(\[catalog replica, bank primary, bank backup\], 7)
- works(\[catalog replica, bank primary, bank backup\], website)
- works(\[catalog replica, bank primary, bank backup\], app)

### restores(\[catalog primary, bank primary, bank backup\], 8)

Clause 32, line 90:

?plan = \[catalog primary, bank primary, bank backup\], ?cost = 8

- plan(\[catalog primary, bank primary, bank backup\], 8)
- works(\[catalog primary, bank primary, bank backup\], website)
- works(\[catalog primary, bank primary, bank backup\], app)

### restores(\[catalog primary, bank backup\], 4)

Clause 32, line 90:

?plan = \[catalog primary, bank backup\], ?cost = 4

- plan(\[catalog primary, bank backup\], 4)
- works(\[catalog primary, bank backup\], website)
- works(\[catalog primary, bank backup\], app)

### restores(\[catalog primary, catalog replica, bank backup\], 6)

Clause 32, line 90:

?plan = \[catalog primary, catalog replica, bank backup\], ?cost = 6

- plan(\[catalog primary, catalog replica, bank backup\], 6)
- works(\[catalog primary, catalog replica, bank backup\], website)
- works(\[catalog primary, catalog replica, bank backup\], app)

### restores(\[catalog primary, catalog replica, bank primary\], 9)

Clause 32, line 90:

?plan = \[catalog primary, catalog replica, bank primary\], ?cost = 9

- plan(\[catalog primary, catalog replica, bank primary\], 9)
- works(\[catalog primary, catalog replica, bank primary\], website)
- works(\[catalog primary, catalog replica, bank primary\], app)

### restores(\[catalog primary, catalog replica, bank primary, bank backup\], 10)

Clause 32, line 90:

?plan = \[catalog primary, catalog replica, bank primary, bank backup\], ?cost = 10

- plan(\[catalog primary, catalog replica, bank primary, bank backup\], 10)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], website)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], app)

### check 1 holds(\[catalog replica, bank backup\], 3)

Clause 39, line 115:

?plan = \[catalog replica, bank backup\], ?cost = 3, `Length0` = 2, ?other = ?C, ?price = ?D, `List0` = \[\["\[\]", 0\], \[\[bank backup\], 1\], \[\[bank primary\], 4\], \[\[bank primary, bank backup\], 5\], \[\[catalog primary\], 3\], \[\[catalog primary, bank backup\], 4\], \[\[catalog primary, bank primary\], 7\], \[\[catalog primary, bank primary, bank backup\], 8\], \[\[catalog primary, catalog replica\], 5\], \[\[catalog primary, catalog replica, bank backup\], 6\], \[\[catalog primary, catalog replica, bank primary\], 9\], \[\[catalog primary, catalog replica, bank primary, bank backup\], 10\], \[\[catalog replica\], 2\], \[\[catalog replica, bank backup\], 3\], \[\[catalog replica, bank primary\], 6\], \[\[catalog replica, bank primary, bank backup\], 7\]\], `Total0` = 16

- best(\[catalog replica, bank backup\], 3)
- plan(\[catalog replica, bank backup\], 3)
- works(\[catalog replica, bank backup\], checkout service)
- 2 = length(\[catalog replica, bank backup\])
- 2 = 2
- every \[?C, ?D\] for plan(?C, ?D): \[\["\[\]", 0\], \[\[bank backup\], 1\], \[\[bank primary\], 4\], \[\[bank primary, bank backup\], 5\], \[\[catalog primary\], 3\], \[\[catalog primary, bank backup\], 4\], \[\[catalog primary, bank primary\], 7\], \[\[catalog primary, bank primary, bank backup\], 8\], \[\[catalog primary, catalog replica\], 5\], \[\[catalog primary, catalog replica, bank backup\], 6\], \[\[catalog primary, catalog replica, bank primary\], 9\], \[\[catalog primary, catalog replica, bank primary, bank backup\], 10\], \[\[catalog replica\], 2\], \[\[catalog replica, bank backup\], 3\], \[\[catalog replica, bank primary\], 6\], \[\[catalog replica, bank primary, bank backup\], 7\]\]
- 16 = count(\[\["\[\]", 0\], \[\[bank backup\], 1\], \[\[bank primary\], 4\], \[\[bank primary, bank backup\], 5\], \[\[catalog primary\], 3\], \[\[catalog primary, bank backup\], 4\], \[\[catalog primary, bank primary\], 7\], \[\[catalog primary, bank primary, bank backup\], 8\], \[\[catalog primary, catalog replica\], 5\], \[\[catalog primary, catalog replica, bank backup\], 6\], \[\[catalog primary, catalog replica, bank primary\], 9\], \[\[catalog primary, catalog replica, bank primary, bank backup\], 10\], \[\[catalog replica\], 2\], \[\[catalog replica, bank backup\], 3\], \[\[catalog replica, bank primary\], 6\], \[\[catalog replica, bank primary, bank backup\], 7\]\])
- 16 = 16

### check 2 holds(payment service)

Clause 43, line 124:

?part = payment service

- broken(payment service)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], payment service)

### check 2 holds(checkout service)

Clause 43, line 124:

?part = checkout service

- broken(checkout service)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], checkout service)

### check 2 holds(website)

Clause 43, line 124:

?part = website

- broken(website)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], website)

### check 2 holds(app)

Clause 43, line 124:

?part = app

- broken(app)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], app)

## Derived facts

### question 1(?E)

- question 1(payment service)
- question 1(checkout service)
- question 1(website)
- question 1(app)

### broken(?E)

- broken(payment service)
- broken(checkout service)
- broken(website)
- broken(app)

### works(?E, ?F)

- works(\[catalog replica, bank backup\], risk cache)
- works(\[catalog replica, bank backup\], catalog replica)
- works(\[catalog replica, bank backup\], bank backup)
- works(\[catalog replica\], risk cache)
- works(\[catalog replica, bank primary\], risk cache)
- works(\[bank primary\], risk cache)
- works(\[catalog primary, bank primary\], risk cache)
- works(\[catalog replica, bank primary, bank backup\], risk cache)
- works(\[bank primary, bank backup\], risk cache)
- works(\[catalog primary, bank primary, bank backup\], risk cache)
- works(\[bank backup\], risk cache)
- works(\[catalog primary, bank backup\], risk cache)
- works(\[catalog primary, catalog replica, bank backup\], risk cache)
- works(\[catalog replica\], catalog replica)
- works(\[catalog replica, bank primary\], catalog replica)
- works(\[catalog replica, bank primary\], bank primary)
- works(\[bank primary\], bank primary)
- works(\[catalog primary, bank primary\], catalog primary)
- works(\[catalog primary, bank primary\], bank primary)
- works(\[catalog replica, bank primary, bank backup\], catalog replica)
- works(\[catalog replica, bank primary, bank backup\], bank primary)
- works(\[catalog replica, bank primary, bank backup\], bank backup)
- works(\[bank primary, bank backup\], bank primary)
- works(\[bank primary, bank backup\], bank backup)
- works(\[catalog primary, bank primary, bank backup\], catalog primary)
- works(\[catalog primary, bank primary, bank backup\], bank primary)
- works(\[catalog primary, bank primary, bank backup\], bank backup)
- works(\[bank backup\], bank backup)
- works(\[catalog primary, bank backup\], catalog primary)
- works(\[catalog primary, bank backup\], bank backup)
- works(\[catalog primary, catalog replica, bank backup\], catalog primary)
- works(\[catalog primary, catalog replica, bank backup\], catalog replica)
- works(\[catalog primary, catalog replica, bank backup\], bank backup)
- works(\[catalog replica, bank backup\], risk check)
- works("\[\]", risk cache)
- works(\[catalog primary\], risk cache)
- works(\[catalog primary, catalog replica\], risk cache)
- works(\[catalog primary, catalog replica, bank primary\], risk cache)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], risk cache)
- works(\[catalog primary\], catalog primary)
- works(\[catalog primary, catalog replica\], catalog primary)
- works(\[catalog primary, catalog replica\], catalog replica)
- works(\[catalog primary, catalog replica, bank primary\], catalog primary)
- works(\[catalog primary, catalog replica, bank primary\], catalog replica)
- works(\[catalog primary, catalog replica, bank primary\], bank primary)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], catalog primary)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], catalog replica)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], bank primary)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], bank backup)
- works(\[catalog replica\], risk check)
- works(\[catalog replica, bank primary\], risk check)
- works(\[bank primary\], risk check)
- works(\[catalog primary, bank primary\], risk check)
- works(\[catalog replica, bank primary, bank backup\], risk check)
- works(\[bank primary, bank backup\], risk check)
- works(\[catalog primary, bank primary, bank backup\], risk check)
- works(\[bank backup\], risk check)
- works(\[catalog primary, bank backup\], risk check)
- works(\[catalog primary, catalog replica, bank backup\], risk check)
- works(\[catalog replica, bank backup\], payment service)
- works(\[catalog replica, bank backup\], checkout service)
- works("\[\]", risk check)
- works(\[catalog primary\], risk check)
- works(\[catalog primary, catalog replica\], risk check)
- works(\[catalog primary, catalog replica, bank primary\], risk check)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], risk check)
- works(\[catalog replica, bank primary\], payment service)
- works(\[bank primary\], payment service)
- works(\[catalog primary, bank primary\], payment service)
- works(\[catalog replica, bank primary, bank backup\], payment service)
- works(\[bank primary, bank backup\], payment service)
- works(\[catalog primary, bank primary, bank backup\], payment service)
- works(\[bank backup\], payment service)
- works(\[catalog primary, bank backup\], payment service)
- works(\[catalog primary, catalog replica, bank backup\], payment service)
- works(\[catalog replica, bank backup\], website)
- works(\[catalog replica, bank backup\], app)
- works(\[catalog replica, bank primary\], checkout service)
- works(\[catalog primary, bank primary\], checkout service)
- works(\[catalog replica, bank primary, bank backup\], checkout service)
- works(\[catalog primary, bank primary, bank backup\], checkout service)
- works(\[catalog primary, bank backup\], checkout service)
- works(\[catalog primary, catalog replica, bank backup\], checkout service)
- works(\[catalog primary, catalog replica, bank primary\], payment service)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], payment service)
- works(\[catalog replica, bank primary\], website)
- works(\[catalog replica, bank primary\], app)
- works(\[catalog primary, bank primary\], website)
- works(\[catalog primary, bank primary\], app)
- works(\[catalog replica, bank primary, bank backup\], website)
- works(\[catalog replica, bank primary, bank backup\], app)
- works(\[catalog primary, bank primary, bank backup\], website)
- works(\[catalog primary, bank primary, bank backup\], app)
- works(\[catalog primary, bank backup\], website)
- works(\[catalog primary, bank backup\], app)
- works(\[catalog primary, catalog replica, bank backup\], website)
- works(\[catalog primary, catalog replica, bank backup\], app)
- works(\[catalog primary, catalog replica, bank primary\], checkout service)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], checkout service)
- works(\[catalog primary, catalog replica, bank primary\], website)
- works(\[catalog primary, catalog replica, bank primary\], app)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], website)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], app)

### waits(?E, ?F, ?G)

- waits(\[catalog replica, bank backup\], risk cache, "\[\]")
- waits(\[catalog replica, bank backup\], risk check, \[signal\])
- waits(\[catalog replica, bank backup\], payment service, \[bank, risk\])
- waits(\[catalog replica, bank backup\], checkout service, \[catalog, payment\])
- waits(\[catalog replica, bank backup\], website, \[checkout\])
- waits(\[catalog replica, bank backup\], app, \[checkout\])
- waits(\[catalog replica, bank backup\], catalog replica, "\[\]")
- waits(\[catalog replica, bank backup\], bank backup, "\[\]")
- waits(\[catalog replica\], risk cache, "\[\]")
- waits(\[catalog replica\], risk check, \[signal\])
- waits(\[catalog replica\], payment service, \[bank, risk\])
- waits(\[catalog replica\], checkout service, \[catalog, payment\])
- waits(\[catalog replica\], website, \[checkout\])
- waits(\[catalog replica\], app, \[checkout\])
- waits(\[catalog replica, bank primary\], risk cache, "\[\]")
- waits(\[catalog replica, bank primary\], risk check, \[signal\])
- waits(\[catalog replica, bank primary\], payment service, \[bank, risk\])
- waits(\[catalog replica, bank primary\], checkout service, \[catalog, payment\])
- waits(\[catalog replica, bank primary\], website, \[checkout\])
- waits(\[catalog replica, bank primary\], app, \[checkout\])
- waits(\[bank primary\], risk cache, "\[\]")
- waits(\[bank primary\], risk check, \[signal\])
- waits(\[bank primary\], payment service, \[bank, risk\])
- waits(\[bank primary\], checkout service, \[catalog, payment\])
- waits(\[bank primary\], website, \[checkout\])
- waits(\[bank primary\], app, \[checkout\])
- waits(\[catalog primary, bank primary\], risk cache, "\[\]")
- waits(\[catalog primary, bank primary\], risk check, \[signal\])
- waits(\[catalog primary, bank primary\], payment service, \[bank, risk\])
- waits(\[catalog primary, bank primary\], checkout service, \[catalog, payment\])
- waits(\[catalog primary, bank primary\], website, \[checkout\])
- waits(\[catalog primary, bank primary\], app, \[checkout\])
- waits(\[catalog replica, bank primary, bank backup\], risk cache, "\[\]")
- waits(\[catalog replica, bank primary, bank backup\], risk check, \[signal\])
- waits(\[catalog replica, bank primary, bank backup\], payment service, \[bank, risk\])
- waits(\[catalog replica, bank primary, bank backup\], checkout service, \[catalog, payment\])
- waits(\[catalog replica, bank primary, bank backup\], website, \[checkout\])
- waits(\[catalog replica, bank primary, bank backup\], app, \[checkout\])
- waits(\[bank primary, bank backup\], risk cache, "\[\]")
- waits(\[bank primary, bank backup\], risk check, \[signal\])
- waits(\[bank primary, bank backup\], payment service, \[bank, risk\])
- waits(\[bank primary, bank backup\], checkout service, \[catalog, payment\])
- waits(\[bank primary, bank backup\], website, \[checkout\])
- waits(\[bank primary, bank backup\], app, \[checkout\])
- waits(\[catalog primary, bank primary, bank backup\], risk cache, "\[\]")
- waits(\[catalog primary, bank primary, bank backup\], risk check, \[signal\])
- waits(\[catalog primary, bank primary, bank backup\], payment service, \[bank, risk\])
- waits(\[catalog primary, bank primary, bank backup\], checkout service, \[catalog, payment\])
- waits(\[catalog primary, bank primary, bank backup\], website, \[checkout\])
- waits(\[catalog primary, bank primary, bank backup\], app, \[checkout\])
- waits(\[bank backup\], risk cache, "\[\]")
- waits(\[bank backup\], risk check, \[signal\])
- waits(\[bank backup\], payment service, \[bank, risk\])
- waits(\[bank backup\], checkout service, \[catalog, payment\])
- waits(\[bank backup\], website, \[checkout\])
- waits(\[bank backup\], app, \[checkout\])
- waits(\[catalog primary, bank backup\], risk cache, "\[\]")
- waits(\[catalog primary, bank backup\], risk check, \[signal\])
- waits(\[catalog primary, bank backup\], payment service, \[bank, risk\])
- waits(\[catalog primary, bank backup\], checkout service, \[catalog, payment\])
- waits(\[catalog primary, bank backup\], website, \[checkout\])
- waits(\[catalog primary, bank backup\], app, \[checkout\])
- waits(\[catalog primary, catalog replica, bank backup\], risk cache, "\[\]")
- waits(\[catalog primary, catalog replica, bank backup\], risk check, \[signal\])
- waits(\[catalog primary, catalog replica, bank backup\], payment service, \[bank, risk\])
- waits(\[catalog primary, catalog replica, bank backup\], checkout service, \[catalog, payment\])
- waits(\[catalog primary, catalog replica, bank backup\], website, \[checkout\])
- waits(\[catalog primary, catalog replica, bank backup\], app, \[checkout\])
- waits(\[catalog replica\], catalog replica, "\[\]")
- waits(\[catalog replica, bank primary\], catalog replica, "\[\]")
- waits(\[catalog replica, bank primary\], bank primary, "\[\]")
- waits(\[bank primary\], bank primary, "\[\]")
- waits(\[catalog primary, bank primary\], catalog primary, "\[\]")
- waits(\[catalog primary, bank primary\], bank primary, "\[\]")
- waits(\[catalog replica, bank primary, bank backup\], catalog replica, "\[\]")
- waits(\[catalog replica, bank primary, bank backup\], bank primary, "\[\]")
- waits(\[catalog replica, bank primary, bank backup\], bank backup, "\[\]")
- waits(\[bank primary, bank backup\], bank primary, "\[\]")
- waits(\[bank primary, bank backup\], bank backup, "\[\]")
- waits(\[catalog primary, bank primary, bank backup\], catalog primary, "\[\]")
- waits(\[catalog primary, bank primary, bank backup\], bank primary, "\[\]")
- waits(\[catalog primary, bank primary, bank backup\], bank backup, "\[\]")
- waits(\[bank backup\], bank backup, "\[\]")
- waits(\[catalog primary, bank backup\], catalog primary, "\[\]")
- waits(\[catalog primary, bank backup\], bank backup, "\[\]")
- waits(\[catalog primary, catalog replica, bank backup\], catalog primary, "\[\]")
- waits(\[catalog primary, catalog replica, bank backup\], catalog replica, "\[\]")
- waits(\[catalog primary, catalog replica, bank backup\], bank backup, "\[\]")
- waits(\[catalog replica, bank backup\], risk check, "\[\]")
- waits(\[catalog replica, bank backup\], payment service, \[risk\])
- waits(\[catalog replica, bank backup\], checkout service, \[payment\])
- waits("\[\]", risk cache, "\[\]")
- waits("\[\]", risk check, \[signal\])
- waits("\[\]", payment service, \[bank, risk\])
- waits("\[\]", checkout service, \[catalog, payment\])
- waits("\[\]", website, \[checkout\])
- waits("\[\]", app, \[checkout\])
- waits(\[catalog primary\], risk cache, "\[\]")
- waits(\[catalog primary\], risk check, \[signal\])
- waits(\[catalog primary\], payment service, \[bank, risk\])
- waits(\[catalog primary\], checkout service, \[catalog, payment\])
- waits(\[catalog primary\], website, \[checkout\])
- waits(\[catalog primary\], app, \[checkout\])
- waits(\[catalog primary, catalog replica\], risk cache, "\[\]")
- waits(\[catalog primary, catalog replica\], risk check, \[signal\])
- waits(\[catalog primary, catalog replica\], payment service, \[bank, risk\])
- waits(\[catalog primary, catalog replica\], checkout service, \[catalog, payment\])
- waits(\[catalog primary, catalog replica\], website, \[checkout\])
- waits(\[catalog primary, catalog replica\], app, \[checkout\])
- waits(\[catalog primary, catalog replica, bank primary\], risk cache, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary\], risk check, \[signal\])
- waits(\[catalog primary, catalog replica, bank primary\], payment service, \[bank, risk\])
- waits(\[catalog primary, catalog replica, bank primary\], checkout service, \[catalog, payment\])
- waits(\[catalog primary, catalog replica, bank primary\], website, \[checkout\])
- waits(\[catalog primary, catalog replica, bank primary\], app, \[checkout\])
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], risk cache, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], risk check, \[signal\])
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], payment service, \[bank, risk\])
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], checkout service, \[catalog, payment\])
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], website, \[checkout\])
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], app, \[checkout\])
- waits(\[catalog primary\], catalog primary, "\[\]")
- waits(\[catalog primary, catalog replica\], catalog primary, "\[\]")
- waits(\[catalog primary, catalog replica\], catalog replica, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary\], catalog primary, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary\], catalog replica, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary\], bank primary, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], catalog primary, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], catalog replica, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], bank primary, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], bank backup, "\[\]")
- waits(\[catalog replica\], risk check, "\[\]")
- waits(\[catalog replica\], checkout service, \[payment\])
- waits(\[catalog replica, bank primary\], risk check, "\[\]")
- waits(\[catalog replica, bank primary\], payment service, \[risk\])
- waits(\[catalog replica, bank primary\], checkout service, \[payment\])
- waits(\[bank primary\], risk check, "\[\]")
- waits(\[bank primary\], payment service, \[risk\])
- waits(\[catalog primary, bank primary\], risk check, "\[\]")
- waits(\[catalog primary, bank primary\], payment service, \[risk\])
- waits(\[catalog primary, bank primary\], checkout service, \[payment\])
- waits(\[catalog replica, bank primary, bank backup\], risk check, "\[\]")
- waits(\[catalog replica, bank primary, bank backup\], payment service, \[risk\])
- waits(\[catalog replica, bank primary, bank backup\], checkout service, \[payment\])
- waits(\[bank primary, bank backup\], risk check, "\[\]")
- waits(\[bank primary, bank backup\], payment service, \[risk\])
- waits(\[catalog primary, bank primary, bank backup\], risk check, "\[\]")
- waits(\[catalog primary, bank primary, bank backup\], payment service, \[risk\])
- waits(\[catalog primary, bank primary, bank backup\], checkout service, \[payment\])
- waits(\[bank backup\], risk check, "\[\]")
- waits(\[bank backup\], payment service, \[risk\])
- waits(\[catalog primary, bank backup\], risk check, "\[\]")
- waits(\[catalog primary, bank backup\], payment service, \[risk\])
- waits(\[catalog primary, bank backup\], checkout service, \[payment\])
- waits(\[catalog primary, catalog replica, bank backup\], risk check, "\[\]")
- waits(\[catalog primary, catalog replica, bank backup\], payment service, \[risk\])
- waits(\[catalog primary, catalog replica, bank backup\], checkout service, \[payment\])
- waits(\[catalog replica, bank backup\], payment service, "\[\]")
- waits(\[catalog replica, bank backup\], checkout service, "\[\]")
- waits("\[\]", risk check, "\[\]")
- waits(\[catalog primary\], risk check, "\[\]")
- waits(\[catalog primary\], checkout service, \[payment\])
- waits(\[catalog primary, catalog replica\], risk check, "\[\]")
- waits(\[catalog primary, catalog replica\], checkout service, \[payment\])
- waits(\[catalog primary, catalog replica, bank primary\], risk check, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary\], payment service, \[risk\])
- waits(\[catalog primary, catalog replica, bank primary\], checkout service, \[payment\])
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], risk check, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], payment service, \[risk\])
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], checkout service, \[payment\])
- waits(\[catalog replica, bank primary\], payment service, "\[\]")
- waits(\[bank primary\], payment service, "\[\]")
- waits(\[catalog primary, bank primary\], payment service, "\[\]")
- waits(\[catalog replica, bank primary, bank backup\], payment service, "\[\]")
- waits(\[bank primary, bank backup\], payment service, "\[\]")
- waits(\[catalog primary, bank primary, bank backup\], payment service, "\[\]")
- waits(\[bank backup\], payment service, "\[\]")
- waits(\[catalog primary, bank backup\], payment service, "\[\]")
- waits(\[catalog primary, catalog replica, bank backup\], payment service, "\[\]")
- waits(\[catalog replica, bank backup\], website, "\[\]")
- waits(\[catalog replica, bank backup\], app, "\[\]")
- waits(\[catalog replica, bank primary\], checkout service, "\[\]")
- waits(\[catalog primary, bank primary\], checkout service, "\[\]")
- waits(\[catalog replica, bank primary, bank backup\], checkout service, "\[\]")
- waits(\[catalog primary, bank primary, bank backup\], checkout service, "\[\]")
- waits(\[catalog primary, bank backup\], checkout service, "\[\]")
- waits(\[catalog primary, catalog replica, bank backup\], checkout service, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary\], payment service, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], payment service, "\[\]")
- waits(\[catalog replica, bank primary\], website, "\[\]")
- waits(\[catalog replica, bank primary\], app, "\[\]")
- waits(\[catalog primary, bank primary\], website, "\[\]")
- waits(\[catalog primary, bank primary\], app, "\[\]")
- waits(\[catalog replica, bank primary, bank backup\], website, "\[\]")
- waits(\[catalog replica, bank primary, bank backup\], app, "\[\]")
- waits(\[catalog primary, bank primary, bank backup\], website, "\[\]")
- waits(\[catalog primary, bank primary, bank backup\], app, "\[\]")
- waits(\[catalog primary, bank backup\], website, "\[\]")
- waits(\[catalog primary, bank backup\], app, "\[\]")
- waits(\[catalog primary, catalog replica, bank backup\], website, "\[\]")
- waits(\[catalog primary, catalog replica, bank backup\], app, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary\], checkout service, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], checkout service, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary\], website, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary\], app, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], website, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], app, "\[\]")

### plan(?E, ?F)

- plan(\[catalog replica, bank backup\], 3)
- plan(\[catalog replica\], 2)
- plan(\[catalog replica, bank primary\], 6)
- plan(\[bank primary\], 4)
- plan(\[catalog primary, bank primary\], 7)
- plan(\[catalog replica, bank primary, bank backup\], 7)
- plan(\[bank primary, bank backup\], 5)
- plan(\[catalog primary, bank primary, bank backup\], 8)
- plan(\[bank backup\], 1)
- plan(\[catalog primary, bank backup\], 4)
- plan(\[catalog primary, catalog replica, bank backup\], 6)
- plan("\[\]", 0)
- plan(\[catalog primary\], 3)
- plan(\[catalog primary, catalog replica\], 5)
- plan(\[catalog primary, catalog replica, bank primary\], 9)
- plan(\[catalog primary, catalog replica, bank primary, bank backup\], 10)

### choice(?E, ?F, ?G)

- choice(0, "\[\]", 0)
- choice(1, "\[\]", 0)
- choice(1, \[catalog primary\], 3)
- choice(2, \[catalog replica\], 2)
- choice(2, "\[\]", 0)
- choice(2, \[catalog primary\], 3)
- choice(3, \[catalog replica\], 2)
- choice(2, \[catalog primary, catalog replica\], 5)
- choice(3, \[catalog replica, bank primary\], 6)
- choice(3, \[bank primary\], 4)
- choice(3, \[catalog primary, bank primary\], 7)
- choice(4, \[catalog replica, bank backup\], 3)
- choice(3, "\[\]", 0)
- choice(3, \[catalog primary\], 3)
- choice(4, \[catalog replica\], 2)
- choice(3, \[catalog primary, catalog replica\], 5)
- choice(4, \[catalog replica, bank primary\], 6)
- choice(4, \[bank primary\], 4)
- choice(4, \[catalog primary, bank primary\], 7)
- choice(3, \[catalog primary, catalog replica, bank primary\], 9)
- choice(4, \[catalog replica, bank primary, bank backup\], 7)
- choice(4, \[bank primary, bank backup\], 5)
- choice(4, \[catalog primary, bank primary, bank backup\], 8)
- choice(4, \[bank backup\], 1)
- choice(4, \[catalog primary, bank backup\], 4)
- choice(4, \[catalog primary, catalog replica, bank backup\], 6)
- choice(4, "\[\]", 0)
- choice(4, \[catalog primary\], 3)
- choice(4, \[catalog primary, catalog replica\], 5)
- choice(4, \[catalog primary, catalog replica, bank primary\], 9)
- choice(4, \[catalog primary, catalog replica, bank primary, bank backup\], 10)

### question 2(?E, ?F)

- question 2(\[catalog replica, bank backup\], 3)

### best(?E, ?F)

- best(\[catalog replica, bank backup\], 3)

### restores(?E, ?F)

- restores(\[catalog replica, bank backup\], 3)
- restores(\[catalog replica, bank primary\], 6)
- restores(\[catalog primary, bank primary\], 7)
- restores(\[catalog replica, bank primary, bank backup\], 7)
- restores(\[catalog primary, bank primary, bank backup\], 8)
- restores(\[catalog primary, bank backup\], 4)
- restores(\[catalog primary, catalog replica, bank backup\], 6)
- restores(\[catalog primary, catalog replica, bank primary\], 9)
- restores(\[catalog primary, catalog replica, bank primary, bank backup\], 10)

### check 1 holds(?E, ?F)

- check 1 holds(\[catalog replica, bank backup\], 3)

### check 1 fails(?E, ?F)

No answers.

### check 2 holds(?E)

- check 2 holds(payment service)
- check 2 holds(checkout service)
- check 2 holds(website)
- check 2 holds(app)

### check 2 fails(?E)

No answers.

## Calls

### question 1(?A)

- question 1(payment service)
- question 1(checkout service)
- question 1(website)
- question 1(app)

### broken(?B)

- broken(payment service)
- broken(checkout service)
- broken(website)
- broken(app)

### works("\[\]", risk cache)

Yes.

### works("\[\]", risk check)

Yes.

### works("\[\]", payment service)

No.

### works("\[\]", checkout service)

No.

### works("\[\]", website)

No.

### works("\[\]", app)

No.

### waits(?C, ?D, "\[\]")

- waits(\[catalog replica, bank backup\], risk cache, "\[\]")
- waits(\[catalog replica, bank backup\], catalog replica, "\[\]")
- waits(\[catalog replica, bank backup\], bank backup, "\[\]")
- waits(\[catalog replica\], risk cache, "\[\]")
- waits(\[catalog replica, bank primary\], risk cache, "\[\]")
- waits(\[bank primary\], risk cache, "\[\]")
- waits(\[catalog primary, bank primary\], risk cache, "\[\]")
- waits(\[catalog replica, bank primary, bank backup\], risk cache, "\[\]")
- waits(\[bank primary, bank backup\], risk cache, "\[\]")
- waits(\[catalog primary, bank primary, bank backup\], risk cache, "\[\]")
- waits(\[bank backup\], risk cache, "\[\]")
- waits(\[catalog primary, bank backup\], risk cache, "\[\]")
- waits(\[catalog primary, catalog replica, bank backup\], risk cache, "\[\]")
- waits(\[catalog replica\], catalog replica, "\[\]")
- waits(\[catalog replica, bank primary\], catalog replica, "\[\]")
- waits(\[catalog replica, bank primary\], bank primary, "\[\]")
- waits(\[bank primary\], bank primary, "\[\]")
- waits(\[catalog primary, bank primary\], catalog primary, "\[\]")
- waits(\[catalog primary, bank primary\], bank primary, "\[\]")
- waits(\[catalog replica, bank primary, bank backup\], catalog replica, "\[\]")
- waits(\[catalog replica, bank primary, bank backup\], bank primary, "\[\]")
- waits(\[catalog replica, bank primary, bank backup\], bank backup, "\[\]")
- waits(\[bank primary, bank backup\], bank primary, "\[\]")
- waits(\[bank primary, bank backup\], bank backup, "\[\]")
- waits(\[catalog primary, bank primary, bank backup\], catalog primary, "\[\]")
- waits(\[catalog primary, bank primary, bank backup\], bank primary, "\[\]")
- waits(\[catalog primary, bank primary, bank backup\], bank backup, "\[\]")
- waits(\[bank backup\], bank backup, "\[\]")
- waits(\[catalog primary, bank backup\], catalog primary, "\[\]")
- waits(\[catalog primary, bank backup\], bank backup, "\[\]")
- waits(\[catalog primary, catalog replica, bank backup\], catalog primary, "\[\]")
- waits(\[catalog primary, catalog replica, bank backup\], catalog replica, "\[\]")
- waits(\[catalog primary, catalog replica, bank backup\], bank backup, "\[\]")
- waits(\[catalog replica, bank backup\], risk check, "\[\]")
- waits("\[\]", risk cache, "\[\]")
- waits(\[catalog primary\], risk cache, "\[\]")
- waits(\[catalog primary, catalog replica\], risk cache, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary\], risk cache, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], risk cache, "\[\]")
- waits(\[catalog primary\], catalog primary, "\[\]")
- waits(\[catalog primary, catalog replica\], catalog primary, "\[\]")
- waits(\[catalog primary, catalog replica\], catalog replica, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary\], catalog primary, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary\], catalog replica, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary\], bank primary, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], catalog primary, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], catalog replica, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], bank primary, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], bank backup, "\[\]")
- waits(\[catalog replica\], risk check, "\[\]")
- waits(\[catalog replica, bank primary\], risk check, "\[\]")
- waits(\[bank primary\], risk check, "\[\]")
- waits(\[catalog primary, bank primary\], risk check, "\[\]")
- waits(\[catalog replica, bank primary, bank backup\], risk check, "\[\]")
- waits(\[bank primary, bank backup\], risk check, "\[\]")
- waits(\[catalog primary, bank primary, bank backup\], risk check, "\[\]")
- waits(\[bank backup\], risk check, "\[\]")
- waits(\[catalog primary, bank backup\], risk check, "\[\]")
- waits(\[catalog primary, catalog replica, bank backup\], risk check, "\[\]")
- waits(\[catalog replica, bank backup\], payment service, "\[\]")
- waits(\[catalog replica, bank backup\], checkout service, "\[\]")
- waits("\[\]", risk check, "\[\]")
- waits(\[catalog primary\], risk check, "\[\]")
- waits(\[catalog primary, catalog replica\], risk check, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary\], risk check, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], risk check, "\[\]")
- waits(\[catalog replica, bank primary\], payment service, "\[\]")
- waits(\[bank primary\], payment service, "\[\]")
- waits(\[catalog primary, bank primary\], payment service, "\[\]")
- waits(\[catalog replica, bank primary, bank backup\], payment service, "\[\]")
- waits(\[bank primary, bank backup\], payment service, "\[\]")
- waits(\[catalog primary, bank primary, bank backup\], payment service, "\[\]")
- waits(\[bank backup\], payment service, "\[\]")
- waits(\[catalog primary, bank backup\], payment service, "\[\]")
- waits(\[catalog primary, catalog replica, bank backup\], payment service, "\[\]")
- waits(\[catalog replica, bank backup\], website, "\[\]")
- waits(\[catalog replica, bank backup\], app, "\[\]")
- waits(\[catalog replica, bank primary\], checkout service, "\[\]")
- waits(\[catalog primary, bank primary\], checkout service, "\[\]")
- waits(\[catalog replica, bank primary, bank backup\], checkout service, "\[\]")
- waits(\[catalog primary, bank primary, bank backup\], checkout service, "\[\]")
- waits(\[catalog primary, bank backup\], checkout service, "\[\]")
- waits(\[catalog primary, catalog replica, bank backup\], checkout service, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary\], payment service, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], payment service, "\[\]")
- waits(\[catalog replica, bank primary\], website, "\[\]")
- waits(\[catalog replica, bank primary\], app, "\[\]")
- waits(\[catalog primary, bank primary\], website, "\[\]")
- waits(\[catalog primary, bank primary\], app, "\[\]")
- waits(\[catalog replica, bank primary, bank backup\], website, "\[\]")
- waits(\[catalog replica, bank primary, bank backup\], app, "\[\]")
- waits(\[catalog primary, bank primary, bank backup\], website, "\[\]")
- waits(\[catalog primary, bank primary, bank backup\], app, "\[\]")
- waits(\[catalog primary, bank backup\], website, "\[\]")
- waits(\[catalog primary, bank backup\], app, "\[\]")
- waits(\[catalog primary, catalog replica, bank backup\], website, "\[\]")
- waits(\[catalog primary, catalog replica, bank backup\], app, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary\], checkout service, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], checkout service, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary\], website, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary\], app, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], website, "\[\]")
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], app, "\[\]")

### plan(?E, ?F)

- plan(\[catalog replica, bank backup\], 3)
- plan(\[catalog replica\], 2)
- plan(\[catalog replica, bank primary\], 6)
- plan(\[bank primary\], 4)
- plan(\[catalog primary, bank primary\], 7)
- plan(\[catalog replica, bank primary, bank backup\], 7)
- plan(\[bank primary, bank backup\], 5)
- plan(\[catalog primary, bank primary, bank backup\], 8)
- plan(\[bank backup\], 1)
- plan(\[catalog primary, bank backup\], 4)
- plan(\[catalog primary, catalog replica, bank backup\], 6)
- plan("\[\]", 0)
- plan(\[catalog primary\], 3)
- plan(\[catalog primary, catalog replica\], 5)
- plan(\[catalog primary, catalog replica, bank primary\], 9)
- plan(\[catalog primary, catalog replica, bank primary, bank backup\], 10)

### md:in(catalog primary, \[catalog replica, bank backup\])

No.

### md:list(\[catalog replica, bank backup\])

Yes.

### md:member(catalog primary, \[catalog replica, bank backup\])

No.

### md:member(catalog primary, \[bank backup\])

No.

### md:member(catalog primary, "\[\]")

No.

### md:in(catalog replica, \[catalog replica, bank backup\])

Yes.

### md:member(catalog replica, \[catalog replica, bank backup\])

Yes.

### md:member(catalog replica, \[bank backup\])

No.

### md:member(catalog replica, "\[\]")

No.

### md:in(bank primary, \[catalog replica, bank backup\])

No.

### md:member(bank primary, \[catalog replica, bank backup\])

No.

### md:member(bank primary, \[bank backup\])

No.

### md:member(bank primary, "\[\]")

No.

### md:in(bank backup, \[catalog replica, bank backup\])

Yes.

### md:member(bank backup, \[catalog replica, bank backup\])

Yes.

### md:member(bank backup, \[bank backup\])

Yes.

### md:member(bank backup, "\[\]")

No.

### md:in(catalog primary, \[catalog replica\])

No.

### md:list(\[catalog replica\])

Yes.

### md:member(catalog primary, \[catalog replica\])

No.

### md:in(catalog replica, \[catalog replica\])

Yes.

### md:member(catalog replica, \[catalog replica\])

Yes.

### md:in(bank primary, \[catalog replica\])

No.

### md:member(bank primary, \[catalog replica\])

No.

### md:in(bank backup, \[catalog replica\])

No.

### md:member(bank backup, \[catalog replica\])

No.

### md:in(catalog primary, \[catalog replica, bank primary\])

No.

### md:list(\[catalog replica, bank primary\])

Yes.

### md:member(catalog primary, \[catalog replica, bank primary\])

No.

### md:member(catalog primary, \[bank primary\])

No.

### md:in(catalog replica, \[catalog replica, bank primary\])

Yes.

### md:member(catalog replica, \[catalog replica, bank primary\])

Yes.

### md:member(catalog replica, \[bank primary\])

No.

### md:in(bank primary, \[catalog replica, bank primary\])

Yes.

### md:member(bank primary, \[catalog replica, bank primary\])

Yes.

### md:member(bank primary, \[bank primary\])

Yes.

### md:in(bank backup, \[catalog replica, bank primary\])

No.

### md:member(bank backup, \[catalog replica, bank primary\])

No.

### md:member(bank backup, \[bank primary\])

No.

### md:in(catalog primary, \[bank primary\])

No.

### md:list(\[bank primary\])

Yes.

### md:in(catalog replica, \[bank primary\])

No.

### md:in(bank primary, \[bank primary\])

Yes.

### md:in(bank backup, \[bank primary\])

No.

### md:in(catalog primary, \[catalog primary, bank primary\])

Yes.

### md:list(\[catalog primary, bank primary\])

Yes.

### md:member(catalog primary, \[catalog primary, bank primary\])

Yes.

### md:in(catalog replica, \[catalog primary, bank primary\])

No.

### md:member(catalog replica, \[catalog primary, bank primary\])

No.

### md:in(bank primary, \[catalog primary, bank primary\])

Yes.

### md:member(bank primary, \[catalog primary, bank primary\])

Yes.

### md:in(bank backup, \[catalog primary, bank primary\])

No.

### md:member(bank backup, \[catalog primary, bank primary\])

No.

### md:in(catalog primary, \[catalog replica, bank primary, bank backup\])

No.

### md:list(\[catalog replica, bank primary, bank backup\])

Yes.

### md:member(catalog primary, \[catalog replica, bank primary, bank backup\])

No.

### md:member(catalog primary, \[bank primary, bank backup\])

No.

### md:in(catalog replica, \[catalog replica, bank primary, bank backup\])

Yes.

### md:member(catalog replica, \[catalog replica, bank primary, bank backup\])

Yes.

### md:member(catalog replica, \[bank primary, bank backup\])

No.

### md:in(bank primary, \[catalog replica, bank primary, bank backup\])

Yes.

### md:member(bank primary, \[catalog replica, bank primary, bank backup\])

Yes.

### md:member(bank primary, \[bank primary, bank backup\])

Yes.

### md:in(bank backup, \[catalog replica, bank primary, bank backup\])

Yes.

### md:member(bank backup, \[catalog replica, bank primary, bank backup\])

Yes.

### md:member(bank backup, \[bank primary, bank backup\])

Yes.

### md:in(catalog primary, \[bank primary, bank backup\])

No.

### md:list(\[bank primary, bank backup\])

Yes.

### md:in(catalog replica, \[bank primary, bank backup\])

No.

### md:in(bank primary, \[bank primary, bank backup\])

Yes.

### md:in(bank backup, \[bank primary, bank backup\])

Yes.

### md:in(catalog primary, \[catalog primary, bank primary, bank backup\])

Yes.

### md:list(\[catalog primary, bank primary, bank backup\])

Yes.

### md:member(catalog primary, \[catalog primary, bank primary, bank backup\])

Yes.

### md:in(catalog replica, \[catalog primary, bank primary, bank backup\])

No.

### md:member(catalog replica, \[catalog primary, bank primary, bank backup\])

No.

### md:in(bank primary, \[catalog primary, bank primary, bank backup\])

Yes.

### md:member(bank primary, \[catalog primary, bank primary, bank backup\])

Yes.

### md:in(bank backup, \[catalog primary, bank primary, bank backup\])

Yes.

### md:member(bank backup, \[catalog primary, bank primary, bank backup\])

Yes.

### md:in(catalog primary, \[bank backup\])

No.

### md:list(\[bank backup\])

Yes.

### md:in(catalog replica, \[bank backup\])

No.

### md:in(bank primary, \[bank backup\])

No.

### md:in(bank backup, \[bank backup\])

Yes.

### md:in(catalog primary, \[catalog primary, bank backup\])

Yes.

### md:list(\[catalog primary, bank backup\])

Yes.

### md:member(catalog primary, \[catalog primary, bank backup\])

Yes.

### md:in(catalog replica, \[catalog primary, bank backup\])

No.

### md:member(catalog replica, \[catalog primary, bank backup\])

No.

### md:in(bank primary, \[catalog primary, bank backup\])

No.

### md:member(bank primary, \[catalog primary, bank backup\])

No.

### md:in(bank backup, \[catalog primary, bank backup\])

Yes.

### md:member(bank backup, \[catalog primary, bank backup\])

Yes.

### md:in(catalog primary, \[catalog primary, catalog replica, bank backup\])

Yes.

### md:list(\[catalog primary, catalog replica, bank backup\])

Yes.

### md:member(catalog primary, \[catalog primary, catalog replica, bank backup\])

Yes.

### md:in(catalog replica, \[catalog primary, catalog replica, bank backup\])

Yes.

### md:member(catalog replica, \[catalog primary, catalog replica, bank backup\])

Yes.

### md:in(bank primary, \[catalog primary, catalog replica, bank backup\])

No.

### md:member(bank primary, \[catalog primary, catalog replica, bank backup\])

No.

### md:in(bank backup, \[catalog primary, catalog replica, bank backup\])

Yes.

### md:member(bank backup, \[catalog primary, catalog replica, bank backup\])

Yes.

### md:in(catalog primary, "\[\]")

No.

### md:list("\[\]")

Yes.

### md:in(catalog replica, "\[\]")

No.

### md:in(bank primary, "\[\]")

No.

### md:in(bank backup, "\[\]")

No.

### md:in(catalog primary, \[catalog primary\])

Yes.

### md:list(\[catalog primary\])

Yes.

### md:member(catalog primary, \[catalog primary\])

Yes.

### md:in(catalog replica, \[catalog primary\])

No.

### md:member(catalog replica, \[catalog primary\])

No.

### md:in(bank primary, \[catalog primary\])

No.

### md:member(bank primary, \[catalog primary\])

No.

### md:in(bank backup, \[catalog primary\])

No.

### md:member(bank backup, \[catalog primary\])

No.

### md:in(catalog primary, \[catalog primary, catalog replica\])

Yes.

### md:list(\[catalog primary, catalog replica\])

Yes.

### md:member(catalog primary, \[catalog primary, catalog replica\])

Yes.

### md:in(catalog replica, \[catalog primary, catalog replica\])

Yes.

### md:member(catalog replica, \[catalog primary, catalog replica\])

Yes.

### md:in(bank primary, \[catalog primary, catalog replica\])

No.

### md:member(bank primary, \[catalog primary, catalog replica\])

No.

### md:in(bank backup, \[catalog primary, catalog replica\])

No.

### md:member(bank backup, \[catalog primary, catalog replica\])

No.

### md:in(catalog primary, \[catalog primary, catalog replica, bank primary\])

Yes.

### md:list(\[catalog primary, catalog replica, bank primary\])

Yes.

### md:member(catalog primary, \[catalog primary, catalog replica, bank primary\])

Yes.

### md:in(catalog replica, \[catalog primary, catalog replica, bank primary\])

Yes.

### md:member(catalog replica, \[catalog primary, catalog replica, bank primary\])

Yes.

### md:in(bank primary, \[catalog primary, catalog replica, bank primary\])

Yes.

### md:member(bank primary, \[catalog primary, catalog replica, bank primary\])

Yes.

### md:in(bank backup, \[catalog primary, catalog replica, bank primary\])

No.

### md:member(bank backup, \[catalog primary, catalog replica, bank primary\])

No.

### md:in(catalog primary, \[catalog primary, catalog replica, bank primary, bank backup\])

Yes.

### md:list(\[catalog primary, catalog replica, bank primary, bank backup\])

Yes.

### md:member(catalog primary, \[catalog primary, catalog replica, bank primary, bank backup\])

Yes.

### md:in(catalog replica, \[catalog primary, catalog replica, bank primary, bank backup\])

Yes.

### md:member(catalog replica, \[catalog primary, catalog replica, bank primary, bank backup\])

Yes.

### md:in(bank primary, \[catalog primary, catalog replica, bank primary, bank backup\])

Yes.

### md:member(bank primary, \[catalog primary, catalog replica, bank primary, bank backup\])

Yes.

### md:in(bank backup, \[catalog primary, catalog replica, bank primary, bank backup\])

Yes.

### md:member(bank backup, \[catalog primary, catalog replica, bank primary, bank backup\])

Yes.

### waits(?G, ?H, `[I, ...J]`)

- waits(\[catalog replica, bank backup\], risk check, \[signal\])
- waits(\[catalog replica, bank backup\], payment service, \[bank, risk\])
- waits(\[catalog replica, bank backup\], checkout service, \[catalog, payment\])
- waits(\[catalog replica, bank backup\], website, \[checkout\])
- waits(\[catalog replica, bank backup\], app, \[checkout\])
- waits(\[catalog replica\], risk check, \[signal\])
- waits(\[catalog replica\], payment service, \[bank, risk\])
- waits(\[catalog replica\], checkout service, \[catalog, payment\])
- waits(\[catalog replica\], website, \[checkout\])
- waits(\[catalog replica\], app, \[checkout\])
- waits(\[catalog replica, bank primary\], risk check, \[signal\])
- waits(\[catalog replica, bank primary\], payment service, \[bank, risk\])
- waits(\[catalog replica, bank primary\], checkout service, \[catalog, payment\])
- waits(\[catalog replica, bank primary\], website, \[checkout\])
- waits(\[catalog replica, bank primary\], app, \[checkout\])
- waits(\[bank primary\], risk check, \[signal\])
- waits(\[bank primary\], payment service, \[bank, risk\])
- waits(\[bank primary\], checkout service, \[catalog, payment\])
- waits(\[bank primary\], website, \[checkout\])
- waits(\[bank primary\], app, \[checkout\])
- waits(\[catalog primary, bank primary\], risk check, \[signal\])
- waits(\[catalog primary, bank primary\], payment service, \[bank, risk\])
- waits(\[catalog primary, bank primary\], checkout service, \[catalog, payment\])
- waits(\[catalog primary, bank primary\], website, \[checkout\])
- waits(\[catalog primary, bank primary\], app, \[checkout\])
- waits(\[catalog replica, bank primary, bank backup\], risk check, \[signal\])
- waits(\[catalog replica, bank primary, bank backup\], payment service, \[bank, risk\])
- waits(\[catalog replica, bank primary, bank backup\], checkout service, \[catalog, payment\])
- waits(\[catalog replica, bank primary, bank backup\], website, \[checkout\])
- waits(\[catalog replica, bank primary, bank backup\], app, \[checkout\])
- waits(\[bank primary, bank backup\], risk check, \[signal\])
- waits(\[bank primary, bank backup\], payment service, \[bank, risk\])
- waits(\[bank primary, bank backup\], checkout service, \[catalog, payment\])
- waits(\[bank primary, bank backup\], website, \[checkout\])
- waits(\[bank primary, bank backup\], app, \[checkout\])
- waits(\[catalog primary, bank primary, bank backup\], risk check, \[signal\])
- waits(\[catalog primary, bank primary, bank backup\], payment service, \[bank, risk\])
- waits(\[catalog primary, bank primary, bank backup\], checkout service, \[catalog, payment\])
- waits(\[catalog primary, bank primary, bank backup\], website, \[checkout\])
- waits(\[catalog primary, bank primary, bank backup\], app, \[checkout\])
- waits(\[bank backup\], risk check, \[signal\])
- waits(\[bank backup\], payment service, \[bank, risk\])
- waits(\[bank backup\], checkout service, \[catalog, payment\])
- waits(\[bank backup\], website, \[checkout\])
- waits(\[bank backup\], app, \[checkout\])
- waits(\[catalog primary, bank backup\], risk check, \[signal\])
- waits(\[catalog primary, bank backup\], payment service, \[bank, risk\])
- waits(\[catalog primary, bank backup\], checkout service, \[catalog, payment\])
- waits(\[catalog primary, bank backup\], website, \[checkout\])
- waits(\[catalog primary, bank backup\], app, \[checkout\])
- waits(\[catalog primary, catalog replica, bank backup\], risk check, \[signal\])
- waits(\[catalog primary, catalog replica, bank backup\], payment service, \[bank, risk\])
- waits(\[catalog primary, catalog replica, bank backup\], checkout service, \[catalog, payment\])
- waits(\[catalog primary, catalog replica, bank backup\], website, \[checkout\])
- waits(\[catalog primary, catalog replica, bank backup\], app, \[checkout\])
- waits(\[catalog replica, bank backup\], payment service, \[risk\])
- waits(\[catalog replica, bank backup\], checkout service, \[payment\])
- waits("\[\]", risk check, \[signal\])
- waits("\[\]", payment service, \[bank, risk\])
- waits("\[\]", checkout service, \[catalog, payment\])
- waits("\[\]", website, \[checkout\])
- waits("\[\]", app, \[checkout\])
- waits(\[catalog primary\], risk check, \[signal\])
- waits(\[catalog primary\], payment service, \[bank, risk\])
- waits(\[catalog primary\], checkout service, \[catalog, payment\])
- waits(\[catalog primary\], website, \[checkout\])
- waits(\[catalog primary\], app, \[checkout\])
- waits(\[catalog primary, catalog replica\], risk check, \[signal\])
- waits(\[catalog primary, catalog replica\], payment service, \[bank, risk\])
- waits(\[catalog primary, catalog replica\], checkout service, \[catalog, payment\])
- waits(\[catalog primary, catalog replica\], website, \[checkout\])
- waits(\[catalog primary, catalog replica\], app, \[checkout\])
- waits(\[catalog primary, catalog replica, bank primary\], risk check, \[signal\])
- waits(\[catalog primary, catalog replica, bank primary\], payment service, \[bank, risk\])
- waits(\[catalog primary, catalog replica, bank primary\], checkout service, \[catalog, payment\])
- waits(\[catalog primary, catalog replica, bank primary\], website, \[checkout\])
- waits(\[catalog primary, catalog replica, bank primary\], app, \[checkout\])
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], risk check, \[signal\])
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], payment service, \[bank, risk\])
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], checkout service, \[catalog, payment\])
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], website, \[checkout\])
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], app, \[checkout\])
- waits(\[catalog replica\], checkout service, \[payment\])
- waits(\[catalog replica, bank primary\], payment service, \[risk\])
- waits(\[catalog replica, bank primary\], checkout service, \[payment\])
- waits(\[bank primary\], payment service, \[risk\])
- waits(\[catalog primary, bank primary\], payment service, \[risk\])
- waits(\[catalog primary, bank primary\], checkout service, \[payment\])
- waits(\[catalog replica, bank primary, bank backup\], payment service, \[risk\])
- waits(\[catalog replica, bank primary, bank backup\], checkout service, \[payment\])
- waits(\[bank primary, bank backup\], payment service, \[risk\])
- waits(\[catalog primary, bank primary, bank backup\], payment service, \[risk\])
- waits(\[catalog primary, bank primary, bank backup\], checkout service, \[payment\])
- waits(\[bank backup\], payment service, \[risk\])
- waits(\[catalog primary, bank backup\], payment service, \[risk\])
- waits(\[catalog primary, bank backup\], checkout service, \[payment\])
- waits(\[catalog primary, catalog replica, bank backup\], payment service, \[risk\])
- waits(\[catalog primary, catalog replica, bank backup\], checkout service, \[payment\])
- waits(\[catalog primary\], checkout service, \[payment\])
- waits(\[catalog primary, catalog replica\], checkout service, \[payment\])
- waits(\[catalog primary, catalog replica, bank primary\], payment service, \[risk\])
- waits(\[catalog primary, catalog replica, bank primary\], checkout service, \[payment\])
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], payment service, \[risk\])
- waits(\[catalog primary, catalog replica, bank primary, bank backup\], checkout service, \[payment\])

### works(\[catalog replica, bank backup\], ?K)

- works(\[catalog replica, bank backup\], risk cache)
- works(\[catalog replica, bank backup\], catalog replica)
- works(\[catalog replica, bank backup\], bank backup)
- works(\[catalog replica, bank backup\], risk check)
- works(\[catalog replica, bank backup\], payment service)
- works(\[catalog replica, bank backup\], checkout service)
- works(\[catalog replica, bank backup\], website)
- works(\[catalog replica, bank backup\], app)

### works(\[catalog replica\], ?K)

- works(\[catalog replica\], risk cache)
- works(\[catalog replica\], catalog replica)
- works(\[catalog replica\], risk check)

### works(\[catalog replica, bank primary\], ?K)

- works(\[catalog replica, bank primary\], risk cache)
- works(\[catalog replica, bank primary\], catalog replica)
- works(\[catalog replica, bank primary\], bank primary)
- works(\[catalog replica, bank primary\], risk check)
- works(\[catalog replica, bank primary\], payment service)
- works(\[catalog replica, bank primary\], checkout service)
- works(\[catalog replica, bank primary\], website)
- works(\[catalog replica, bank primary\], app)

### works(\[bank primary\], ?K)

- works(\[bank primary\], risk cache)
- works(\[bank primary\], bank primary)
- works(\[bank primary\], risk check)
- works(\[bank primary\], payment service)

### works(\[catalog primary, bank primary\], ?K)

- works(\[catalog primary, bank primary\], risk cache)
- works(\[catalog primary, bank primary\], catalog primary)
- works(\[catalog primary, bank primary\], bank primary)
- works(\[catalog primary, bank primary\], risk check)
- works(\[catalog primary, bank primary\], payment service)
- works(\[catalog primary, bank primary\], checkout service)
- works(\[catalog primary, bank primary\], website)
- works(\[catalog primary, bank primary\], app)

### works(\[catalog replica, bank primary, bank backup\], ?K)

- works(\[catalog replica, bank primary, bank backup\], risk cache)
- works(\[catalog replica, bank primary, bank backup\], catalog replica)
- works(\[catalog replica, bank primary, bank backup\], bank primary)
- works(\[catalog replica, bank primary, bank backup\], bank backup)
- works(\[catalog replica, bank primary, bank backup\], risk check)
- works(\[catalog replica, bank primary, bank backup\], payment service)
- works(\[catalog replica, bank primary, bank backup\], checkout service)
- works(\[catalog replica, bank primary, bank backup\], website)
- works(\[catalog replica, bank primary, bank backup\], app)

### works(\[bank primary, bank backup\], ?K)

- works(\[bank primary, bank backup\], risk cache)
- works(\[bank primary, bank backup\], bank primary)
- works(\[bank primary, bank backup\], bank backup)
- works(\[bank primary, bank backup\], risk check)
- works(\[bank primary, bank backup\], payment service)

### works(\[catalog primary, bank primary, bank backup\], ?K)

- works(\[catalog primary, bank primary, bank backup\], risk cache)
- works(\[catalog primary, bank primary, bank backup\], catalog primary)
- works(\[catalog primary, bank primary, bank backup\], bank primary)
- works(\[catalog primary, bank primary, bank backup\], bank backup)
- works(\[catalog primary, bank primary, bank backup\], risk check)
- works(\[catalog primary, bank primary, bank backup\], payment service)
- works(\[catalog primary, bank primary, bank backup\], checkout service)
- works(\[catalog primary, bank primary, bank backup\], website)
- works(\[catalog primary, bank primary, bank backup\], app)

### works(\[bank backup\], ?K)

- works(\[bank backup\], risk cache)
- works(\[bank backup\], bank backup)
- works(\[bank backup\], risk check)
- works(\[bank backup\], payment service)

### works(\[catalog primary, bank backup\], ?K)

- works(\[catalog primary, bank backup\], risk cache)
- works(\[catalog primary, bank backup\], catalog primary)
- works(\[catalog primary, bank backup\], bank backup)
- works(\[catalog primary, bank backup\], risk check)
- works(\[catalog primary, bank backup\], payment service)
- works(\[catalog primary, bank backup\], checkout service)
- works(\[catalog primary, bank backup\], website)
- works(\[catalog primary, bank backup\], app)

### works(\[catalog primary, catalog replica, bank backup\], ?K)

- works(\[catalog primary, catalog replica, bank backup\], risk cache)
- works(\[catalog primary, catalog replica, bank backup\], catalog primary)
- works(\[catalog primary, catalog replica, bank backup\], catalog replica)
- works(\[catalog primary, catalog replica, bank backup\], bank backup)
- works(\[catalog primary, catalog replica, bank backup\], risk check)
- works(\[catalog primary, catalog replica, bank backup\], payment service)
- works(\[catalog primary, catalog replica, bank backup\], checkout service)
- works(\[catalog primary, catalog replica, bank backup\], website)
- works(\[catalog primary, catalog replica, bank backup\], app)

### works("\[\]", ?K)

- works("\[\]", risk cache)
- works("\[\]", risk check)

### works(\[catalog primary\], ?K)

- works(\[catalog primary\], risk cache)
- works(\[catalog primary\], catalog primary)
- works(\[catalog primary\], risk check)

### works(\[catalog primary, catalog replica\], ?K)

- works(\[catalog primary, catalog replica\], risk cache)
- works(\[catalog primary, catalog replica\], catalog primary)
- works(\[catalog primary, catalog replica\], catalog replica)
- works(\[catalog primary, catalog replica\], risk check)

### works(\[catalog primary, catalog replica, bank primary\], ?K)

- works(\[catalog primary, catalog replica, bank primary\], risk cache)
- works(\[catalog primary, catalog replica, bank primary\], catalog primary)
- works(\[catalog primary, catalog replica, bank primary\], catalog replica)
- works(\[catalog primary, catalog replica, bank primary\], bank primary)
- works(\[catalog primary, catalog replica, bank primary\], risk check)
- works(\[catalog primary, catalog replica, bank primary\], payment service)
- works(\[catalog primary, catalog replica, bank primary\], checkout service)
- works(\[catalog primary, catalog replica, bank primary\], website)
- works(\[catalog primary, catalog replica, bank primary\], app)

### works(\[catalog primary, catalog replica, bank primary, bank backup\], ?K)

- works(\[catalog primary, catalog replica, bank primary, bank backup\], risk cache)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], catalog primary)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], catalog replica)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], bank primary)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], bank backup)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], risk check)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], payment service)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], checkout service)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], website)
- works(\[catalog primary, catalog replica, bank primary, bank backup\], app)

### choice(4, ?L, ?M)

- choice(4, \[catalog replica, bank backup\], 3)
- choice(4, \[catalog replica\], 2)
- choice(4, \[catalog replica, bank primary\], 6)
- choice(4, \[bank primary\], 4)
- choice(4, \[catalog primary, bank primary\], 7)
- choice(4, \[catalog replica, bank primary, bank backup\], 7)
- choice(4, \[bank primary, bank backup\], 5)
- choice(4, \[catalog primary, bank primary, bank backup\], 8)
- choice(4, \[bank backup\], 1)
- choice(4, \[catalog primary, bank backup\], 4)
- choice(4, \[catalog primary, catalog replica, bank backup\], 6)
- choice(4, "\[\]", 0)
- choice(4, \[catalog primary\], 3)
- choice(4, \[catalog primary, catalog replica\], 5)
- choice(4, \[catalog primary, catalog replica, bank primary\], 9)
- choice(4, \[catalog primary, catalog replica, bank primary, bank backup\], 10)

### choice(?N, ?O, ?P)

- choice(0, "\[\]", 0)
- choice(1, "\[\]", 0)
- choice(1, \[catalog primary\], 3)
- choice(2, \[catalog replica\], 2)
- choice(2, "\[\]", 0)
- choice(2, \[catalog primary\], 3)
- choice(3, \[catalog replica\], 2)
- choice(2, \[catalog primary, catalog replica\], 5)
- choice(3, \[catalog replica, bank primary\], 6)
- choice(3, \[bank primary\], 4)
- choice(3, \[catalog primary, bank primary\], 7)
- choice(4, \[catalog replica, bank backup\], 3)
- choice(3, "\[\]", 0)
- choice(3, \[catalog primary\], 3)
- choice(4, \[catalog replica\], 2)
- choice(3, \[catalog primary, catalog replica\], 5)
- choice(4, \[catalog replica, bank primary\], 6)
- choice(4, \[bank primary\], 4)
- choice(4, \[catalog primary, bank primary\], 7)
- choice(3, \[catalog primary, catalog replica, bank primary\], 9)
- choice(4, \[catalog replica, bank primary, bank backup\], 7)
- choice(4, \[bank primary, bank backup\], 5)
- choice(4, \[catalog primary, bank primary, bank backup\], 8)
- choice(4, \[bank backup\], 1)
- choice(4, \[catalog primary, bank backup\], 4)
- choice(4, \[catalog primary, catalog replica, bank backup\], 6)
- choice(4, "\[\]", 0)
- choice(4, \[catalog primary\], 3)
- choice(4, \[catalog primary, catalog replica\], 5)
- choice(4, \[catalog primary, catalog replica, bank primary\], 9)
- choice(4, \[catalog primary, catalog replica, bank primary, bank backup\], 10)

### md:number(0)

Yes.

### md:is(?Q, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?R)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:compare(le, 1, 4)

Yes.

### md:order(1, 4, ?S)

- md:order(1, 4, "\<")

### md:srl\_compare(1, 4, ?T)

- md:srl\_compare(1, 4, "\<")

### md:number(1)

Yes.

### md:is(?Q, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?U)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 4)

Yes.

### md:order(2, 4, ?V)

- md:order(2, 4, "\<")

### md:srl\_compare(2, 4, ?W)

- md:srl\_compare(2, 4, "\<")

### md:number(2)

Yes.

### md:is(?Q, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?X)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 4)

Yes.

### md:order(3, 4, ?Y)

- md:order(3, 4, "\<")

### md:srl\_compare(3, 4, ?Z)

- md:srl\_compare(3, 4, "\<")

### md:number(3)

Yes.

### md:is(?Q, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?A1)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### md:compare(le, 4, 4)

Yes.

### md:order(4, 4, ?B1)

- md:order(4, 4, "=")

### md:srl\_compare(4, 4, ?C1)

- md:srl\_compare(4, 4, "=")

### md:is(?D1, md:native(`add(0, 3)`, \[0, 3\]))

- md:is(3, md:native(`add(0, 3)`, \[0, 3\]))

### md:eval(md:native(`add(0, 3)`, \[0, 3\]), ?E1)

- md:eval(md:native(`add(0, 3)`, \[0, 3\]), 3)

### md:all\_native(\[0, 3\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:join(\[`all([])`, `one('catalog primary')`\], ?F1)

- md:join(\[`all([])`, `one('catalog primary')`\], \[catalog primary\])

### md:join(\[`one('catalog primary')`\], ?G1)

- md:join(\[`one('catalog primary')`\], \[catalog primary\])

### md:join("\[\]", ?H1)

- md:join("\[\]", "\[\]")

### md:append("\[\]", \[catalog primary\], ?I1)

- md:append("\[\]", \[catalog primary\], \[catalog primary\])

### md:is(?D1, md:native(`add(0, 2)`, \[0, 2\]))

- md:is(2, md:native(`add(0, 2)`, \[0, 2\]))

### md:eval(md:native(`add(0, 2)`, \[0, 2\]), ?J1)

- md:eval(md:native(`add(0, 2)`, \[0, 2\]), 2)

### md:all\_native(\[0, 2\])

Yes.

### md:join(\[`all([])`, `one('catalog replica')`\], ?F1)

- md:join(\[`all([])`, `one('catalog replica')`\], \[catalog replica\])

### md:join(\[`one('catalog replica')`\], ?K1)

- md:join(\[`one('catalog replica')`\], \[catalog replica\])

### md:append("\[\]", \[catalog replica\], ?L1)

- md:append("\[\]", \[catalog replica\], \[catalog replica\])

### md:is(?D1, md:native(`add(3, 2)`, \[3, 2\]))

- md:is(5, md:native(`add(3, 2)`, \[3, 2\]))

### md:eval(md:native(`add(3, 2)`, \[3, 2\]), ?M1)

- md:eval(md:native(`add(3, 2)`, \[3, 2\]), 5)

### md:all\_native(\[3, 2\])

Yes.

### md:join(\[`all(['catalog primary'])`, `one('catalog replica')`\], ?F1)

- md:join(\[`all(['catalog primary'])`, `one('catalog replica')`\], \[catalog primary, catalog replica\])

### md:append(\[catalog primary\], \[catalog replica\], ?N1)

- md:append(\[catalog primary\], \[catalog replica\], \[catalog primary, catalog replica\])

### md:number(4)

Yes.

### md:is(?D1, md:native(`add(2, 4)`, \[2, 4\]))

- md:is(6, md:native(`add(2, 4)`, \[2, 4\]))

### md:eval(md:native(`add(2, 4)`, \[2, 4\]), ?O1)

- md:eval(md:native(`add(2, 4)`, \[2, 4\]), 6)

### md:all\_native(\[2, 4\])

Yes.

### md:join(\[`all(['catalog replica'])`, `one('bank primary')`\], ?F1)

- md:join(\[`all(['catalog replica'])`, `one('bank primary')`\], \[catalog replica, bank primary\])

### md:join(\[`one('bank primary')`\], ?P1)

- md:join(\[`one('bank primary')`\], \[bank primary\])

### md:append(\[catalog replica\], \[bank primary\], ?Q1)

- md:append(\[catalog replica\], \[bank primary\], \[catalog replica, bank primary\])

### md:append("\[\]", \[bank primary\], ?R1)

- md:append("\[\]", \[bank primary\], \[bank primary\])

### md:is(?D1, md:native(`add(0, 4)`, \[0, 4\]))

- md:is(4, md:native(`add(0, 4)`, \[0, 4\]))

### md:eval(md:native(`add(0, 4)`, \[0, 4\]), ?S1)

- md:eval(md:native(`add(0, 4)`, \[0, 4\]), 4)

### md:all\_native(\[0, 4\])

Yes.

### md:join(\[`all([])`, `one('bank primary')`\], ?F1)

- md:join(\[`all([])`, `one('bank primary')`\], \[bank primary\])

### md:is(?D1, md:native(`add(3, 4)`, \[3, 4\]))

- md:is(7, md:native(`add(3, 4)`, \[3, 4\]))

### md:eval(md:native(`add(3, 4)`, \[3, 4\]), ?T1)

- md:eval(md:native(`add(3, 4)`, \[3, 4\]), 7)

### md:all\_native(\[3, 4\])

Yes.

### md:join(\[`all(['catalog primary'])`, `one('bank primary')`\], ?F1)

- md:join(\[`all(['catalog primary'])`, `one('bank primary')`\], \[catalog primary, bank primary\])

### md:append(\[catalog primary\], \[bank primary\], ?U1)

- md:append(\[catalog primary\], \[bank primary\], \[catalog primary, bank primary\])

### md:is(?D1, md:native(`add(2, 1)`, \[2, 1\]))

- md:is(3, md:native(`add(2, 1)`, \[2, 1\]))

### md:eval(md:native(`add(2, 1)`, \[2, 1\]), ?V1)

- md:eval(md:native(`add(2, 1)`, \[2, 1\]), 3)

### md:all\_native(\[2, 1\])

Yes.

### md:join(\[`all(['catalog replica'])`, `one('bank backup')`\], ?F1)

- md:join(\[`all(['catalog replica'])`, `one('bank backup')`\], \[catalog replica, bank backup\])

### md:join(\[`one('bank backup')`\], ?W1)

- md:join(\[`one('bank backup')`\], \[bank backup\])

### md:append(\[catalog replica\], \[bank backup\], ?X1)

- md:append(\[catalog replica\], \[bank backup\], \[catalog replica, bank backup\])

### md:append("\[\]", \[bank backup\], ?Y1)

- md:append("\[\]", \[bank backup\], \[bank backup\])

### md:number(5)

Yes.

### md:is(?D1, md:native(`add(5, 4)`, \[5, 4\]))

- md:is(9, md:native(`add(5, 4)`, \[5, 4\]))

### md:eval(md:native(`add(5, 4)`, \[5, 4\]), ?Z1)

- md:eval(md:native(`add(5, 4)`, \[5, 4\]), 9)

### md:all\_native(\[5, 4\])

Yes.

### md:join(\[`all(['catalog primary', 'catalog replica'])`, `one('bank primary')`\], ?F1)

- md:join(\[`all(['catalog primary', 'catalog replica'])`, `one('bank primary')`\], \[catalog primary, catalog replica, bank primary\])

### md:append(\[catalog primary, catalog replica\], \[bank primary\], ?A2)

- md:append(\[catalog primary, catalog replica\], \[bank primary\], \[catalog primary, catalog replica, bank primary\])

### md:number(6)

Yes.

### md:is(?D1, md:native(`add(6, 1)`, \[6, 1\]))

- md:is(7, md:native(`add(6, 1)`, \[6, 1\]))

### md:eval(md:native(`add(6, 1)`, \[6, 1\]), ?B2)

- md:eval(md:native(`add(6, 1)`, \[6, 1\]), 7)

### md:all\_native(\[6, 1\])

Yes.

### md:join(\[`all(['catalog replica', 'bank primary'])`, `one('bank backup')`\], ?F1)

- md:join(\[`all(['catalog replica', 'bank primary'])`, `one('bank backup')`\], \[catalog replica, bank primary, bank backup\])

### md:append(\[catalog replica, bank primary\], \[bank backup\], ?C2)

- md:append(\[catalog replica, bank primary\], \[bank backup\], \[catalog replica, bank primary, bank backup\])

### md:append(\[bank primary\], \[bank backup\], ?D2)

- md:append(\[bank primary\], \[bank backup\], \[bank primary, bank backup\])

### md:is(?D1, md:native(`add(4, 1)`, \[4, 1\]))

- md:is(5, md:native(`add(4, 1)`, \[4, 1\]))

### md:eval(md:native(`add(4, 1)`, \[4, 1\]), ?E2)

- md:eval(md:native(`add(4, 1)`, \[4, 1\]), 5)

### md:all\_native(\[4, 1\])

Yes.

### md:join(\[`all(['bank primary'])`, `one('bank backup')`\], ?F1)

- md:join(\[`all(['bank primary'])`, `one('bank backup')`\], \[bank primary, bank backup\])

### md:number(7)

Yes.

### md:is(?D1, md:native(`add(7, 1)`, \[7, 1\]))

- md:is(8, md:native(`add(7, 1)`, \[7, 1\]))

### md:eval(md:native(`add(7, 1)`, \[7, 1\]), ?F2)

- md:eval(md:native(`add(7, 1)`, \[7, 1\]), 8)

### md:all\_native(\[7, 1\])

Yes.

### md:join(\[`all(['catalog primary', 'bank primary'])`, `one('bank backup')`\], ?F1)

- md:join(\[`all(['catalog primary', 'bank primary'])`, `one('bank backup')`\], \[catalog primary, bank primary, bank backup\])

### md:append(\[catalog primary, bank primary\], \[bank backup\], ?G2)

- md:append(\[catalog primary, bank primary\], \[bank backup\], \[catalog primary, bank primary, bank backup\])

### md:is(?D1, md:native(`add(0, 1)`, \[0, 1\]))

- md:is(1, md:native(`add(0, 1)`, \[0, 1\]))

### md:eval(md:native(`add(0, 1)`, \[0, 1\]), ?H2)

- md:eval(md:native(`add(0, 1)`, \[0, 1\]), 1)

### md:all\_native(\[0, 1\])

Yes.

### md:join(\[`all([])`, `one('bank backup')`\], ?F1)

- md:join(\[`all([])`, `one('bank backup')`\], \[bank backup\])

### md:is(?D1, md:native(`add(3, 1)`, \[3, 1\]))

- md:is(4, md:native(`add(3, 1)`, \[3, 1\]))

### md:eval(md:native(`add(3, 1)`, \[3, 1\]), ?I2)

- md:eval(md:native(`add(3, 1)`, \[3, 1\]), 4)

### md:all\_native(\[3, 1\])

Yes.

### md:join(\[`all(['catalog primary'])`, `one('bank backup')`\], ?F1)

- md:join(\[`all(['catalog primary'])`, `one('bank backup')`\], \[catalog primary, bank backup\])

### md:append(\[catalog primary\], \[bank backup\], ?J2)

- md:append(\[catalog primary\], \[bank backup\], \[catalog primary, bank backup\])

### md:is(?D1, md:native(`add(5, 1)`, \[5, 1\]))

- md:is(6, md:native(`add(5, 1)`, \[5, 1\]))

### md:eval(md:native(`add(5, 1)`, \[5, 1\]), ?K2)

- md:eval(md:native(`add(5, 1)`, \[5, 1\]), 6)

### md:all\_native(\[5, 1\])

Yes.

### md:join(\[`all(['catalog primary', 'catalog replica'])`, `one('bank backup')`\], ?F1)

- md:join(\[`all(['catalog primary', 'catalog replica'])`, `one('bank backup')`\], \[catalog primary, catalog replica, bank backup\])

### md:append(\[catalog primary, catalog replica\], \[bank backup\], ?L2)

- md:append(\[catalog primary, catalog replica\], \[bank backup\], \[catalog primary, catalog replica, bank backup\])

### md:number(9)

Yes.

### md:is(?D1, md:native(`add(9, 1)`, \[9, 1\]))

- md:is(10, md:native(`add(9, 1)`, \[9, 1\]))

### md:eval(md:native(`add(9, 1)`, \[9, 1\]), ?M2)

- md:eval(md:native(`add(9, 1)`, \[9, 1\]), 10)

### md:all\_native(\[9, 1\])

Yes.

### md:join(\[`all(['catalog primary', 'catalog replica', 'bank primary'])`, `one('bank backup')`\], ?F1)

- md:join(\[`all(['catalog primary', 'catalog replica', 'bank primary'])`, `one('bank backup')`\], \[catalog primary, catalog replica, bank primary, bank backup\])

### md:append(\[catalog primary, catalog replica, bank primary\], \[bank backup\], ?N2)

- md:append(\[catalog primary, catalog replica, bank primary\], \[bank backup\], \[catalog primary, catalog replica, bank primary, bank backup\])

### question 2(?O2, ?P2)

- question 2(\[catalog replica, bank backup\], 3)

### best(?Q2, ?R2)

- best(\[catalog replica, bank backup\], 3)

### restores(?S2, ?T2)

- restores(\[catalog replica, bank backup\], 3)
- restores(\[catalog replica, bank primary\], 6)
- restores(\[catalog primary, bank primary\], 7)
- restores(\[catalog replica, bank primary, bank backup\], 7)
- restores(\[catalog primary, bank primary, bank backup\], 8)
- restores(\[catalog primary, bank backup\], 4)
- restores(\[catalog primary, catalog replica, bank backup\], 6)
- restores(\[catalog primary, catalog replica, bank primary\], 9)
- restores(\[catalog primary, catalog replica, bank primary, bank backup\], 10)

### md:ordered(3)

Yes.

### md:ordered(6)

Yes.

### md:ordered(7)

Yes.

### md:ordered(8)

Yes.

### md:number(8)

Yes.

### md:ordered(4)

Yes.

### md:ordered(9)

Yes.

### md:ordered(10)

Yes.

### md:number(10)

Yes.

### md:min(\[3, 4, 6, 6, 7, 7, 8, 9, 10\], ?U2)

- md:min(\[3, 4, 6, 6, 7, 7, 8, 9, 10\], 3)

### md:compare(eq, 3, 3)

Yes.

### md:order(3, 3, ?V2)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?W2)

- md:srl\_compare(3, 3, "=")

### md:compare(eq, 6, 3)

No.

### md:order(6, 3, ?X2)

- md:order(6, 3, "\>")

### md:srl\_compare(6, 3, ?Y2)

- md:srl\_compare(6, 3, "\>")

### md:compare(eq, 7, 3)

No.

### md:order(7, 3, ?Z2)

- md:order(7, 3, "\>")

### md:srl\_compare(7, 3, ?A3)

- md:srl\_compare(7, 3, "\>")

### md:compare(eq, 8, 3)

No.

### md:order(8, 3, ?B3)

- md:order(8, 3, "\>")

### md:srl\_compare(8, 3, ?C3)

- md:srl\_compare(8, 3, "\>")

### md:compare(eq, 4, 3)

No.

### md:order(4, 3, ?D3)

- md:order(4, 3, "\>")

### md:srl\_compare(4, 3, ?E3)

- md:srl\_compare(4, 3, "\>")

### md:compare(eq, 9, 3)

No.

### md:order(9, 3, ?F3)

- md:order(9, 3, "\>")

### md:srl\_compare(9, 3, ?G3)

- md:srl\_compare(9, 3, "\>")

### md:compare(eq, 10, 3)

No.

### md:order(10, 3, ?H3)

- md:order(10, 3, "\>")

### md:srl\_compare(10, 3, ?I3)

- md:srl\_compare(10, 3, "\>")

### md:furthest(min, \[4, 6, 6, 7, 7, 8, 9, 10\], 3, ?J3)

- md:furthest(min, \[4, 6, 6, 7, 7, 8, 9, 10\], 3, 3)

### md:run(min, \[4, 6, 6, 7, 7, 8, 9, 10\], ?K3, ?L3)

No answers.

### md:further(min, 4, 3, ?M3)

- md:further(min, 4, 3, 3)

### md:apply(min, \[4, 3\], ?N3)

- md:apply(min, \[4, 3\], 3)

### md:calculate(min, \[4, 3\], ?O3)

- md:calculate(min, \[4, 3\], 3)

### md:furthest(min, \[6, 6, 7, 7, 8, 9, 10\], 3, ?P3)

- md:furthest(min, \[6, 6, 7, 7, 8, 9, 10\], 3, 3)

### md:run(min, \[6, 6, 7, 7, 8, 9, 10\], ?Q3, ?R3)

No answers.

### md:further(min, 6, 3, ?S3)

- md:further(min, 6, 3, 3)

### md:apply(min, \[6, 3\], ?T3)

- md:apply(min, \[6, 3\], 3)

### md:calculate(min, \[6, 3\], ?U3)

- md:calculate(min, \[6, 3\], 3)

### md:furthest(min, \[6, 7, 7, 8, 9, 10\], 3, ?V3)

- md:furthest(min, \[6, 7, 7, 8, 9, 10\], 3, 3)

### md:run(min, \[6, 7, 7, 8, 9, 10\], ?W3, ?X3)

No answers.

### md:furthest(min, \[7, 7, 8, 9, 10\], 3, ?Y3)

- md:furthest(min, \[7, 7, 8, 9, 10\], 3, 3)

### md:run(min, \[7, 7, 8, 9, 10\], ?Z3, ?A4)

No answers.

### md:further(min, 7, 3, ?B4)

- md:further(min, 7, 3, 3)

### md:apply(min, \[7, 3\], ?C4)

- md:apply(min, \[7, 3\], 3)

### md:calculate(min, \[7, 3\], ?D4)

- md:calculate(min, \[7, 3\], 3)

### md:furthest(min, \[7, 8, 9, 10\], 3, ?E4)

- md:furthest(min, \[7, 8, 9, 10\], 3, 3)

### md:run(min, \[7, 8, 9, 10\], ?F4, ?G4)

No answers.

### md:furthest(min, \[8, 9, 10\], 3, ?H4)

- md:furthest(min, \[8, 9, 10\], 3, 3)

### md:run(min, \[8, 9, 10\], ?I4, ?J4)

No answers.

### md:further(min, 8, 3, ?K4)

- md:further(min, 8, 3, 3)

### md:apply(min, \[8, 3\], ?L4)

- md:apply(min, \[8, 3\], 3)

### md:calculate(min, \[8, 3\], ?M4)

- md:calculate(min, \[8, 3\], 3)

### md:furthest(min, \[9, 10\], 3, ?N4)

- md:furthest(min, \[9, 10\], 3, 3)

### md:run(min, \[9, 10\], ?O4, ?P4)

No answers.

### md:further(min, 9, 3, ?Q4)

- md:further(min, 9, 3, 3)

### md:apply(min, \[9, 3\], ?R4)

- md:apply(min, \[9, 3\], 3)

### md:calculate(min, \[9, 3\], ?S4)

- md:calculate(min, \[9, 3\], 3)

### md:furthest(min, \[10\], 3, ?T4)

- md:furthest(min, \[10\], 3, 3)

### md:run(min, \[10\], ?U4, ?V4)

No answers.

### md:further(min, 10, 3, ?W4)

- md:further(min, 10, 3, 3)

### md:apply(min, \[10, 3\], ?X4)

- md:apply(min, \[10, 3\], 3)

### md:calculate(min, \[10, 3\], ?Y4)

- md:calculate(min, \[10, 3\], 3)

### md:furthest(min, "\[\]", 3, ?Z4)

- md:furthest(min, "\[\]", 3, 3)

### works(\[catalog replica, bank backup\], website)

Yes.

### works(\[catalog replica, bank backup\], app)

Yes.

### works(\[catalog replica\], website)

No.

### works(\[catalog replica, bank primary\], website)

Yes.

### works(\[catalog replica, bank primary\], app)

Yes.

### works(\[bank primary\], website)

No.

### works(\[catalog primary, bank primary\], website)

Yes.

### works(\[catalog primary, bank primary\], app)

Yes.

### works(\[catalog replica, bank primary, bank backup\], website)

Yes.

### works(\[catalog replica, bank primary, bank backup\], app)

Yes.

### works(\[bank primary, bank backup\], website)

No.

### works(\[catalog primary, bank primary, bank backup\], website)

Yes.

### works(\[catalog primary, bank primary, bank backup\], app)

Yes.

### works(\[bank backup\], website)

No.

### works(\[catalog primary, bank backup\], website)

Yes.

### works(\[catalog primary, bank backup\], app)

Yes.

### works(\[catalog primary, catalog replica, bank backup\], website)

Yes.

### works(\[catalog primary, catalog replica, bank backup\], app)

Yes.

### works(\[catalog primary\], website)

No.

### works(\[catalog primary, catalog replica\], website)

No.

### works(\[catalog primary, catalog replica, bank primary\], website)

Yes.

### works(\[catalog primary, catalog replica, bank primary\], app)

Yes.

### works(\[catalog primary, catalog replica, bank primary, bank backup\], website)

Yes.

### works(\[catalog primary, catalog replica, bank primary, bank backup\], app)

Yes.

### check 1 holds(?A5, ?B5)

- check 1 holds(\[catalog replica, bank backup\], 3)

### plan(\[catalog replica, bank backup\], 3)

Yes.

### works(\[catalog replica, bank backup\], checkout service)

Yes.

### md:length(\[catalog replica, bank backup\], ?C5)

- md:length(\[catalog replica, bank backup\], 2)

### md:compare(eq, 2, 2)

Yes.

### md:order(2, 2, ?D5)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?E5)

- md:srl\_compare(2, 2, "=")

### md:count(\[\["\[\]", 0\], \[\[bank backup\], 1\], \[\[bank primary\], 4\], \[\[bank primary, bank backup\], 5\], \[\[catalog primary\], 3\], \[\[catalog primary, bank backup\], 4\], \[\[catalog primary, bank primary\], 7\], \[\[catalog primary, bank primary, bank backup\], 8\], \[\[catalog primary, catalog replica\], 5\], \[\[catalog primary, catalog replica, bank backup\], 6\], \[\[catalog primary, catalog replica, bank primary\], 9\], \[\[catalog primary, catalog replica, bank primary, bank backup\], 10\], \[\[catalog replica\], 2\], \[\[catalog replica, bank backup\], 3\], \[\[catalog replica, bank primary\], 6\], \[\[catalog replica, bank primary, bank backup\], 7\]\], ?F5)

- md:count(\[\["\[\]", 0\], \[\[bank backup\], 1\], \[\[bank primary\], 4\], \[\[bank primary, bank backup\], 5\], \[\[catalog primary\], 3\], \[\[catalog primary, bank backup\], 4\], \[\[catalog primary, bank primary\], 7\], \[\[catalog primary, bank primary, bank backup\], 8\], \[\[catalog primary, catalog replica\], 5\], \[\[catalog primary, catalog replica, bank backup\], 6\], \[\[catalog primary, catalog replica, bank primary\], 9\], \[\[catalog primary, catalog replica, bank primary, bank backup\], 10\], \[\[catalog replica\], 2\], \[\[catalog replica, bank backup\], 3\], \[\[catalog replica, bank primary\], 6\], \[\[catalog replica, bank primary, bank backup\], 7\]\], 16)

### md:compare(eq, 16, 16)

Yes.

### md:order(16, 16, ?G5)

- md:order(16, 16, "=")

### md:srl\_compare(16, 16, ?H5)

- md:srl\_compare(16, 16, "=")

### check 1 fails(?I5, ?J5)

No answers.

### check 1 holds(\[catalog replica, bank backup\], 3)

Yes.

### check 2 holds(?K5)

- check 2 holds(payment service)
- check 2 holds(checkout service)
- check 2 holds(website)
- check 2 holds(app)

### works(\[catalog primary, catalog replica, bank primary, bank backup\], payment service)

Yes.

### works(\[catalog primary, catalog replica, bank primary, bank backup\], checkout service)

Yes.

### check 2 fails(?L5)

No answers.

### check 2 holds(payment service)

Yes.

### check 2 holds(checkout service)

Yes.

### check 2 holds(website)

Yes.

### check 2 holds(app)

Yes.

### best(\[catalog replica, bank backup\], 3)

Yes.

### broken(website)

Yes.

### broken(app)

Yes.

### broken(risk check)

No.

### restores(\[catalog primary, bank primary\], 7)

Yes.

### restores(\[catalog primary, catalog replica\], 5)

No.

### md:furthest(min, \[4, 6, 6, 7, 7, 8, 9, 10\], 3, 3)

Yes.

### md:furthest(min, \[6, 6, 7, 7, 8, 9, 10\], 3, 3)

Yes.

### md:furthest(min, \[6, 7, 7, 8, 9, 10\], 3, 3)

Yes.

### md:furthest(min, \[7, 7, 8, 9, 10\], 3, 3)

Yes.

### md:furthest(min, \[7, 8, 9, 10\], 3, 3)

Yes.

### md:furthest(min, \[8, 9, 10\], 3, 3)

Yes.

### md:furthest(min, \[9, 10\], 3, 3)

Yes.

### md:furthest(min, \[10\], 3, 3)

Yes.

### md:furthest(min, "\[\]", 3, 3)

Yes.
