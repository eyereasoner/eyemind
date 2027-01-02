# Proof in Logic Markdown

## Answers

### judgment(?day, ?judgment)

- judgment(2026-01-31, no findings)
- judgment(2026-02-10, first support)
- judgment(2026-03-10, mixed)
- judgment(2026-04-10, support that was repeated)

### used(?day, ?report, ?study, ?finding)

- used(2026-02-10, first report, pilot, cooler)
- used(2026-03-10, first report, pilot, cooler)
- used(2026-03-10, second report, replication, unclear)
- used(2026-04-10, first report, pilot, cooler)
- used(2026-04-10, corrected report, replication, cooler)

## Check results

### review(?day)

- [x] review(2026-01-31)
- [x] review(2026-02-10)
- [x] review(2026-03-10)
- [x] review(2026-04-10)

### used(?day, ?report, ?study, ?finding)

- [x] used(2026-02-10, first report, pilot, cooler)
- [x] used(2026-03-10, first report, pilot, cooler)
- [x] used(2026-03-10, second report, replication, unclear)
- [x] used(2026-04-10, first report, pilot, cooler)
- [x] used(2026-04-10, corrected report, replication, cooler)

## Steps

### question 1(2026-01-31, no findings)

Clause 18, line 78:

?day = 2026-01-31, ?judgment = no findings

- judgment(2026-01-31, no findings)

### judgment(2026-01-31, no findings)

Clause 13, line 47:

?day = 2026-01-31

- studies(2026-01-31, cooler, 0)
- studies(2026-01-31, unclear, 0)

### studies(2026-01-31, cooler, 0)

Clause 12, line 41:

?day = 2026-01-31, ?finding = cooler, ?report = ?A, ?study = ?B, `List0` = "\[\]", ?number = 0

- review(2026-01-31)
- finding(cooler)
- every \[?A, ?B\] for used(2026-01-31, ?A, ?B, cooler): \[\]
- 0 = count(\[\])

### studies(2026-01-31, unclear, 0)

Clause 12, line 41:

?day = 2026-01-31, ?finding = unclear, ?report = ?A, ?study = ?B, `List0` = "\[\]", ?number = 0

- review(2026-01-31)
- finding(unclear)
- every \[?A, ?B\] for used(2026-01-31, ?A, ?B, unclear): \[\]
- 0 = count(\[\])

### question 1(2026-02-10, first support)

Clause 18, line 78:

?day = 2026-02-10, ?judgment = first support

- judgment(2026-02-10, first support)

### judgment(2026-02-10, first support)

Clause 15, line 58:

?day = 2026-02-10

- studies(2026-02-10, cooler, 1)
- studies(2026-02-10, unclear, 0)

### studies(2026-02-10, cooler, 1)

Clause 12, line 41:

?day = 2026-02-10, ?finding = cooler, ?report = ?A, ?study = ?B, `List0` = \[\[first report, pilot\]\], ?number = 1

- review(2026-02-10)
- finding(cooler)
- every \[?A, ?B\] for used(2026-02-10, ?A, ?B, cooler): \[\[first report, pilot\]\]
- 1 = count(\[\[first report, pilot\]\])

### studies(2026-02-10, unclear, 0)

Clause 12, line 41:

?day = 2026-02-10, ?finding = unclear, ?report = ?A, ?study = ?B, `List0` = "\[\]", ?number = 0

- review(2026-02-10)
- finding(unclear)
- every \[?A, ?B\] for used(2026-02-10, ?A, ?B, unclear): \[\]
- 0 = count(\[\])

### question 1(2026-03-10, mixed)

Clause 18, line 78:

?day = 2026-03-10, ?judgment = mixed

- judgment(2026-03-10, mixed)

### judgment(2026-03-10, mixed)

Clause 16, line 63:

?day = 2026-03-10, ?yes = 1, ?number = 1

- studies(2026-03-10, cooler, 1)
- studies(2026-03-10, unclear, 1)
- ?yes must be a number or a date
- 1 \> 0
- ?number must be a number or a date
- 1 \> 0

### studies(2026-03-10, cooler, 1)

Clause 12, line 41:

?day = 2026-03-10, ?finding = cooler, ?report = ?A, ?study = ?B, `List0` = \[\[first report, pilot\]\], ?number = 1

- review(2026-03-10)
- finding(cooler)
- every \[?A, ?B\] for used(2026-03-10, ?A, ?B, cooler): \[\[first report, pilot\]\]
- 1 = count(\[\[first report, pilot\]\])

### studies(2026-03-10, unclear, 1)

Clause 12, line 41:

?day = 2026-03-10, ?finding = unclear, ?report = ?A, ?study = ?B, `List0` = \[\[second report, replication\]\], ?number = 1

- review(2026-03-10)
- finding(unclear)
- every \[?A, ?B\] for used(2026-03-10, ?A, ?B, unclear): \[\[second report, replication\]\]
- 1 = count(\[\[second report, replication\]\])

### question 1(2026-04-10, support that was repeated)

Clause 18, line 78:

?day = 2026-04-10, ?judgment = support that was repeated

- judgment(2026-04-10, support that was repeated)

### judgment(2026-04-10, support that was repeated)

Clause 17, line 70:

?day = 2026-04-10, ?yes = 2

- studies(2026-04-10, cooler, 2)
- studies(2026-04-10, unclear, 0)
- ?yes must be a number or a date
- 2 \>= 2

### studies(2026-04-10, cooler, 2)

Clause 12, line 41:

?day = 2026-04-10, ?finding = cooler, ?report = ?A, ?study = ?B, `List0` = \[\[corrected report, replication\], \[first report, pilot\]\], ?number = 2

- review(2026-04-10)
- finding(cooler)
- every \[?A, ?B\] for used(2026-04-10, ?A, ?B, cooler): \[\[corrected report, replication\], \[first report, pilot\]\]
- 2 = count(\[\[corrected report, replication\], \[first report, pilot\]\])

### studies(2026-04-10, unclear, 0)

Clause 12, line 41:

?day = 2026-04-10, ?finding = unclear, ?report = ?A, ?study = ?B, `List0` = "\[\]", ?number = 0

- review(2026-04-10)
- finding(unclear)
- every \[?A, ?B\] for used(2026-04-10, ?A, ?B, unclear): \[\]
- 0 = count(\[\])

### used(2026-02-10, first report, pilot, cooler)

Clause 11, line 34:

?day = 2026-02-10, ?report = first report, ?study = pilot, ?finding = cooler, ?date = 2026-02-10

- review(2026-02-10)
- report(first report, pilot, cooler, 2026-02-10)
- ?date must be a number or a date
- ?day must be a number or a date
- 2026-02-10 \<= 2026-02-10
- not newer(first report, 2026-02-10)

### used(2026-03-10, first report, pilot, cooler)

Clause 11, line 34:

?day = 2026-03-10, ?report = first report, ?study = pilot, ?finding = cooler, ?date = 2026-02-10

- review(2026-03-10)
- report(first report, pilot, cooler, 2026-02-10)
- ?date must be a number or a date
- ?day must be a number or a date
- 2026-02-10 \<= 2026-03-10
- not newer(first report, 2026-03-10)

### used(2026-03-10, second report, replication, unclear)

Clause 11, line 34:

?day = 2026-03-10, ?report = second report, ?study = replication, ?finding = unclear, ?date = 2026-03-10

- review(2026-03-10)
- report(second report, replication, unclear, 2026-03-10)
- ?date must be a number or a date
- ?day must be a number or a date
- 2026-03-10 \<= 2026-03-10
- not newer(second report, 2026-03-10)

### used(2026-04-10, first report, pilot, cooler)

Clause 11, line 34:

?day = 2026-04-10, ?report = first report, ?study = pilot, ?finding = cooler, ?date = 2026-02-10

- review(2026-04-10)
- report(first report, pilot, cooler, 2026-02-10)
- ?date must be a number or a date
- ?day must be a number or a date
- 2026-02-10 \<= 2026-04-10
- not newer(first report, 2026-04-10)

### used(2026-04-10, corrected report, replication, cooler)

Clause 11, line 34:

?day = 2026-04-10, ?report = corrected report, ?study = replication, ?finding = cooler, ?date = 2026-04-10

- review(2026-04-10)
- report(corrected report, replication, cooler, 2026-04-10)
- ?date must be a number or a date
- ?day must be a number or a date
- 2026-04-10 \<= 2026-04-10
- not newer(corrected report, 2026-04-10)

### newer(second report, 2026-04-10)

Clause 10, line 26:

?report = second report, ?study = replication, ?finding = unclear, ?date = 2026-03-10, ?other = corrected report, ?result = cooler, ?later = 2026-04-10, ?day = 2026-04-10

- report(second report, replication, unclear, 2026-03-10)
- report(corrected report, replication, cooler, 2026-04-10)
- review(2026-04-10)
- ?later must be a number or a date
- ?date must be a number or a date
- 2026-04-10 \> 2026-03-10
- ?later must be a number or a date
- ?day must be a number or a date
- 2026-04-10 \<= 2026-04-10

### question 2(2026-02-10, first report, pilot, cooler)

Clause 20, line 79:

?day = 2026-02-10, ?report = first report, ?study = pilot, ?finding = cooler

- used(2026-02-10, first report, pilot, cooler)

### question 2(2026-03-10, first report, pilot, cooler)

Clause 20, line 79:

?day = 2026-03-10, ?report = first report, ?study = pilot, ?finding = cooler

- used(2026-03-10, first report, pilot, cooler)

### question 2(2026-03-10, second report, replication, unclear)

Clause 20, line 79:

?day = 2026-03-10, ?report = second report, ?study = replication, ?finding = unclear

- used(2026-03-10, second report, replication, unclear)

### question 2(2026-04-10, first report, pilot, cooler)

Clause 20, line 79:

?day = 2026-04-10, ?report = first report, ?study = pilot, ?finding = cooler

- used(2026-04-10, first report, pilot, cooler)

### question 2(2026-04-10, corrected report, replication, cooler)

Clause 20, line 79:

?day = 2026-04-10, ?report = corrected report, ?study = replication, ?finding = cooler

- used(2026-04-10, corrected report, replication, cooler)

### check 1 holds(2026-01-31)

Clause 22, line 85:

?day = 2026-01-31, ?any = ?C, `List0` = \[no findings\], `Total0` = 1

- review(2026-01-31)
- every ?C for judgment(2026-01-31, ?C): \[no findings\]
- 1 = count(\[no findings\])
- 1 = 1

### check 1 holds(2026-02-10)

Clause 22, line 85:

?day = 2026-02-10, ?any = ?C, `List0` = \[first support\], `Total0` = 1

- review(2026-02-10)
- every ?C for judgment(2026-02-10, ?C): \[first support\]
- 1 = count(\[first support\])
- 1 = 1

### check 1 holds(2026-03-10)

Clause 22, line 85:

?day = 2026-03-10, ?any = ?C, `List0` = \[mixed\], `Total0` = 1

- review(2026-03-10)
- every ?C for judgment(2026-03-10, ?C): \[mixed\]
- 1 = count(\[mixed\])
- 1 = 1

### check 1 holds(2026-04-10)

Clause 22, line 85:

?day = 2026-04-10, ?any = ?C, `List0` = \[support that was repeated\], `Total0` = 1

- review(2026-04-10)
- every ?C for judgment(2026-04-10, ?C): \[support that was repeated\]
- 1 = count(\[support that was repeated\])
- 1 = 1

### check 2 holds(2026-02-10, first report, pilot, cooler)

Clause 26, line 91:

?day = 2026-02-10, ?report = first report, ?study = pilot, ?finding = cooler, ?date = 2026-02-10, ?any = ?D, ?some = ?E, `List0` = \[\[first report, cooler\]\], `Total0` = 1

- used(2026-02-10, first report, pilot, cooler)
- report(first report, pilot, cooler, 2026-02-10)
- ?date must be a number or a date
- ?day must be a number or a date
- 2026-02-10 \<= 2026-02-10
- every \[?D, ?E\] for used(2026-02-10, ?D, pilot, ?E): \[\[first report, cooler\]\]
- 1 = count(\[\[first report, cooler\]\])
- 1 = 1

### check 2 holds(2026-03-10, first report, pilot, cooler)

Clause 26, line 91:

?day = 2026-03-10, ?report = first report, ?study = pilot, ?finding = cooler, ?date = 2026-02-10, ?any = ?D, ?some = ?E, `List0` = \[\[first report, cooler\]\], `Total0` = 1

- used(2026-03-10, first report, pilot, cooler)
- report(first report, pilot, cooler, 2026-02-10)
- ?date must be a number or a date
- ?day must be a number or a date
- 2026-02-10 \<= 2026-03-10
- every \[?D, ?E\] for used(2026-03-10, ?D, pilot, ?E): \[\[first report, cooler\]\]
- 1 = count(\[\[first report, cooler\]\])
- 1 = 1

### check 2 holds(2026-03-10, second report, replication, unclear)

Clause 26, line 91:

?day = 2026-03-10, ?report = second report, ?study = replication, ?finding = unclear, ?date = 2026-03-10, ?any = ?D, ?some = ?E, `List0` = \[\[second report, unclear\]\], `Total0` = 1

- used(2026-03-10, second report, replication, unclear)
- report(second report, replication, unclear, 2026-03-10)
- ?date must be a number or a date
- ?day must be a number or a date
- 2026-03-10 \<= 2026-03-10
- every \[?D, ?E\] for used(2026-03-10, ?D, replication, ?E): \[\[second report, unclear\]\]
- 1 = count(\[\[second report, unclear\]\])
- 1 = 1

### check 2 holds(2026-04-10, first report, pilot, cooler)

Clause 26, line 91:

?day = 2026-04-10, ?report = first report, ?study = pilot, ?finding = cooler, ?date = 2026-02-10, ?any = ?D, ?some = ?E, `List0` = \[\[first report, cooler\]\], `Total0` = 1

- used(2026-04-10, first report, pilot, cooler)
- report(first report, pilot, cooler, 2026-02-10)
- ?date must be a number or a date
- ?day must be a number or a date
- 2026-02-10 \<= 2026-04-10
- every \[?D, ?E\] for used(2026-04-10, ?D, pilot, ?E): \[\[first report, cooler\]\]
- 1 = count(\[\[first report, cooler\]\])
- 1 = 1

### check 2 holds(2026-04-10, corrected report, replication, cooler)

Clause 26, line 91:

?day = 2026-04-10, ?report = corrected report, ?study = replication, ?finding = cooler, ?date = 2026-04-10, ?any = ?D, ?some = ?E, `List0` = \[\[corrected report, cooler\]\], `Total0` = 1

- used(2026-04-10, corrected report, replication, cooler)
- report(corrected report, replication, cooler, 2026-04-10)
- ?date must be a number or a date
- ?day must be a number or a date
- 2026-04-10 \<= 2026-04-10
- every \[?D, ?E\] for used(2026-04-10, ?D, replication, ?E): \[\[corrected report, cooler\]\]
- 1 = count(\[\[corrected report, cooler\]\])
- 1 = 1

## Derived facts

### question 1(?F, ?G)

- question 1(2026-01-31, no findings)
- question 1(2026-02-10, first support)
- question 1(2026-03-10, mixed)
- question 1(2026-04-10, support that was repeated)

### judgment(?F, ?G)

- judgment(2026-01-31, no findings)
- judgment(2026-02-10, first support)
- judgment(2026-03-10, mixed)
- judgment(2026-04-10, support that was repeated)

### studies(?F, ?G, ?H)

- studies(2026-01-31, cooler, 0)
- studies(2026-01-31, unclear, 0)
- studies(2026-02-10, cooler, 1)
- studies(2026-02-10, unclear, 0)
- studies(2026-03-10, cooler, 1)
- studies(2026-03-10, unclear, 1)
- studies(2026-04-10, cooler, 2)
- studies(2026-04-10, unclear, 0)

### used(?F, ?G, ?H, ?I)

- used(2026-02-10, first report, pilot, cooler)
- used(2026-03-10, first report, pilot, cooler)
- used(2026-03-10, second report, replication, unclear)
- used(2026-04-10, first report, pilot, cooler)
- used(2026-04-10, corrected report, replication, cooler)

### newer(?F, ?G)

- newer(second report, 2026-04-10)

### question 2(?F, ?G, ?H, ?I)

- question 2(2026-02-10, first report, pilot, cooler)
- question 2(2026-03-10, first report, pilot, cooler)
- question 2(2026-03-10, second report, replication, unclear)
- question 2(2026-04-10, first report, pilot, cooler)
- question 2(2026-04-10, corrected report, replication, cooler)

### check 1 holds(?F)

- check 1 holds(2026-01-31)
- check 1 holds(2026-02-10)
- check 1 holds(2026-03-10)
- check 1 holds(2026-04-10)

### check 1 fails(?F)

No answers.

### check 2 holds(?F, ?G, ?H, ?I)

- check 2 holds(2026-02-10, first report, pilot, cooler)
- check 2 holds(2026-03-10, first report, pilot, cooler)
- check 2 holds(2026-03-10, second report, replication, unclear)
- check 2 holds(2026-04-10, first report, pilot, cooler)
- check 2 holds(2026-04-10, corrected report, replication, cooler)

### check 2 fails(?F, ?G, ?H, ?I)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(2026-01-31, no findings)
- question 1(2026-02-10, first support)
- question 1(2026-03-10, mixed)
- question 1(2026-04-10, support that was repeated)

### judgment(?C, ?D)

- judgment(2026-01-31, no findings)
- judgment(2026-02-10, first support)
- judgment(2026-03-10, mixed)
- judgment(2026-04-10, support that was repeated)

### studies(?E, cooler, 0)

- studies(2026-01-31, cooler, 0)

### studies(2026-01-31, unclear, 0)

Yes.

### studies(2026-01-31, unclear, ?F)

- studies(2026-01-31, unclear, 0)

### md:ordered(0)

Yes.

### md:number(0)

Yes.

### md:compare(gt, 0, 0)

No.

### md:order(0, 0, ?G)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?H)

- md:srl\_compare(0, 0, "=")

### studies(?I, cooler, 1)

- studies(2026-02-10, cooler, 1)
- studies(2026-03-10, cooler, 1)

### studies(2026-02-10, unclear, 0)

Yes.

### studies(2026-03-10, unclear, 0)

No.

### studies(?J, cooler, ?K)

- studies(2026-01-31, cooler, 0)
- studies(2026-02-10, cooler, 1)
- studies(2026-03-10, cooler, 1)
- studies(2026-04-10, cooler, 2)

### studies(2026-02-10, unclear, ?L)

- studies(2026-02-10, unclear, 0)

### md:ordered(1)

Yes.

### md:number(1)

Yes.

### md:compare(gt, 1, 0)

Yes.

### md:order(1, 0, ?M)

- md:order(1, 0, "\>")

### md:srl\_compare(1, 0, ?N)

- md:srl\_compare(1, 0, "\>")

### studies(2026-03-10, unclear, ?L)

- studies(2026-03-10, unclear, 1)

### studies(2026-04-10, unclear, ?L)

- studies(2026-04-10, unclear, 0)

### md:ordered(2)

Yes.

### md:number(2)

Yes.

### md:compare(gt, 2, 0)

Yes.

### md:order(2, 0, ?O)

- md:order(2, 0, "\>")

### md:srl\_compare(2, 0, ?P)

- md:srl\_compare(2, 0, "\>")

### md:compare(ge, 0, 2)

No.

### md:order(0, 2, ?Q)

- md:order(0, 2, "\<")

### md:srl\_compare(0, 2, ?R)

- md:srl\_compare(0, 2, "\<")

### md:compare(ge, 1, 2)

No.

### md:order(1, 2, ?S)

- md:order(1, 2, "\<")

### md:srl\_compare(1, 2, ?T)

- md:srl\_compare(1, 2, "\<")

### studies(2026-04-10, unclear, 0)

Yes.

### md:compare(ge, 2, 2)

Yes.

### md:order(2, 2, ?U)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?V)

- md:srl\_compare(2, 2, "=")

### used(2026-01-31, ?W, ?X, cooler)

No answers.

### md:count("\[\]", ?Y)

- md:count("\[\]", 0)

### used(2026-01-31, ?W, ?X, unclear)

No answers.

### used(2026-02-10, ?W, ?X, cooler)

- used(2026-02-10, first report, pilot, cooler)

### md:count(\[\[first report, pilot\]\], ?Y)

- md:count(\[\[first report, pilot\]\], 1)

### used(2026-02-10, ?W, ?X, unclear)

No answers.

### used(2026-03-10, ?W, ?X, cooler)

- used(2026-03-10, first report, pilot, cooler)

### used(2026-03-10, ?W, ?X, unclear)

- used(2026-03-10, second report, replication, unclear)

### md:count(\[\[second report, replication\]\], ?Y)

- md:count(\[\[second report, replication\]\], 1)

### used(2026-04-10, ?W, ?X, cooler)

- used(2026-04-10, first report, pilot, cooler)
- used(2026-04-10, corrected report, replication, cooler)

### md:count(\[\[corrected report, replication\], \[first report, pilot\]\], ?Y)

- md:count(\[\[corrected report, replication\], \[first report, pilot\]\], 2)

### used(2026-04-10, ?W, ?X, unclear)

No answers.

### md:ordered(2026-02-10)

Yes.

### md:number(2026-02-10)

No.

### md:ordered(2026-01-31)

Yes.

### md:number(2026-01-31)

No.

### md:compare(le, 2026-02-10, 2026-01-31)

No.

### md:order(2026-02-10, 2026-01-31, ?Z)

- md:order(2026-02-10, 2026-01-31, "\>")

### md:srl\_compare(20260210, 20260131, ?A1)

- md:srl\_compare(20260210, 20260131, "\>")

### md:ordered(2026-03-10)

Yes.

### md:number(2026-03-10)

No.

### md:compare(le, 2026-03-10, 2026-01-31)

No.

### md:order(2026-03-10, 2026-01-31, ?B1)

- md:order(2026-03-10, 2026-01-31, "\>")

### md:srl\_compare(20260310, 20260131, ?C1)

- md:srl\_compare(20260310, 20260131, "\>")

### md:ordered(2026-04-10)

Yes.

### md:number(2026-04-10)

No.

### md:compare(le, 2026-04-10, 2026-01-31)

No.

### md:order(2026-04-10, 2026-01-31, ?D1)

- md:order(2026-04-10, 2026-01-31, "\>")

### md:srl\_compare(20260410, 20260131, ?E1)

- md:srl\_compare(20260410, 20260131, "\>")

### md:compare(le, 2026-02-10, 2026-02-10)

Yes.

### md:order(2026-02-10, 2026-02-10, ?F1)

- md:order(2026-02-10, 2026-02-10, "=")

### md:srl\_compare(20260210, 20260210, ?G1)

- md:srl\_compare(20260210, 20260210, "=")

### newer(first report, 2026-02-10)

No.

### md:compare(le, 2026-03-10, 2026-02-10)

No.

### md:order(2026-03-10, 2026-02-10, ?H1)

- md:order(2026-03-10, 2026-02-10, "\>")

### md:srl\_compare(20260310, 20260210, ?I1)

- md:srl\_compare(20260310, 20260210, "\>")

### md:compare(le, 2026-04-10, 2026-02-10)

No.

### md:order(2026-04-10, 2026-02-10, ?J1)

- md:order(2026-04-10, 2026-02-10, "\>")

### md:srl\_compare(20260410, 20260210, ?K1)

- md:srl\_compare(20260410, 20260210, "\>")

### md:compare(le, 2026-02-10, 2026-03-10)

Yes.

### md:order(2026-02-10, 2026-03-10, ?L1)

- md:order(2026-02-10, 2026-03-10, "\<")

### md:srl\_compare(20260210, 20260310, ?M1)

- md:srl\_compare(20260210, 20260310, "\<")

### newer(first report, 2026-03-10)

No.

### md:compare(le, 2026-03-10, 2026-03-10)

Yes.

### md:order(2026-03-10, 2026-03-10, ?N1)

- md:order(2026-03-10, 2026-03-10, "=")

### md:srl\_compare(20260310, 20260310, ?O1)

- md:srl\_compare(20260310, 20260310, "=")

### newer(second report, 2026-03-10)

No.

### md:compare(le, 2026-04-10, 2026-03-10)

No.

### md:order(2026-04-10, 2026-03-10, ?P1)

- md:order(2026-04-10, 2026-03-10, "\>")

### md:srl\_compare(20260410, 20260310, ?Q1)

- md:srl\_compare(20260410, 20260310, "\>")

### md:compare(le, 2026-02-10, 2026-04-10)

Yes.

### md:order(2026-02-10, 2026-04-10, ?R1)

- md:order(2026-02-10, 2026-04-10, "\<")

### md:srl\_compare(20260210, 20260410, ?S1)

- md:srl\_compare(20260210, 20260410, "\<")

### newer(first report, 2026-04-10)

No.

### md:compare(le, 2026-03-10, 2026-04-10)

Yes.

### md:order(2026-03-10, 2026-04-10, ?T1)

- md:order(2026-03-10, 2026-04-10, "\<")

### md:srl\_compare(20260310, 20260410, ?U1)

- md:srl\_compare(20260310, 20260410, "\<")

### newer(second report, 2026-04-10)

Yes.

### md:compare(le, 2026-04-10, 2026-04-10)

Yes.

### md:order(2026-04-10, 2026-04-10, ?V1)

- md:order(2026-04-10, 2026-04-10, "=")

### md:srl\_compare(20260410, 20260410, ?W1)

- md:srl\_compare(20260410, 20260410, "=")

### newer(corrected report, 2026-04-10)

No.

### md:compare(gt, 2026-02-10, 2026-02-10)

No.

### md:compare(gt, 2026-03-10, 2026-03-10)

No.

### md:compare(gt, 2026-04-10, 2026-03-10)

Yes.

### md:compare(gt, 2026-03-10, 2026-04-10)

No.

### md:compare(gt, 2026-04-10, 2026-04-10)

No.

### question 2(?X1, ?Y1, ?Z1, ?A2)

- question 2(2026-02-10, first report, pilot, cooler)
- question 2(2026-03-10, first report, pilot, cooler)
- question 2(2026-03-10, second report, replication, unclear)
- question 2(2026-04-10, first report, pilot, cooler)
- question 2(2026-04-10, corrected report, replication, cooler)

### used(?B2, ?C2, ?D2, ?E2)

- used(2026-02-10, first report, pilot, cooler)
- used(2026-03-10, first report, pilot, cooler)
- used(2026-03-10, second report, replication, unclear)
- used(2026-04-10, first report, pilot, cooler)
- used(2026-04-10, corrected report, replication, cooler)

### check 1 holds(?F2)

- check 1 holds(2026-01-31)
- check 1 holds(2026-02-10)
- check 1 holds(2026-03-10)
- check 1 holds(2026-04-10)

### judgment(2026-01-31, ?G2)

- judgment(2026-01-31, no findings)

### md:count(\[no findings\], ?H2)

- md:count(\[no findings\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?I2)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?J2)

- md:srl\_compare(1, 1, "=")

### judgment(2026-02-10, ?G2)

- judgment(2026-02-10, first support)

### md:count(\[first support\], ?H2)

- md:count(\[first support\], 1)

### judgment(2026-03-10, ?G2)

- judgment(2026-03-10, mixed)

### md:count(\[mixed\], ?H2)

- md:count(\[mixed\], 1)

### judgment(2026-04-10, ?G2)

- judgment(2026-04-10, support that was repeated)

### md:count(\[support that was repeated\], ?H2)

- md:count(\[support that was repeated\], 1)

### check 1 fails(?K2)

No answers.

### check 1 holds(2026-01-31)

Yes.

### check 1 holds(2026-02-10)

Yes.

### check 1 holds(2026-03-10)

Yes.

### check 1 holds(2026-04-10)

Yes.

### check 2 holds(?L2, ?M2, ?N2, ?O2)

- check 2 holds(2026-02-10, first report, pilot, cooler)
- check 2 holds(2026-03-10, first report, pilot, cooler)
- check 2 holds(2026-03-10, second report, replication, unclear)
- check 2 holds(2026-04-10, first report, pilot, cooler)
- check 2 holds(2026-04-10, corrected report, replication, cooler)

### used(2026-02-10, ?P2, pilot, ?Q2)

- used(2026-02-10, first report, pilot, cooler)

### md:count(\[\[first report, cooler\]\], ?R2)

- md:count(\[\[first report, cooler\]\], 1)

### used(2026-03-10, ?P2, pilot, ?Q2)

- used(2026-03-10, first report, pilot, cooler)

### used(2026-03-10, ?P2, replication, ?Q2)

- used(2026-03-10, second report, replication, unclear)

### md:count(\[\[second report, unclear\]\], ?R2)

- md:count(\[\[second report, unclear\]\], 1)

### used(2026-04-10, ?P2, pilot, ?Q2)

- used(2026-04-10, first report, pilot, cooler)

### used(2026-04-10, ?P2, replication, ?Q2)

- used(2026-04-10, corrected report, replication, cooler)

### md:count(\[\[corrected report, cooler\]\], ?R2)

- md:count(\[\[corrected report, cooler\]\], 1)

### check 2 fails(?S2, ?T2, ?U2, ?V2)

No answers.

### check 2 holds(2026-02-10, first report, pilot, cooler)

Yes.

### check 2 holds(2026-03-10, first report, pilot, cooler)

Yes.

### check 2 holds(2026-03-10, second report, replication, unclear)

Yes.

### check 2 holds(2026-04-10, first report, pilot, cooler)

Yes.

### check 2 holds(2026-04-10, corrected report, replication, cooler)

Yes.

### judgment(2026-01-31, no findings)

Yes.

### judgment(2026-02-10, first support)

Yes.

### judgment(2026-03-10, mixed)

Yes.

### judgment(2026-04-10, support that was repeated)

Yes.

### used(2026-04-10, corrected report, replication, cooler)

Yes.

### used(2026-03-10, second report, replication, unclear)

Yes.

### studies(2026-03-10, cooler, 1)

Yes.
