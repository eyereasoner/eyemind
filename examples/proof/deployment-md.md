# Proof in Logic Markdown

## Answers

### exposed(?component, ?weakness)

- exposed(ledger, CVE 1)
- exposed(payments, CVE 1)
- exposed(shop, CVE 1)

### critical(?component)

- critical(ledger)
- critical(payments)
- critical(shop)

### safe(?component)

- safe(logger)

## Check results

### safe(?component)

- [x] safe(logger)

### critical(?component)

- [x] critical(ledger)
- [x] critical(payments)
- [x] critical(shop)

## Steps

### question 1(ledger, CVE 1)

Clause 14, line 50:

?component = ledger, ?weakness = CVE 1

- exposed(ledger, CVE 1)

### exposed(ledger, CVE 1)

Clause 10, line 27:

?component = ledger, ?weakness = CVE 1

- weakness(ledger, CVE 1)

### question 1(payments, CVE 1)

Clause 14, line 50:

?component = payments, ?weakness = CVE 1

- exposed(payments, CVE 1)

### exposed(payments, CVE 1)

Clause 11, line 31:

?component = payments, ?other = ledger, ?weakness = CVE 1

- uses(payments, ledger)
- exposed(ledger, CVE 1)

### question 1(shop, CVE 1)

Clause 14, line 50:

?component = shop, ?weakness = CVE 1

- exposed(shop, CVE 1)

### exposed(shop, CVE 1)

Clause 11, line 31:

?component = shop, ?other = payments, ?weakness = CVE 1

- uses(shop, payments)
- exposed(payments, CVE 1)

### question 2(ledger)

Clause 16, line 51:

?component = ledger

- critical(ledger)

### critical(ledger)

Clause 12, line 36:

?component = ledger, ?weakness = CVE 1, ?severity = 9.8, ?limit = 9

- exposed(ledger, CVE 1)
- severity(CVE 1, 9.8)
- limit(9)
- ?severity must be a number or a date
- ?limit must be a number or a date
- 9.8 \>= 9

### question 2(payments)

Clause 16, line 51:

?component = payments

- critical(payments)

### critical(payments)

Clause 12, line 36:

?component = payments, ?weakness = CVE 1, ?severity = 9.8, ?limit = 9

- exposed(payments, CVE 1)
- severity(CVE 1, 9.8)
- limit(9)
- ?severity must be a number or a date
- ?limit must be a number or a date
- 9.8 \>= 9

### question 2(shop)

Clause 16, line 51:

?component = shop

- critical(shop)

### critical(shop)

Clause 12, line 36:

?component = shop, ?weakness = CVE 1, ?severity = 9.8, ?limit = 9

- exposed(shop, CVE 1)
- severity(CVE 1, 9.8)
- limit(9)
- ?severity must be a number or a date
- ?limit must be a number or a date
- 9.8 \>= 9

### question 3(logger)

Clause 18, line 52:

?component = logger

- safe(logger)

### safe(logger)

Clause 13, line 43:

?component = logger

- component(logger)
- not critical(logger)

### check 1 holds(logger)

Clause 20, line 58:

?component = logger, `List0` = "\[\]", `Total0` = 0, ?a = ?A, `List1` = \[logger\], `Total1` = 1, ?b = ?B, `List2` = \[ledger, payments, shop\], `Total2` = 3, ?c = ?C, `List3` = \[ledger, logger, payments, shop\], `Total3` = 4

- safe(logger)
- every "\[\]" for critical(logger): \[\]
- 0 = count(\[\])
- 0 = 0
- every ?A for safe(?A): \[logger\]
- 1 = count(\[logger\])
- every ?B for critical(?B): \[ledger, payments, shop\]
- 3 = count(\[ledger, payments, shop\])
- every ?C for component(?C): \[ledger, logger, payments, shop\]
- 4 = count(\[ledger, logger, payments, shop\])
- 1 + 3 = 4

### check 2 holds(ledger)

Clause 24, line 63:

?component = ledger, ?s = ?D, ?weakness = ?E, `List0` = \[9.8\], `Total0` = 9.8

- critical(ledger)
- every ?D for exposed(ledger, ?E), severity(?E, ?D), ?s must be a number or a date: \[9.8\]
- 9.8 = max(\[9.8\])
- 9 \<= 9.8

### 9.8 = max(\[9.8\])

Clause 213:

`A` = 9.8, `As` = "\[\]", `V` = 9.8

- md:furthest(max, "\[\]", 9.8, 9.8)

### check 2 holds(payments)

Clause 24, line 63:

?component = payments, ?s = ?D, ?weakness = ?E, `List0` = \[9.8\], `Total0` = 9.8

- critical(payments)
- every ?D for exposed(payments, ?E), severity(?E, ?D), ?s must be a number or a date: \[9.8\]
- 9.8 = max(\[9.8\])
- 9 \<= 9.8

### check 2 holds(shop)

Clause 24, line 63:

?component = shop, ?s = ?D, ?weakness = ?E, `List0` = \[9.8\], `Total0` = 9.8

- critical(shop)
- every ?D for exposed(shop, ?E), severity(?E, ?D), ?s must be a number or a date: \[9.8\]
- 9.8 = max(\[9.8\])
- 9 \<= 9.8

## Derived facts

### question 1(?F, ?G)

- question 1(ledger, CVE 1)
- question 1(payments, CVE 1)
- question 1(shop, CVE 1)

### exposed(?F, ?G)

- exposed(ledger, CVE 1)
- exposed(payments, CVE 1)
- exposed(shop, CVE 1)

### question 2(?F)

- question 2(ledger)
- question 2(payments)
- question 2(shop)

### critical(?F)

- critical(ledger)
- critical(payments)
- critical(shop)

### question 3(?F)

- question 3(logger)

### safe(?F)

- safe(logger)

### check 1 holds(?F)

- check 1 holds(logger)

### check 1 fails(?F)

No answers.

### check 2 holds(?F)

- check 2 holds(ledger)
- check 2 holds(payments)
- check 2 holds(shop)

### check 2 fails(?F)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(ledger, CVE 1)
- question 1(payments, CVE 1)
- question 1(shop, CVE 1)

### exposed(?C, ?D)

- exposed(ledger, CVE 1)
- exposed(payments, CVE 1)
- exposed(shop, CVE 1)

### exposed(payments, ?E)

- exposed(payments, CVE 1)

### exposed(ledger, ?E)

- exposed(ledger, CVE 1)

### question 2(?F)

- question 2(ledger)
- question 2(payments)
- question 2(shop)

### critical(?G)

- critical(ledger)
- critical(payments)
- critical(shop)

### md:ordered(9.8)

Yes.

### md:number(9.8)

Yes.

### md:ordered(9)

Yes.

### md:number(9)

Yes.

### md:compare(ge, 9.8, 9)

Yes.

### md:order(9.8, 9, ?H)

- md:order(9.8, 9, "\>")

### md:srl\_compare(98, 90, ?I)

- md:srl\_compare(98, 90, "\>")

### question 3(?J)

- question 3(logger)

### safe(?K)

- safe(logger)

### critical(shop)

Yes.

### critical(payments)

Yes.

### critical(ledger)

Yes.

### critical(logger)

No.

### check 1 holds(?L)

- check 1 holds(logger)

### md:count("\[\]", ?M)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?N)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?O)

- md:srl\_compare(0, 0, "=")

### md:count(\[logger\], ?P)

- md:count(\[logger\], 1)

### md:count(\[ledger, payments, shop\], ?Q)

- md:count(\[ledger, payments, shop\], 3)

### md:count(\[ledger, logger, payments, shop\], ?R)

- md:count(\[ledger, logger, payments, shop\], 4)

### md:compare(eq, md:native(`add(1, 3)`, \[1, 3\]), 4)

Yes.

### md:eval(md:native(`add(1, 3)`, \[1, 3\]), ?S)

- md:eval(md:native(`add(1, 3)`, \[1, 3\]), 4)

### md:all\_native(\[1, 3\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:order(4, 4, ?T)

- md:order(4, 4, "=")

### md:srl\_compare(4, 4, ?U)

- md:srl\_compare(4, 4, "=")

### check 1 fails(?V)

No answers.

### check 1 holds(logger)

Yes.

### check 2 holds(?W)

- check 2 holds(ledger)
- check 2 holds(payments)
- check 2 holds(shop)

### md:max(\[9.8\], ?X)

- md:max(\[9.8\], 9.8)

### md:compare(le, 9, 9.8)

Yes.

### md:order(9, 9.8, ?Y)

- md:order(9, 9.8, "\<")

### md:srl\_compare(90, 98, ?Z)

- md:srl\_compare(90, 98, "\<")

### exposed(shop, ?A1)

- exposed(shop, CVE 1)

### md:furthest(max, "\[\]", 9.8, ?B1)

- md:furthest(max, "\[\]", 9.8, 9.8)

### check 2 fails(?C1)

No answers.

### check 2 holds(ledger)

Yes.

### check 2 holds(payments)

Yes.

### check 2 holds(shop)

Yes.

### safe(logger)

Yes.

### md:furthest(max, "\[\]", 9.8, 9.8)

Yes.
