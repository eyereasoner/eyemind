# Proof in Logic Markdown

## Answers

### result(now, ?who, ?fee, ?back, ?how)

- result(now, Anna, 600, 1800, money in 14 days)
- result(now, Ben, 1800, 0, money in 14 days)
- result(now, David, 2100, 0, money in 14 days)
- result(now, Chloe, 0, 1500, money in 14 days)
- result(now, Emma, 0, 1200, money in 14 days)
- result(now, Farid, 0, 1600, "a voucher, as agreed")

### refused(?booking, ?why)

- refused(b8, only the person who booked can cancel)
- refused(b7, the trip has begun)

### changed(?who, ?now, ?revision)

- changed(David, \[2100, money in 14 days\], \[0, money in 14 days\])
- changed(Farid, \[0, "a voucher, as agreed"\], \[0, "a voucher for 12 months, and money for what is left"\])

### handled(?rules, ?complaint, ?when)

- handled(now, pool closed, when national law says so)
- handled(revision, pool closed, "a reply in 7 days, and reasons in 60")
- handled(now, no refund, when national law says so)
- handled(revision, no refund, "a reply in 7 days, and reasons in 60")

## Check results

### result(?rules, ?who, ?fee, ?back, ?how)

- [x] result(now, Anna, 600, 1800, money in 14 days)
- [x] result(now, Ben, 1800, 0, money in 14 days)
- [x] result(now, David, 2100, 0, money in 14 days)
- [x] result(revision, Anna, 600, 1800, money in 14 days)
- [x] result(revision, Ben, 1800, 0, money in 14 days)
- [x] result(now, Chloe, 0, 1500, money in 14 days)
- [x] result(revision, Chloe, 0, 1500, money in 14 days)
- [x] result(revision, David, 0, 2100, money in 14 days)
- [x] result(now, Emma, 0, 1200, money in 14 days)
- [x] result(revision, Emma, 0, 1200, money in 14 days)
- [x] result(now, Farid, 0, 1600, "a voucher, as agreed")
- [x] result(revision, Farid, 0, 1600, "a voucher for 12 months, and money for what is left")

### changed(?who, (?fee, ?how), (?new, ?other))

- [x] changed(David, \[2100, money in 14 days\], \[0, money in 14 days\])
- [x] changed(Farid, \[0, "a voucher, as agreed"\], \[0, "a voucher for 12 months, and money for what is left"\])

## Steps

### question 1(Anna, 600, 1800, money in 14 days)

Clause 48, line 137:

?who = Anna, ?fee = 600, ?back = 1800, ?how = money in 14 days

- result(now, Anna, 600, 1800, money in 14 days)

### result(now, Anna, 600, 1800, money in 14 days)

Clause 43, line 100:

?rules = now, ?booking = b1, ?who = Anna, ?days = 90, ?price = 2400, ?from = 60, ?until = 999, ?percent = 25, ?fee = 600, ?back = 1800

- rules(now)
- allowed(b1, Anna, 90, 2400)
- fee(60, 999, 25)
- ?days must be a number or a date
- ?from must be a number or a date
- 90 \>= 60
- ?days must be a number or a date
- ?until must be a number or a date
- 90 \<= 999
- ?price must be a number
- ?percent must be a number
- 600 = 2400 \* 25 / 100
- 1800 = 2400 - 600
- not free(now, b1)

### allowed(b1, Anna, 90, 2400)

Clause 40, line 83:

?who = Anna, ?booking = b1, ?days = 90, ?lead = Anna, ?price = 2400

- cancels(Anna, b1, 90)
- booking(b1, Anna, 2400)
- not stopped(b1)

### question 1(Ben, 1800, 0, money in 14 days)

Clause 48, line 137:

?who = Ben, ?fee = 1800, ?back = 0, ?how = money in 14 days

- result(now, Ben, 1800, 0, money in 14 days)

### result(now, Ben, 1800, 0, money in 14 days)

Clause 43, line 100:

?rules = now, ?booking = b2, ?who = Ben, ?days = 20, ?price = 1800, ?from = 1, ?until = 29, ?percent = 100, ?fee = 1800, ?back = 0

- rules(now)
- allowed(b2, Ben, 20, 1800)
- fee(1, 29, 100)
- ?days must be a number or a date
- ?from must be a number or a date
- 20 \>= 1
- ?days must be a number or a date
- ?until must be a number or a date
- 20 \<= 29
- ?price must be a number
- ?percent must be a number
- 1800 = 1800 \* 100 / 100
- 0 = 1800 - 1800
- not free(now, b2)

### allowed(b2, Ben, 20, 1800)

Clause 40, line 83:

?who = Ben, ?booking = b2, ?days = 20, ?lead = Ben, ?price = 1800

- cancels(Ben, b2, 20)
- booking(b2, Ben, 1800)
- not stopped(b2)

### question 1(David, 2100, 0, money in 14 days)

Clause 48, line 137:

?who = David, ?fee = 2100, ?back = 0, ?how = money in 14 days

- result(now, David, 2100, 0, money in 14 days)

### result(now, David, 2100, 0, money in 14 days)

Clause 43, line 100:

?rules = now, ?booking = b4, ?who = David, ?days = 5, ?price = 2100, ?from = 1, ?until = 29, ?percent = 100, ?fee = 2100, ?back = 0

- rules(now)
- allowed(b4, David, 5, 2100)
- fee(1, 29, 100)
- ?days must be a number or a date
- ?from must be a number or a date
- 5 \>= 1
- ?days must be a number or a date
- ?until must be a number or a date
- 5 \<= 29
- ?price must be a number
- ?percent must be a number
- 2100 = 2100 \* 100 / 100
- 0 = 2100 - 2100
- not free(now, b4)

### allowed(b4, David, 5, 2100)

Clause 40, line 83:

?who = David, ?booking = b4, ?days = 5, ?lead = David, ?price = 2100

- cancels(David, b4, 5)
- booking(b4, David, 2100)
- not stopped(b4)

### question 1(Chloe, 0, 1500, money in 14 days)

Clause 48, line 137:

?who = Chloe, ?fee = 0, ?back = 1500, ?how = money in 14 days

- result(now, Chloe, 0, 1500, money in 14 days)

### result(now, Chloe, 0, 1500, money in 14 days)

Clause 44, line 111:

?booking = b3, ?who = Chloe, ?days = 10, ?price = 1500, ?rules = now

- allowed(b3, Chloe, 10, 1500)
- free(now, b3)
- not took(b3)

### allowed(b3, Chloe, 10, 1500)

Clause 40, line 83:

?who = Chloe, ?booking = b3, ?days = 10, ?lead = Chloe, ?price = 1500

- cancels(Chloe, b3, 10)
- booking(b3, Chloe, 1500)
- not stopped(b3)

### free(now, b3)

Clause 41, line 89:

?booking = b3, ?place = destination, ?what = hurricane, ?rules = now

- trouble(b3, destination, hurricane)
- excuse(now, destination)

### question 1(Emma, 0, 1200, money in 14 days)

Clause 48, line 137:

?who = Emma, ?fee = 0, ?back = 1200, ?how = money in 14 days

- result(now, Emma, 0, 1200, money in 14 days)

### result(now, Emma, 0, 1200, money in 14 days)

Clause 44, line 111:

?booking = b5, ?who = Emma, ?days = 12, ?price = 1200, ?rules = now

- allowed(b5, Emma, 12, 1200)
- free(now, b5)
- not took(b5)

### allowed(b5, Emma, 12, 1200)

Clause 40, line 83:

?who = Emma, ?booking = b5, ?days = 12, ?lead = Emma, ?price = 1200

- cancels(Emma, b5, 12)
- booking(b5, Emma, 1200)
- not stopped(b5)

### free(now, b5)

Clause 41, line 89:

?booking = b5, ?place = destination, ?what = hurricane, ?rules = now

- trouble(b5, destination, hurricane)
- excuse(now, destination)

### question 1(Farid, 0, 1600, "a voucher, as agreed")

Clause 48, line 137:

?who = Farid, ?fee = 0, ?back = 1600, ?how = "a voucher, as agreed"

- result(now, Farid, 0, 1600, "a voucher, as agreed")

### result(now, Farid, 0, 1600, "a voucher, as agreed")

Clause 45, line 117:

?booking = b6, ?who = Farid, ?days = 12, ?price = 1600, ?rules = now, ?terms = "a voucher, as agreed"

- allowed(b6, Farid, 12, 1600)
- free(now, b6)
- took(b6)
- terms(now, "a voucher, as agreed")

### allowed(b6, Farid, 12, 1600)

Clause 40, line 83:

?who = Farid, ?booking = b6, ?days = 12, ?lead = Farid, ?price = 1600

- cancels(Farid, b6, 12)
- booking(b6, Farid, 1600)
- not stopped(b6)

### free(now, b6)

Clause 41, line 89:

?booking = b6, ?place = destination, ?what = hurricane, ?rules = now

- trouble(b6, destination, hurricane)
- excuse(now, destination)

### took(b6)

Clause 42, line 94:

?booking = b6

- voucher(b6, accepted)

### result(revision, Anna, 600, 1800, money in 14 days)

Clause 43, line 100:

?rules = revision, ?booking = b1, ?who = Anna, ?days = 90, ?price = 2400, ?from = 60, ?until = 999, ?percent = 25, ?fee = 600, ?back = 1800

- rules(revision)
- allowed(b1, Anna, 90, 2400)
- fee(60, 999, 25)
- ?days must be a number or a date
- ?from must be a number or a date
- 90 \>= 60
- ?days must be a number or a date
- ?until must be a number or a date
- 90 \<= 999
- ?price must be a number
- ?percent must be a number
- 600 = 2400 \* 25 / 100
- 1800 = 2400 - 600
- not free(revision, b1)

### result(revision, Ben, 1800, 0, money in 14 days)

Clause 43, line 100:

?rules = revision, ?booking = b2, ?who = Ben, ?days = 20, ?price = 1800, ?from = 1, ?until = 29, ?percent = 100, ?fee = 1800, ?back = 0

- rules(revision)
- allowed(b2, Ben, 20, 1800)
- fee(1, 29, 100)
- ?days must be a number or a date
- ?from must be a number or a date
- 20 \>= 1
- ?days must be a number or a date
- ?until must be a number or a date
- 20 \<= 29
- ?price must be a number
- ?percent must be a number
- 1800 = 1800 \* 100 / 100
- 0 = 1800 - 1800
- not free(revision, b2)

### result(revision, Chloe, 0, 1500, money in 14 days)

Clause 44, line 111:

?booking = b3, ?who = Chloe, ?days = 10, ?price = 1500, ?rules = revision

- allowed(b3, Chloe, 10, 1500)
- free(revision, b3)
- not took(b3)

### free(revision, b3)

Clause 41, line 89:

?booking = b3, ?place = destination, ?what = hurricane, ?rules = revision

- trouble(b3, destination, hurricane)
- excuse(revision, destination)

### result(revision, David, 0, 2100, money in 14 days)

Clause 44, line 111:

?booking = b4, ?who = David, ?days = 5, ?price = 2100, ?rules = revision

- allowed(b4, David, 5, 2100)
- free(revision, b4)
- not took(b4)

### free(revision, b4)

Clause 41, line 89:

?booking = b4, ?place = departure, ?what = floods, ?rules = revision

- trouble(b4, departure, floods)
- excuse(revision, departure)

### result(revision, Emma, 0, 1200, money in 14 days)

Clause 44, line 111:

?booking = b5, ?who = Emma, ?days = 12, ?price = 1200, ?rules = revision

- allowed(b5, Emma, 12, 1200)
- free(revision, b5)
- not took(b5)

### free(revision, b5)

Clause 41, line 89:

?booking = b5, ?place = destination, ?what = hurricane, ?rules = revision

- trouble(b5, destination, hurricane)
- excuse(revision, destination)

### result(revision, Farid, 0, 1600, "a voucher for 12 months, and money for what is left")

Clause 45, line 117:

?booking = b6, ?who = Farid, ?days = 12, ?price = 1600, ?rules = revision, ?terms = "a voucher for 12 months, and money for what is left"

- allowed(b6, Farid, 12, 1600)
- free(revision, b6)
- took(b6)
- terms(revision, "a voucher for 12 months, and money for what is left")

### free(revision, b6)

Clause 41, line 89:

?booking = b6, ?place = destination, ?what = hurricane, ?rules = revision

- trouble(b6, destination, hurricane)
- excuse(revision, destination)

### stopped(b8)

Clause 39, line 79:

?booking = b8, ?why = only the person who booked can cancel

- refused(b8, only the person who booked can cancel)

### refused(b8, only the person who booked can cancel)

Clause 37, line 68:

?who = Hugo, ?booking = b8, ?days = 40, ?lead = Ivy, ?price = 1300

- cancels(Hugo, b8, 40)
- booking(b8, Ivy, 1300)
- Hugo \!= Ivy

### stopped(b7)

Clause 39, line 79:

?booking = b7, ?why = the trip has begun

- refused(b7, the trip has begun)

### refused(b7, the trip has begun)

Clause 38, line 74:

?who = Gina, ?booking = b7, ?days = -2

- cancels(Gina, b7, -2)
- ?days must be a number or a date
- -2 \<= 0

### question 2(b8, only the person who booked can cancel)

Clause 50, line 138:

?booking = b8, ?why = only the person who booked can cancel

- refused(b8, only the person who booked can cancel)

### question 2(b7, the trip has begun)

Clause 50, line 138:

?booking = b7, ?why = the trip has begun

- refused(b7, the trip has begun)

### question 3(David, \[2100, money in 14 days\], \[0, money in 14 days\])

Clause 52, line 139:

?who = David, ?now = \[2100, money in 14 days\], ?revision = \[0, money in 14 days\]

- changed(David, \[2100, money in 14 days\], \[0, money in 14 days\])

### changed(David, \[2100, money in 14 days\], \[0, money in 14 days\])

Clause 46, line 124:

?who = David, ?fee = 2100, ?back = 0, ?how = money in 14 days, ?new = 0, ?more = 2100, ?other = money in 14 days

- result(now, David, 2100, 0, money in 14 days)
- result(revision, David, 0, 2100, money in 14 days)
- \[2100, money in 14 days\] \!= \[0, money in 14 days\]

### question 3(Farid, \[0, "a voucher, as agreed"\], \[0, "a voucher for 12 months, and money for what is left"\])

Clause 52, line 139:

?who = Farid, ?now = \[0, "a voucher, as agreed"\], ?revision = \[0, "a voucher for 12 months, and money for what is left"\]

- changed(Farid, \[0, "a voucher, as agreed"\], \[0, "a voucher for 12 months, and money for what is left"\])

### changed(Farid, \[0, "a voucher, as agreed"\], \[0, "a voucher for 12 months, and money for what is left"\])

Clause 46, line 124:

?who = Farid, ?fee = 0, ?back = 1600, ?how = "a voucher, as agreed", ?new = 0, ?more = 1600, ?other = "a voucher for 12 months, and money for what is left"

- result(now, Farid, 0, 1600, "a voucher, as agreed")
- result(revision, Farid, 0, 1600, "a voucher for 12 months, and money for what is left")
- \[0, "a voucher, as agreed"\] \!= \[0, "a voucher for 12 months, and money for what is left"\]

### question 4(now, pool closed, when national law says so)

Clause 54, line 140:

?rules = now, ?complaint = pool closed, ?when = when national law says so

- handled(now, pool closed, when national law says so)

### handled(now, pool closed, when national law says so)

Clause 47, line 130:

?complaint = pool closed, ?rules = now, ?when = when national law says so

- complaint(pool closed)
- answer(now, when national law says so)

### question 4(revision, pool closed, "a reply in 7 days, and reasons in 60")

Clause 54, line 140:

?rules = revision, ?complaint = pool closed, ?when = "a reply in 7 days, and reasons in 60"

- handled(revision, pool closed, "a reply in 7 days, and reasons in 60")

### handled(revision, pool closed, "a reply in 7 days, and reasons in 60")

Clause 47, line 130:

?complaint = pool closed, ?rules = revision, ?when = "a reply in 7 days, and reasons in 60"

- complaint(pool closed)
- answer(revision, "a reply in 7 days, and reasons in 60")

### question 4(now, no refund, when national law says so)

Clause 54, line 140:

?rules = now, ?complaint = no refund, ?when = when national law says so

- handled(now, no refund, when national law says so)

### handled(now, no refund, when national law says so)

Clause 47, line 130:

?complaint = no refund, ?rules = now, ?when = when national law says so

- complaint(no refund)
- answer(now, when national law says so)

### question 4(revision, no refund, "a reply in 7 days, and reasons in 60")

Clause 54, line 140:

?rules = revision, ?complaint = no refund, ?when = "a reply in 7 days, and reasons in 60"

- handled(revision, no refund, "a reply in 7 days, and reasons in 60")

### handled(revision, no refund, "a reply in 7 days, and reasons in 60")

Clause 47, line 130:

?complaint = no refund, ?rules = revision, ?when = "a reply in 7 days, and reasons in 60"

- complaint(no refund)
- answer(revision, "a reply in 7 days, and reasons in 60")

### check 1 holds(now, Anna, 600, 1800, money in 14 days)

Clause 56, line 146:

?rules = now, ?who = Anna, ?fee = 600, ?back = 1800, ?how = money in 14 days, ?booking = b1, ?price = 2400, ?any = ?A, ?some = ?B, ?way = ?C, `List0` = \[\[600, 1800, money in 14 days\]\], `Total0` = 1, ?why = ?D, `List1` = "\[\]", `Total1` = 0

- result(now, Anna, 600, 1800, money in 14 days)
- booking(b1, Anna, 2400)
- ?fee must be a number
- ?back must be a number
- ?price must be a number
- 600 + 1800 = 2400
- 600 \>= 0
- every \[?A, ?B, ?C\] for result(now, Anna, ?A, ?B, ?C): \[\[600, 1800, money in 14 days\]\]
- 1 = count(\[\[600, 1800, money in 14 days\]\])
- 1 = 1
- every ?D for refused(b1, ?D): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(now, Ben, 1800, 0, money in 14 days)

Clause 56, line 146:

?rules = now, ?who = Ben, ?fee = 1800, ?back = 0, ?how = money in 14 days, ?booking = b2, ?price = 1800, ?any = ?A, ?some = ?B, ?way = ?C, `List0` = \[\[1800, 0, money in 14 days\]\], `Total0` = 1, ?why = ?D, `List1` = "\[\]", `Total1` = 0

- result(now, Ben, 1800, 0, money in 14 days)
- booking(b2, Ben, 1800)
- ?fee must be a number
- ?back must be a number
- ?price must be a number
- 1800 + 0 = 1800
- 1800 \>= 0
- every \[?A, ?B, ?C\] for result(now, Ben, ?A, ?B, ?C): \[\[1800, 0, money in 14 days\]\]
- 1 = count(\[\[1800, 0, money in 14 days\]\])
- 1 = 1
- every ?D for refused(b2, ?D): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(now, David, 2100, 0, money in 14 days)

Clause 56, line 146:

?rules = now, ?who = David, ?fee = 2100, ?back = 0, ?how = money in 14 days, ?booking = b4, ?price = 2100, ?any = ?A, ?some = ?B, ?way = ?C, `List0` = \[\[2100, 0, money in 14 days\]\], `Total0` = 1, ?why = ?D, `List1` = "\[\]", `Total1` = 0

- result(now, David, 2100, 0, money in 14 days)
- booking(b4, David, 2100)
- ?fee must be a number
- ?back must be a number
- ?price must be a number
- 2100 + 0 = 2100
- 2100 \>= 0
- every \[?A, ?B, ?C\] for result(now, David, ?A, ?B, ?C): \[\[2100, 0, money in 14 days\]\]
- 1 = count(\[\[2100, 0, money in 14 days\]\])
- 1 = 1
- every ?D for refused(b4, ?D): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(revision, Anna, 600, 1800, money in 14 days)

Clause 56, line 146:

?rules = revision, ?who = Anna, ?fee = 600, ?back = 1800, ?how = money in 14 days, ?booking = b1, ?price = 2400, ?any = ?A, ?some = ?B, ?way = ?C, `List0` = \[\[600, 1800, money in 14 days\]\], `Total0` = 1, ?why = ?D, `List1` = "\[\]", `Total1` = 0

- result(revision, Anna, 600, 1800, money in 14 days)
- booking(b1, Anna, 2400)
- ?fee must be a number
- ?back must be a number
- ?price must be a number
- 600 + 1800 = 2400
- 600 \>= 0
- every \[?A, ?B, ?C\] for result(revision, Anna, ?A, ?B, ?C): \[\[600, 1800, money in 14 days\]\]
- 1 = count(\[\[600, 1800, money in 14 days\]\])
- 1 = 1
- every ?D for refused(b1, ?D): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(revision, Ben, 1800, 0, money in 14 days)

Clause 56, line 146:

?rules = revision, ?who = Ben, ?fee = 1800, ?back = 0, ?how = money in 14 days, ?booking = b2, ?price = 1800, ?any = ?A, ?some = ?B, ?way = ?C, `List0` = \[\[1800, 0, money in 14 days\]\], `Total0` = 1, ?why = ?D, `List1` = "\[\]", `Total1` = 0

- result(revision, Ben, 1800, 0, money in 14 days)
- booking(b2, Ben, 1800)
- ?fee must be a number
- ?back must be a number
- ?price must be a number
- 1800 + 0 = 1800
- 1800 \>= 0
- every \[?A, ?B, ?C\] for result(revision, Ben, ?A, ?B, ?C): \[\[1800, 0, money in 14 days\]\]
- 1 = count(\[\[1800, 0, money in 14 days\]\])
- 1 = 1
- every ?D for refused(b2, ?D): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(now, Chloe, 0, 1500, money in 14 days)

Clause 56, line 146:

?rules = now, ?who = Chloe, ?fee = 0, ?back = 1500, ?how = money in 14 days, ?booking = b3, ?price = 1500, ?any = ?A, ?some = ?B, ?way = ?C, `List0` = \[\[0, 1500, money in 14 days\]\], `Total0` = 1, ?why = ?D, `List1` = "\[\]", `Total1` = 0

- result(now, Chloe, 0, 1500, money in 14 days)
- booking(b3, Chloe, 1500)
- ?fee must be a number
- ?back must be a number
- ?price must be a number
- 0 + 1500 = 1500
- 0 \>= 0
- every \[?A, ?B, ?C\] for result(now, Chloe, ?A, ?B, ?C): \[\[0, 1500, money in 14 days\]\]
- 1 = count(\[\[0, 1500, money in 14 days\]\])
- 1 = 1
- every ?D for refused(b3, ?D): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(revision, Chloe, 0, 1500, money in 14 days)

Clause 56, line 146:

?rules = revision, ?who = Chloe, ?fee = 0, ?back = 1500, ?how = money in 14 days, ?booking = b3, ?price = 1500, ?any = ?A, ?some = ?B, ?way = ?C, `List0` = \[\[0, 1500, money in 14 days\]\], `Total0` = 1, ?why = ?D, `List1` = "\[\]", `Total1` = 0

- result(revision, Chloe, 0, 1500, money in 14 days)
- booking(b3, Chloe, 1500)
- ?fee must be a number
- ?back must be a number
- ?price must be a number
- 0 + 1500 = 1500
- 0 \>= 0
- every \[?A, ?B, ?C\] for result(revision, Chloe, ?A, ?B, ?C): \[\[0, 1500, money in 14 days\]\]
- 1 = count(\[\[0, 1500, money in 14 days\]\])
- 1 = 1
- every ?D for refused(b3, ?D): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(revision, David, 0, 2100, money in 14 days)

Clause 56, line 146:

?rules = revision, ?who = David, ?fee = 0, ?back = 2100, ?how = money in 14 days, ?booking = b4, ?price = 2100, ?any = ?A, ?some = ?B, ?way = ?C, `List0` = \[\[0, 2100, money in 14 days\]\], `Total0` = 1, ?why = ?D, `List1` = "\[\]", `Total1` = 0

- result(revision, David, 0, 2100, money in 14 days)
- booking(b4, David, 2100)
- ?fee must be a number
- ?back must be a number
- ?price must be a number
- 0 + 2100 = 2100
- 0 \>= 0
- every \[?A, ?B, ?C\] for result(revision, David, ?A, ?B, ?C): \[\[0, 2100, money in 14 days\]\]
- 1 = count(\[\[0, 2100, money in 14 days\]\])
- 1 = 1
- every ?D for refused(b4, ?D): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(now, Emma, 0, 1200, money in 14 days)

Clause 56, line 146:

?rules = now, ?who = Emma, ?fee = 0, ?back = 1200, ?how = money in 14 days, ?booking = b5, ?price = 1200, ?any = ?A, ?some = ?B, ?way = ?C, `List0` = \[\[0, 1200, money in 14 days\]\], `Total0` = 1, ?why = ?D, `List1` = "\[\]", `Total1` = 0

- result(now, Emma, 0, 1200, money in 14 days)
- booking(b5, Emma, 1200)
- ?fee must be a number
- ?back must be a number
- ?price must be a number
- 0 + 1200 = 1200
- 0 \>= 0
- every \[?A, ?B, ?C\] for result(now, Emma, ?A, ?B, ?C): \[\[0, 1200, money in 14 days\]\]
- 1 = count(\[\[0, 1200, money in 14 days\]\])
- 1 = 1
- every ?D for refused(b5, ?D): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(revision, Emma, 0, 1200, money in 14 days)

Clause 56, line 146:

?rules = revision, ?who = Emma, ?fee = 0, ?back = 1200, ?how = money in 14 days, ?booking = b5, ?price = 1200, ?any = ?A, ?some = ?B, ?way = ?C, `List0` = \[\[0, 1200, money in 14 days\]\], `Total0` = 1, ?why = ?D, `List1` = "\[\]", `Total1` = 0

- result(revision, Emma, 0, 1200, money in 14 days)
- booking(b5, Emma, 1200)
- ?fee must be a number
- ?back must be a number
- ?price must be a number
- 0 + 1200 = 1200
- 0 \>= 0
- every \[?A, ?B, ?C\] for result(revision, Emma, ?A, ?B, ?C): \[\[0, 1200, money in 14 days\]\]
- 1 = count(\[\[0, 1200, money in 14 days\]\])
- 1 = 1
- every ?D for refused(b5, ?D): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(now, Farid, 0, 1600, "a voucher, as agreed")

Clause 56, line 146:

?rules = now, ?who = Farid, ?fee = 0, ?back = 1600, ?how = "a voucher, as agreed", ?booking = b6, ?price = 1600, ?any = ?A, ?some = ?B, ?way = ?C, `List0` = \[\[0, 1600, "a voucher, as agreed"\]\], `Total0` = 1, ?why = ?D, `List1` = "\[\]", `Total1` = 0

- result(now, Farid, 0, 1600, "a voucher, as agreed")
- booking(b6, Farid, 1600)
- ?fee must be a number
- ?back must be a number
- ?price must be a number
- 0 + 1600 = 1600
- 0 \>= 0
- every \[?A, ?B, ?C\] for result(now, Farid, ?A, ?B, ?C): \[\[0, 1600, "a voucher, as agreed"\]\]
- 1 = count(\[\[0, 1600, "a voucher, as agreed"\]\])
- 1 = 1
- every ?D for refused(b6, ?D): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(revision, Farid, 0, 1600, "a voucher for 12 months, and money for what is left")

Clause 56, line 146:

?rules = revision, ?who = Farid, ?fee = 0, ?back = 1600, ?how = "a voucher for 12 months, and money for what is left", ?booking = b6, ?price = 1600, ?any = ?A, ?some = ?B, ?way = ?C, `List0` = \[\[0, 1600, "a voucher for 12 months, and money for what is left"\]\], `Total0` = 1, ?why = ?D, `List1` = "\[\]", `Total1` = 0

- result(revision, Farid, 0, 1600, "a voucher for 12 months, and money for what is left")
- booking(b6, Farid, 1600)
- ?fee must be a number
- ?back must be a number
- ?price must be a number
- 0 + 1600 = 1600
- 0 \>= 0
- every \[?A, ?B, ?C\] for result(revision, Farid, ?A, ?B, ?C): \[\[0, 1600, "a voucher for 12 months, and money for what is left"\]\]
- 1 = count(\[\[0, 1600, "a voucher for 12 months, and money for what is left"\]\])
- 1 = 1
- every ?D for refused(b6, ?D): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(David, 2100, money in 14 days, 0, money in 14 days)

Clause 60, line 156:

?who = David, ?fee = 2100, ?how = money in 14 days, ?new = 0, ?other = money in 14 days

- changed(David, \[2100, money in 14 days\], \[0, money in 14 days\])
- ?new must be a number or a date
- ?fee must be a number or a date
- 0 \<= 2100

### check 2 holds(Farid, 0, "a voucher, as agreed", 0, "a voucher for 12 months, and money for what is left")

Clause 60, line 156:

?who = Farid, ?fee = 0, ?how = "a voucher, as agreed", ?new = 0, ?other = "a voucher for 12 months, and money for what is left"

- changed(Farid, \[0, "a voucher, as agreed"\], \[0, "a voucher for 12 months, and money for what is left"\])
- ?new must be a number or a date
- ?fee must be a number or a date
- 0 \<= 0

## Derived facts

### question 1(?E, ?F, ?G, ?H)

- question 1(Anna, 600, 1800, money in 14 days)
- question 1(Ben, 1800, 0, money in 14 days)
- question 1(David, 2100, 0, money in 14 days)
- question 1(Chloe, 0, 1500, money in 14 days)
- question 1(Emma, 0, 1200, money in 14 days)
- question 1(Farid, 0, 1600, "a voucher, as agreed")

### result(?E, ?F, ?G, ?H, ?I)

- result(now, Anna, 600, 1800, money in 14 days)
- result(now, Ben, 1800, 0, money in 14 days)
- result(now, David, 2100, 0, money in 14 days)
- result(revision, Anna, 600, 1800, money in 14 days)
- result(revision, Ben, 1800, 0, money in 14 days)
- result(now, Chloe, 0, 1500, money in 14 days)
- result(revision, Chloe, 0, 1500, money in 14 days)
- result(revision, David, 0, 2100, money in 14 days)
- result(now, Emma, 0, 1200, money in 14 days)
- result(revision, Emma, 0, 1200, money in 14 days)
- result(now, Farid, 0, 1600, "a voucher, as agreed")
- result(revision, Farid, 0, 1600, "a voucher for 12 months, and money for what is left")

### allowed(?E, ?F, ?G, ?H)

- allowed(b1, Anna, 90, 2400)
- allowed(b2, Ben, 20, 1800)
- allowed(b3, Chloe, 10, 1500)
- allowed(b4, David, 5, 2100)
- allowed(b5, Emma, 12, 1200)
- allowed(b6, Farid, 12, 1600)

### free(?E, ?F)

- free(now, b3)
- free(revision, b3)
- free(revision, b4)
- free(now, b5)
- free(revision, b5)
- free(now, b6)
- free(revision, b6)

### took(?E)

- took(b6)

### stopped(?E)

- stopped(b8)
- stopped(b7)

### refused(?E, ?F)

- refused(b8, only the person who booked can cancel)
- refused(b7, the trip has begun)

### question 2(?E, ?F)

- question 2(b8, only the person who booked can cancel)
- question 2(b7, the trip has begun)

### question 3(?E, ?F, ?G)

- question 3(David, \[2100, money in 14 days\], \[0, money in 14 days\])
- question 3(Farid, \[0, "a voucher, as agreed"\], \[0, "a voucher for 12 months, and money for what is left"\])

### changed(?E, ?F, ?G)

- changed(David, \[2100, money in 14 days\], \[0, money in 14 days\])
- changed(Farid, \[0, "a voucher, as agreed"\], \[0, "a voucher for 12 months, and money for what is left"\])

### question 4(?E, ?F, ?G)

- question 4(now, pool closed, when national law says so)
- question 4(revision, pool closed, "a reply in 7 days, and reasons in 60")
- question 4(now, no refund, when national law says so)
- question 4(revision, no refund, "a reply in 7 days, and reasons in 60")

### handled(?E, ?F, ?G)

- handled(now, pool closed, when national law says so)
- handled(revision, pool closed, "a reply in 7 days, and reasons in 60")
- handled(now, no refund, when national law says so)
- handled(revision, no refund, "a reply in 7 days, and reasons in 60")

### check 1 holds(?E, ?F, ?G, ?H, ?I)

- check 1 holds(now, Anna, 600, 1800, money in 14 days)
- check 1 holds(now, Ben, 1800, 0, money in 14 days)
- check 1 holds(now, David, 2100, 0, money in 14 days)
- check 1 holds(revision, Anna, 600, 1800, money in 14 days)
- check 1 holds(revision, Ben, 1800, 0, money in 14 days)
- check 1 holds(now, Chloe, 0, 1500, money in 14 days)
- check 1 holds(revision, Chloe, 0, 1500, money in 14 days)
- check 1 holds(revision, David, 0, 2100, money in 14 days)
- check 1 holds(now, Emma, 0, 1200, money in 14 days)
- check 1 holds(revision, Emma, 0, 1200, money in 14 days)
- check 1 holds(now, Farid, 0, 1600, "a voucher, as agreed")
- check 1 holds(revision, Farid, 0, 1600, "a voucher for 12 months, and money for what is left")

### check 1 fails(?E, ?F, ?G, ?H, ?I)

No answers.

### check 2 holds(?E, ?F, ?G, ?H, ?I)

- check 2 holds(David, 2100, money in 14 days, 0, money in 14 days)
- check 2 holds(Farid, 0, "a voucher, as agreed", 0, "a voucher for 12 months, and money for what is left")

### check 2 fails(?E, ?F, ?G, ?H, ?I)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

- question 1(Anna, 600, 1800, money in 14 days)
- question 1(Ben, 1800, 0, money in 14 days)
- question 1(David, 2100, 0, money in 14 days)
- question 1(Chloe, 0, 1500, money in 14 days)
- question 1(Emma, 0, 1200, money in 14 days)
- question 1(Farid, 0, 1600, "a voucher, as agreed")

### result(now, ?E, ?F, ?G, ?H)

- result(now, Anna, 600, 1800, money in 14 days)
- result(now, Ben, 1800, 0, money in 14 days)
- result(now, David, 2100, 0, money in 14 days)
- result(now, Chloe, 0, 1500, money in 14 days)
- result(now, Emma, 0, 1200, money in 14 days)
- result(now, Farid, 0, 1600, "a voucher, as agreed")

### allowed(?I, ?J, ?K, ?L)

- allowed(b1, Anna, 90, 2400)
- allowed(b2, Ben, 20, 1800)
- allowed(b3, Chloe, 10, 1500)
- allowed(b4, David, 5, 2100)
- allowed(b5, Emma, 12, 1200)
- allowed(b6, Farid, 12, 1600)

### md:ordered(90)

Yes.

### md:number(90)

Yes.

### md:ordered(60)

Yes.

### md:number(60)

Yes.

### md:compare(ge, 90, 60)

Yes.

### md:order(90, 60, ?M)

- md:order(90, 60, "\>")

### md:srl\_compare(90, 60, ?N)

- md:srl\_compare(90, 60, "\>")

### md:ordered(999)

Yes.

### md:number(999)

Yes.

### md:compare(le, 90, 999)

Yes.

### md:order(90, 999, ?O)

- md:order(90, 999, "\<")

### md:srl\_compare(90, 999, ?P)

- md:srl\_compare(90, 999, "\<")

### md:number(2400)

Yes.

### md:number(25)

Yes.

### md:is(?Q, `div(struct('md:native', mul(2400, 25), [2400, 25]), 100)`)

- md:is(600, `div(struct('md:native', mul(2400, 25), [2400, 25]), 100)`)

### md:eval(`div(struct('md:native', mul(2400, 25), [2400, 25]), 100)`, ?R)

- md:eval(`div(struct('md:native', mul(2400, 25), [2400, 25]), 100)`, 600)

### md:eval\_args(\[md:native(`mul(2400, 25)`, \[2400, 25\]), 100\], ?S)

- md:eval\_args(\[md:native(`mul(2400, 25)`, \[2400, 25\]), 100\], \[60000, 100\])

### md:eval(md:native(`mul(2400, 25)`, \[2400, 25\]), ?T)

- md:eval(md:native(`mul(2400, 25)`, \[2400, 25\]), 60000)

### md:all\_native(\[2400, 25\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:apply(div, \[60000, 100\], ?U)

- md:apply(div, \[60000, 100\], 600)

### md:calculate(div, \[60000, 100\], ?V)

- md:calculate(div, \[60000, 100\], 600)

### md:srl\_calculate(div, `decimal(60000, 0)`, `decimal(100, 0)`, `decimal(W, X)`)

- md:srl\_calculate(div, `decimal(60000, 0)`, `decimal(100, 0)`, `decimal(600, 0)`)

### md:srl\_decimal\_places(1, 600, ?Y)

- md:srl\_decimal\_places(1, 600, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?Z, ?A1)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?B1, ?C1)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?D1, ?E1)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?F1, ?G1)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 600, 1, 0, 0, ?H1)

- md:srl\_decimal\_precision(1, 600, 1, 0, 0, 0)

### md:srl\_decimal\_round(600, 0, 1, ?I1)

- md:srl\_decimal\_round(600, 0, 1, 600)

### md:srl\_decimal\_round\_(-1, 600, ?J1)

- md:srl\_decimal\_round\_(-1, 600, 600)

### md:srl\_decimal\_quotient\_sign(60000, 100, 600, ?K1)

- md:srl\_decimal\_quotient\_sign(60000, 100, 600, 600)

### md:srl\_float\_operand(`decimal(60000, 0)`)

No.

### md:shortest(600, 0, ?L1)

- md:shortest(600, 0, 600)

### md:is(?M1, md:native(`sub(2400, 600)`, \[2400, 600\]))

- md:is(1800, md:native(`sub(2400, 600)`, \[2400, 600\]))

### md:eval(md:native(`sub(2400, 600)`, \[2400, 600\]), ?N1)

- md:eval(md:native(`sub(2400, 600)`, \[2400, 600\]), 1800)

### md:all\_native(\[2400, 600\])

Yes.

### free(now, b1)

No.

### md:ordered(30)

Yes.

### md:number(30)

Yes.

### md:compare(ge, 90, 30)

Yes.

### md:order(90, 30, ?O1)

- md:order(90, 30, "\>")

### md:srl\_compare(90, 30, ?P1)

- md:srl\_compare(90, 30, "\>")

### md:ordered(59)

Yes.

### md:number(59)

Yes.

### md:compare(le, 90, 59)

No.

### md:order(90, 59, ?Q1)

- md:order(90, 59, "\>")

### md:srl\_compare(90, 59, ?R1)

- md:srl\_compare(90, 59, "\>")

### md:ordered(1)

Yes.

### md:number(1)

Yes.

### md:compare(ge, 90, 1)

Yes.

### md:order(90, 1, ?S1)

- md:order(90, 1, "\>")

### md:srl\_compare(90, 1, ?T1)

- md:srl\_compare(90, 1, "\>")

### md:ordered(29)

Yes.

### md:number(29)

Yes.

### md:compare(le, 90, 29)

No.

### md:order(90, 29, ?U1)

- md:order(90, 29, "\>")

### md:srl\_compare(90, 29, ?V1)

- md:srl\_compare(90, 29, "\>")

### md:ordered(20)

Yes.

### md:number(20)

Yes.

### md:compare(ge, 20, 60)

No.

### md:order(20, 60, ?W1)

- md:order(20, 60, "\<")

### md:srl\_compare(20, 60, ?X1)

- md:srl\_compare(20, 60, "\<")

### md:compare(ge, 20, 30)

No.

### md:order(20, 30, ?Y1)

- md:order(20, 30, "\<")

### md:srl\_compare(20, 30, ?Z1)

- md:srl\_compare(20, 30, "\<")

### md:compare(ge, 20, 1)

Yes.

### md:order(20, 1, ?A2)

- md:order(20, 1, "\>")

### md:srl\_compare(20, 1, ?B2)

- md:srl\_compare(20, 1, "\>")

### md:compare(le, 20, 29)

Yes.

### md:order(20, 29, ?C2)

- md:order(20, 29, "\<")

### md:srl\_compare(20, 29, ?D2)

- md:srl\_compare(20, 29, "\<")

### md:number(1800)

Yes.

### md:number(100)

Yes.

### md:is(?Q, `div(struct('md:native', mul(1800, 100), [1800, 100]), 100)`)

- md:is(1800, `div(struct('md:native', mul(1800, 100), [1800, 100]), 100)`)

### md:eval(`div(struct('md:native', mul(1800, 100), [1800, 100]), 100)`, ?E2)

- md:eval(`div(struct('md:native', mul(1800, 100), [1800, 100]), 100)`, 1800)

### md:eval\_args(\[md:native(`mul(1800, 100)`, \[1800, 100\]), 100\], ?F2)

- md:eval\_args(\[md:native(`mul(1800, 100)`, \[1800, 100\]), 100\], \[180000, 100\])

### md:eval(md:native(`mul(1800, 100)`, \[1800, 100\]), ?G2)

- md:eval(md:native(`mul(1800, 100)`, \[1800, 100\]), 180000)

### md:all\_native(\[1800, 100\])

Yes.

### md:apply(div, \[180000, 100\], ?H2)

- md:apply(div, \[180000, 100\], 1800)

### md:calculate(div, \[180000, 100\], ?I2)

- md:calculate(div, \[180000, 100\], 1800)

### md:srl\_calculate(div, `decimal(180000, 0)`, `decimal(100, 0)`, `decimal(J2, K2)`)

- md:srl\_calculate(div, `decimal(180000, 0)`, `decimal(100, 0)`, `decimal(1800, 0)`)

### md:srl\_decimal\_places(1, 1800, ?L2)

- md:srl\_decimal\_places(1, 1800, 0)

### md:srl\_decimal\_precision(1, 1800, 1, 0, 0, ?M2)

- md:srl\_decimal\_precision(1, 1800, 1, 0, 0, 0)

### md:srl\_decimal\_round(1800, 0, 1, ?N2)

- md:srl\_decimal\_round(1800, 0, 1, 1800)

### md:srl\_decimal\_round\_(-1, 1800, ?O2)

- md:srl\_decimal\_round\_(-1, 1800, 1800)

### md:srl\_decimal\_quotient\_sign(180000, 100, 1800, ?P2)

- md:srl\_decimal\_quotient\_sign(180000, 100, 1800, 1800)

### md:srl\_float\_operand(`decimal(180000, 0)`)

No.

### md:shortest(1800, 0, ?Q2)

- md:shortest(1800, 0, 1800)

### md:is(?M1, md:native(`sub(1800, 1800)`, \[1800, 1800\]))

- md:is(0, md:native(`sub(1800, 1800)`, \[1800, 1800\]))

### md:eval(md:native(`sub(1800, 1800)`, \[1800, 1800\]), ?R2)

- md:eval(md:native(`sub(1800, 1800)`, \[1800, 1800\]), 0)

### md:all\_native(\[1800, 1800\])

Yes.

### free(now, b2)

No.

### md:ordered(10)

Yes.

### md:number(10)

Yes.

### md:compare(ge, 10, 60)

No.

### md:order(10, 60, ?S2)

- md:order(10, 60, "\<")

### md:srl\_compare(10, 60, ?T2)

- md:srl\_compare(10, 60, "\<")

### md:compare(ge, 10, 30)

No.

### md:order(10, 30, ?U2)

- md:order(10, 30, "\<")

### md:srl\_compare(10, 30, ?V2)

- md:srl\_compare(10, 30, "\<")

### md:compare(ge, 10, 1)

Yes.

### md:order(10, 1, ?W2)

- md:order(10, 1, "\>")

### md:srl\_compare(10, 1, ?X2)

- md:srl\_compare(10, 1, "\>")

### md:compare(le, 10, 29)

Yes.

### md:order(10, 29, ?Y2)

- md:order(10, 29, "\<")

### md:srl\_compare(10, 29, ?Z2)

- md:srl\_compare(10, 29, "\<")

### md:number(1500)

Yes.

### md:is(?Q, `div(struct('md:native', mul(1500, 100), [1500, 100]), 100)`)

- md:is(1500, `div(struct('md:native', mul(1500, 100), [1500, 100]), 100)`)

### md:eval(`div(struct('md:native', mul(1500, 100), [1500, 100]), 100)`, ?A3)

- md:eval(`div(struct('md:native', mul(1500, 100), [1500, 100]), 100)`, 1500)

### md:eval\_args(\[md:native(`mul(1500, 100)`, \[1500, 100\]), 100\], ?B3)

- md:eval\_args(\[md:native(`mul(1500, 100)`, \[1500, 100\]), 100\], \[150000, 100\])

### md:eval(md:native(`mul(1500, 100)`, \[1500, 100\]), ?C3)

- md:eval(md:native(`mul(1500, 100)`, \[1500, 100\]), 150000)

### md:all\_native(\[1500, 100\])

Yes.

### md:apply(div, \[150000, 100\], ?D3)

- md:apply(div, \[150000, 100\], 1500)

### md:calculate(div, \[150000, 100\], ?E3)

- md:calculate(div, \[150000, 100\], 1500)

### md:srl\_calculate(div, `decimal(150000, 0)`, `decimal(100, 0)`, `decimal(F3, G3)`)

- md:srl\_calculate(div, `decimal(150000, 0)`, `decimal(100, 0)`, `decimal(1500, 0)`)

### md:srl\_decimal\_places(1, 1500, ?H3)

- md:srl\_decimal\_places(1, 1500, 0)

### md:srl\_decimal\_precision(1, 1500, 1, 0, 0, ?I3)

- md:srl\_decimal\_precision(1, 1500, 1, 0, 0, 0)

### md:srl\_decimal\_round(1500, 0, 1, ?J3)

- md:srl\_decimal\_round(1500, 0, 1, 1500)

### md:srl\_decimal\_round\_(-1, 1500, ?K3)

- md:srl\_decimal\_round\_(-1, 1500, 1500)

### md:srl\_decimal\_quotient\_sign(150000, 100, 1500, ?L3)

- md:srl\_decimal\_quotient\_sign(150000, 100, 1500, 1500)

### md:srl\_float\_operand(`decimal(150000, 0)`)

No.

### md:shortest(1500, 0, ?M3)

- md:shortest(1500, 0, 1500)

### md:is(?M1, md:native(`sub(1500, 1500)`, \[1500, 1500\]))

- md:is(0, md:native(`sub(1500, 1500)`, \[1500, 1500\]))

### md:eval(md:native(`sub(1500, 1500)`, \[1500, 1500\]), ?N3)

- md:eval(md:native(`sub(1500, 1500)`, \[1500, 1500\]), 0)

### md:all\_native(\[1500, 1500\])

Yes.

### free(now, b3)

Yes.

### md:ordered(5)

Yes.

### md:number(5)

Yes.

### md:compare(ge, 5, 60)

No.

### md:order(5, 60, ?O3)

- md:order(5, 60, "\<")

### md:srl\_compare(5, 60, ?P3)

- md:srl\_compare(5, 60, "\<")

### md:compare(ge, 5, 30)

No.

### md:order(5, 30, ?Q3)

- md:order(5, 30, "\<")

### md:srl\_compare(5, 30, ?R3)

- md:srl\_compare(5, 30, "\<")

### md:compare(ge, 5, 1)

Yes.

### md:order(5, 1, ?S3)

- md:order(5, 1, "\>")

### md:srl\_compare(5, 1, ?T3)

- md:srl\_compare(5, 1, "\>")

### md:compare(le, 5, 29)

Yes.

### md:order(5, 29, ?U3)

- md:order(5, 29, "\<")

### md:srl\_compare(5, 29, ?V3)

- md:srl\_compare(5, 29, "\<")

### md:number(2100)

Yes.

### md:is(?Q, `div(struct('md:native', mul(2100, 100), [2100, 100]), 100)`)

- md:is(2100, `div(struct('md:native', mul(2100, 100), [2100, 100]), 100)`)

### md:eval(`div(struct('md:native', mul(2100, 100), [2100, 100]), 100)`, ?W3)

- md:eval(`div(struct('md:native', mul(2100, 100), [2100, 100]), 100)`, 2100)

### md:eval\_args(\[md:native(`mul(2100, 100)`, \[2100, 100\]), 100\], ?X3)

- md:eval\_args(\[md:native(`mul(2100, 100)`, \[2100, 100\]), 100\], \[210000, 100\])

### md:eval(md:native(`mul(2100, 100)`, \[2100, 100\]), ?Y3)

- md:eval(md:native(`mul(2100, 100)`, \[2100, 100\]), 210000)

### md:all\_native(\[2100, 100\])

Yes.

### md:apply(div, \[210000, 100\], ?Z3)

- md:apply(div, \[210000, 100\], 2100)

### md:calculate(div, \[210000, 100\], ?A4)

- md:calculate(div, \[210000, 100\], 2100)

### md:srl\_calculate(div, `decimal(210000, 0)`, `decimal(100, 0)`, `decimal(B4, C4)`)

- md:srl\_calculate(div, `decimal(210000, 0)`, `decimal(100, 0)`, `decimal(2100, 0)`)

### md:srl\_decimal\_places(1, 2100, ?D4)

- md:srl\_decimal\_places(1, 2100, 0)

### md:srl\_decimal\_precision(1, 2100, 1, 0, 0, ?E4)

- md:srl\_decimal\_precision(1, 2100, 1, 0, 0, 0)

### md:srl\_decimal\_round(2100, 0, 1, ?F4)

- md:srl\_decimal\_round(2100, 0, 1, 2100)

### md:srl\_decimal\_round\_(-1, 2100, ?G4)

- md:srl\_decimal\_round\_(-1, 2100, 2100)

### md:srl\_decimal\_quotient\_sign(210000, 100, 2100, ?H4)

- md:srl\_decimal\_quotient\_sign(210000, 100, 2100, 2100)

### md:srl\_float\_operand(`decimal(210000, 0)`)

No.

### md:shortest(2100, 0, ?I4)

- md:shortest(2100, 0, 2100)

### md:is(?M1, md:native(`sub(2100, 2100)`, \[2100, 2100\]))

- md:is(0, md:native(`sub(2100, 2100)`, \[2100, 2100\]))

### md:eval(md:native(`sub(2100, 2100)`, \[2100, 2100\]), ?J4)

- md:eval(md:native(`sub(2100, 2100)`, \[2100, 2100\]), 0)

### md:all\_native(\[2100, 2100\])

Yes.

### free(now, b4)

No.

### md:ordered(12)

Yes.

### md:number(12)

Yes.

### md:compare(ge, 12, 60)

No.

### md:order(12, 60, ?K4)

- md:order(12, 60, "\<")

### md:srl\_compare(12, 60, ?L4)

- md:srl\_compare(12, 60, "\<")

### md:compare(ge, 12, 30)

No.

### md:order(12, 30, ?M4)

- md:order(12, 30, "\<")

### md:srl\_compare(12, 30, ?N4)

- md:srl\_compare(12, 30, "\<")

### md:compare(ge, 12, 1)

Yes.

### md:order(12, 1, ?O4)

- md:order(12, 1, "\>")

### md:srl\_compare(12, 1, ?P4)

- md:srl\_compare(12, 1, "\>")

### md:compare(le, 12, 29)

Yes.

### md:order(12, 29, ?Q4)

- md:order(12, 29, "\<")

### md:srl\_compare(12, 29, ?R4)

- md:srl\_compare(12, 29, "\<")

### md:number(1200)

Yes.

### md:is(?Q, `div(struct('md:native', mul(1200, 100), [1200, 100]), 100)`)

- md:is(1200, `div(struct('md:native', mul(1200, 100), [1200, 100]), 100)`)

### md:eval(`div(struct('md:native', mul(1200, 100), [1200, 100]), 100)`, ?S4)

- md:eval(`div(struct('md:native', mul(1200, 100), [1200, 100]), 100)`, 1200)

### md:eval\_args(\[md:native(`mul(1200, 100)`, \[1200, 100\]), 100\], ?T4)

- md:eval\_args(\[md:native(`mul(1200, 100)`, \[1200, 100\]), 100\], \[120000, 100\])

### md:eval(md:native(`mul(1200, 100)`, \[1200, 100\]), ?U4)

- md:eval(md:native(`mul(1200, 100)`, \[1200, 100\]), 120000)

### md:all\_native(\[1200, 100\])

Yes.

### md:apply(div, \[120000, 100\], ?V4)

- md:apply(div, \[120000, 100\], 1200)

### md:calculate(div, \[120000, 100\], ?W4)

- md:calculate(div, \[120000, 100\], 1200)

### md:srl\_calculate(div, `decimal(120000, 0)`, `decimal(100, 0)`, `decimal(X4, Y4)`)

- md:srl\_calculate(div, `decimal(120000, 0)`, `decimal(100, 0)`, `decimal(1200, 0)`)

### md:srl\_decimal\_places(1, 1200, ?Z4)

- md:srl\_decimal\_places(1, 1200, 0)

### md:srl\_decimal\_precision(1, 1200, 1, 0, 0, ?A5)

- md:srl\_decimal\_precision(1, 1200, 1, 0, 0, 0)

### md:srl\_decimal\_round(1200, 0, 1, ?B5)

- md:srl\_decimal\_round(1200, 0, 1, 1200)

### md:srl\_decimal\_round\_(-1, 1200, ?C5)

- md:srl\_decimal\_round\_(-1, 1200, 1200)

### md:srl\_decimal\_quotient\_sign(120000, 100, 1200, ?D5)

- md:srl\_decimal\_quotient\_sign(120000, 100, 1200, 1200)

### md:srl\_float\_operand(`decimal(120000, 0)`)

No.

### md:shortest(1200, 0, ?E5)

- md:shortest(1200, 0, 1200)

### md:is(?M1, md:native(`sub(1200, 1200)`, \[1200, 1200\]))

- md:is(0, md:native(`sub(1200, 1200)`, \[1200, 1200\]))

### md:eval(md:native(`sub(1200, 1200)`, \[1200, 1200\]), ?F5)

- md:eval(md:native(`sub(1200, 1200)`, \[1200, 1200\]), 0)

### md:all\_native(\[1200, 1200\])

Yes.

### free(now, b5)

Yes.

### md:number(1600)

Yes.

### md:is(?Q, `div(struct('md:native', mul(1600, 100), [1600, 100]), 100)`)

- md:is(1600, `div(struct('md:native', mul(1600, 100), [1600, 100]), 100)`)

### md:eval(`div(struct('md:native', mul(1600, 100), [1600, 100]), 100)`, ?G5)

- md:eval(`div(struct('md:native', mul(1600, 100), [1600, 100]), 100)`, 1600)

### md:eval\_args(\[md:native(`mul(1600, 100)`, \[1600, 100\]), 100\], ?H5)

- md:eval\_args(\[md:native(`mul(1600, 100)`, \[1600, 100\]), 100\], \[160000, 100\])

### md:eval(md:native(`mul(1600, 100)`, \[1600, 100\]), ?I5)

- md:eval(md:native(`mul(1600, 100)`, \[1600, 100\]), 160000)

### md:all\_native(\[1600, 100\])

Yes.

### md:apply(div, \[160000, 100\], ?J5)

- md:apply(div, \[160000, 100\], 1600)

### md:calculate(div, \[160000, 100\], ?K5)

- md:calculate(div, \[160000, 100\], 1600)

### md:srl\_calculate(div, `decimal(160000, 0)`, `decimal(100, 0)`, `decimal(L5, M5)`)

- md:srl\_calculate(div, `decimal(160000, 0)`, `decimal(100, 0)`, `decimal(1600, 0)`)

### md:srl\_decimal\_places(1, 1600, ?N5)

- md:srl\_decimal\_places(1, 1600, 0)

### md:srl\_decimal\_precision(1, 1600, 1, 0, 0, ?O5)

- md:srl\_decimal\_precision(1, 1600, 1, 0, 0, 0)

### md:srl\_decimal\_round(1600, 0, 1, ?P5)

- md:srl\_decimal\_round(1600, 0, 1, 1600)

### md:srl\_decimal\_round\_(-1, 1600, ?Q5)

- md:srl\_decimal\_round\_(-1, 1600, 1600)

### md:srl\_decimal\_quotient\_sign(160000, 100, 1600, ?R5)

- md:srl\_decimal\_quotient\_sign(160000, 100, 1600, 1600)

### md:srl\_float\_operand(`decimal(160000, 0)`)

No.

### md:shortest(1600, 0, ?S5)

- md:shortest(1600, 0, 1600)

### md:is(?M1, md:native(`sub(1600, 1600)`, \[1600, 1600\]))

- md:is(0, md:native(`sub(1600, 1600)`, \[1600, 1600\]))

### md:eval(md:native(`sub(1600, 1600)`, \[1600, 1600\]), ?T5)

- md:eval(md:native(`sub(1600, 1600)`, \[1600, 1600\]), 0)

### md:all\_native(\[1600, 1600\])

Yes.

### free(now, b6)

Yes.

### free(revision, b1)

No.

### free(revision, b2)

No.

### free(revision, b3)

Yes.

### free(revision, b4)

Yes.

### free(revision, b5)

Yes.

### free(revision, b6)

Yes.

### free(?U5, b1)

No answers.

### free(?U5, b2)

No answers.

### free(?U5, b3)

- free(now, b3)
- free(revision, b3)

### took(b3)

No.

### free(?U5, b4)

- free(revision, b4)

### took(b4)

No.

### free(?U5, b5)

- free(now, b5)
- free(revision, b5)

### took(b5)

No.

### free(?U5, b6)

- free(now, b6)
- free(revision, b6)

### took(b6)

Yes.

### stopped(b1)

No.

### stopped(b2)

No.

### stopped(b3)

No.

### stopped(b4)

No.

### stopped(b5)

No.

### stopped(b6)

No.

### stopped(b7)

Yes.

### stopped(b8)

Yes.

### refused(?V5, ?W5)

- refused(b8, only the person who booked can cancel)
- refused(b7, the trip has begun)

### md:compare(le, 90, 0)

No.

### md:order(90, 0, ?X5)

- md:order(90, 0, "\>")

### md:srl\_compare(90, 0, ?Y5)

- md:srl\_compare(90, 0, "\>")

### md:compare(le, 20, 0)

No.

### md:order(20, 0, ?Z5)

- md:order(20, 0, "\>")

### md:srl\_compare(20, 0, ?A6)

- md:srl\_compare(20, 0, "\>")

### md:compare(le, 10, 0)

No.

### md:order(10, 0, ?B6)

- md:order(10, 0, "\>")

### md:srl\_compare(10, 0, ?C6)

- md:srl\_compare(10, 0, "\>")

### md:compare(le, 5, 0)

No.

### md:order(5, 0, ?D6)

- md:order(5, 0, "\>")

### md:srl\_compare(5, 0, ?E6)

- md:srl\_compare(5, 0, "\>")

### md:compare(le, 12, 0)

No.

### md:order(12, 0, ?F6)

- md:order(12, 0, "\>")

### md:srl\_compare(12, 0, ?G6)

- md:srl\_compare(12, 0, "\>")

### md:ordered(-2)

Yes.

### md:number(-2)

Yes.

### md:compare(le, -2, 0)

Yes.

### md:order(-2, 0, ?H6)

- md:order(-2, 0, "\<")

### md:srl\_compare(-2, 0, ?I6)

- md:srl\_compare(-2, 0, "\<")

### md:ordered(40)

Yes.

### md:number(40)

Yes.

### md:compare(le, 40, 0)

No.

### md:order(40, 0, ?J6)

- md:order(40, 0, "\>")

### md:srl\_compare(40, 0, ?K6)

- md:srl\_compare(40, 0, "\>")

### question 2(?L6, ?M6)

- question 2(b8, only the person who booked can cancel)
- question 2(b7, the trip has begun)

### question 3(?N6, ?O6, ?P6)

- question 3(David, \[2100, money in 14 days\], \[0, money in 14 days\])
- question 3(Farid, \[0, "a voucher, as agreed"\], \[0, "a voucher for 12 months, and money for what is left"\])

### changed(?Q6, ?R6, ?S6)

- changed(David, \[2100, money in 14 days\], \[0, money in 14 days\])
- changed(Farid, \[0, "a voucher, as agreed"\], \[0, "a voucher for 12 months, and money for what is left"\])

### result(revision, Anna, ?T6, ?U6, ?V6)

- result(revision, Anna, 600, 1800, money in 14 days)

### result(revision, Ben, ?T6, ?U6, ?V6)

- result(revision, Ben, 1800, 0, money in 14 days)

### result(revision, David, ?T6, ?U6, ?V6)

- result(revision, David, 0, 2100, money in 14 days)

### result(revision, Chloe, ?T6, ?U6, ?V6)

- result(revision, Chloe, 0, 1500, money in 14 days)

### result(revision, Emma, ?T6, ?U6, ?V6)

- result(revision, Emma, 0, 1200, money in 14 days)

### result(revision, Farid, ?T6, ?U6, ?V6)

- result(revision, Farid, 0, 1600, "a voucher for 12 months, and money for what is left")

### question 4(?W6, ?X6, ?Y6)

- question 4(now, pool closed, when national law says so)
- question 4(revision, pool closed, "a reply in 7 days, and reasons in 60")
- question 4(now, no refund, when national law says so)
- question 4(revision, no refund, "a reply in 7 days, and reasons in 60")

### handled(?Z6, ?A7, ?B7)

- handled(now, pool closed, when national law says so)
- handled(revision, pool closed, "a reply in 7 days, and reasons in 60")
- handled(now, no refund, when national law says so)
- handled(revision, no refund, "a reply in 7 days, and reasons in 60")

### check 1 holds(?C7, ?D7, ?E7, ?F7, ?G7)

- check 1 holds(now, Anna, 600, 1800, money in 14 days)
- check 1 holds(now, Ben, 1800, 0, money in 14 days)
- check 1 holds(now, David, 2100, 0, money in 14 days)
- check 1 holds(revision, Anna, 600, 1800, money in 14 days)
- check 1 holds(revision, Ben, 1800, 0, money in 14 days)
- check 1 holds(now, Chloe, 0, 1500, money in 14 days)
- check 1 holds(revision, Chloe, 0, 1500, money in 14 days)
- check 1 holds(revision, David, 0, 2100, money in 14 days)
- check 1 holds(now, Emma, 0, 1200, money in 14 days)
- check 1 holds(revision, Emma, 0, 1200, money in 14 days)
- check 1 holds(now, Farid, 0, 1600, "a voucher, as agreed")
- check 1 holds(revision, Farid, 0, 1600, "a voucher for 12 months, and money for what is left")

### result(?H7, ?I7, ?J7, ?K7, ?L7)

- result(now, Anna, 600, 1800, money in 14 days)
- result(now, Ben, 1800, 0, money in 14 days)
- result(now, David, 2100, 0, money in 14 days)
- result(revision, Anna, 600, 1800, money in 14 days)
- result(revision, Ben, 1800, 0, money in 14 days)
- result(now, Chloe, 0, 1500, money in 14 days)
- result(revision, Chloe, 0, 1500, money in 14 days)
- result(revision, David, 0, 2100, money in 14 days)
- result(now, Emma, 0, 1200, money in 14 days)
- result(revision, Emma, 0, 1200, money in 14 days)
- result(now, Farid, 0, 1600, "a voucher, as agreed")
- result(revision, Farid, 0, 1600, "a voucher for 12 months, and money for what is left")

### md:number(600)

Yes.

### md:compare(eq, md:native(`add(600, 1800)`, \[600, 1800\]), 2400)

Yes.

### md:eval(md:native(`add(600, 1800)`, \[600, 1800\]), ?M7)

- md:eval(md:native(`add(600, 1800)`, \[600, 1800\]), 2400)

### md:all\_native(\[600, 1800\])

Yes.

### md:order(2400, 2400, ?N7)

- md:order(2400, 2400, "=")

### md:srl\_compare(2400, 2400, ?O7)

- md:srl\_compare(2400, 2400, "=")

### md:compare(ge, 600, 0)

Yes.

### md:order(600, 0, ?P7)

- md:order(600, 0, "\>")

### md:srl\_compare(600, 0, ?Q7)

- md:srl\_compare(600, 0, "\>")

### result(now, Anna, ?R7, ?S7, ?T7)

- result(now, Anna, 600, 1800, money in 14 days)

### md:count(\[\[600, 1800, money in 14 days\]\], ?U7)

- md:count(\[\[600, 1800, money in 14 days\]\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?V7)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?W7)

- md:srl\_compare(1, 1, "=")

### refused(b1, ?X7)

No answers.

### md:count("\[\]", ?Y7)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?Z7)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?A8)

- md:srl\_compare(0, 0, "=")

### md:number(0)

Yes.

### md:compare(eq, md:native(`add(1800, 0)`, \[1800, 0\]), 1800)

Yes.

### md:eval(md:native(`add(1800, 0)`, \[1800, 0\]), ?B8)

- md:eval(md:native(`add(1800, 0)`, \[1800, 0\]), 1800)

### md:all\_native(\[1800, 0\])

Yes.

### md:order(1800, 1800, ?C8)

- md:order(1800, 1800, "=")

### md:srl\_compare(1800, 1800, ?D8)

- md:srl\_compare(1800, 1800, "=")

### md:compare(ge, 1800, 0)

Yes.

### md:order(1800, 0, ?E8)

- md:order(1800, 0, "\>")

### md:srl\_compare(1800, 0, ?F8)

- md:srl\_compare(1800, 0, "\>")

### result(now, Ben, ?R7, ?S7, ?T7)

- result(now, Ben, 1800, 0, money in 14 days)

### md:count(\[\[1800, 0, money in 14 days\]\], ?U7)

- md:count(\[\[1800, 0, money in 14 days\]\], 1)

### refused(b2, ?X7)

No answers.

### md:compare(eq, md:native(`add(2100, 0)`, \[2100, 0\]), 2100)

Yes.

### md:eval(md:native(`add(2100, 0)`, \[2100, 0\]), ?G8)

- md:eval(md:native(`add(2100, 0)`, \[2100, 0\]), 2100)

### md:all\_native(\[2100, 0\])

Yes.

### md:order(2100, 2100, ?H8)

- md:order(2100, 2100, "=")

### md:srl\_compare(2100, 2100, ?I8)

- md:srl\_compare(2100, 2100, "=")

### md:compare(ge, 2100, 0)

Yes.

### md:order(2100, 0, ?J8)

- md:order(2100, 0, "\>")

### md:srl\_compare(2100, 0, ?K8)

- md:srl\_compare(2100, 0, "\>")

### result(now, David, ?R7, ?S7, ?T7)

- result(now, David, 2100, 0, money in 14 days)

### md:count(\[\[2100, 0, money in 14 days\]\], ?U7)

- md:count(\[\[2100, 0, money in 14 days\]\], 1)

### refused(b4, ?X7)

No answers.

### md:compare(eq, md:native(`add(0, 1500)`, \[0, 1500\]), 1500)

Yes.

### md:eval(md:native(`add(0, 1500)`, \[0, 1500\]), ?L8)

- md:eval(md:native(`add(0, 1500)`, \[0, 1500\]), 1500)

### md:all\_native(\[0, 1500\])

Yes.

### md:order(1500, 1500, ?M8)

- md:order(1500, 1500, "=")

### md:srl\_compare(1500, 1500, ?N8)

- md:srl\_compare(1500, 1500, "=")

### md:compare(ge, 0, 0)

Yes.

### result(now, Chloe, ?R7, ?S7, ?T7)

- result(now, Chloe, 0, 1500, money in 14 days)

### md:count(\[\[0, 1500, money in 14 days\]\], ?U7)

- md:count(\[\[0, 1500, money in 14 days\]\], 1)

### refused(b3, ?X7)

No answers.

### md:compare(eq, md:native(`add(0, 2100)`, \[0, 2100\]), 2100)

Yes.

### md:eval(md:native(`add(0, 2100)`, \[0, 2100\]), ?O8)

- md:eval(md:native(`add(0, 2100)`, \[0, 2100\]), 2100)

### md:all\_native(\[0, 2100\])

Yes.

### md:count(\[\[0, 2100, money in 14 days\]\], ?U7)

- md:count(\[\[0, 2100, money in 14 days\]\], 1)

### md:compare(eq, md:native(`add(0, 1200)`, \[0, 1200\]), 1200)

Yes.

### md:eval(md:native(`add(0, 1200)`, \[0, 1200\]), ?P8)

- md:eval(md:native(`add(0, 1200)`, \[0, 1200\]), 1200)

### md:all\_native(\[0, 1200\])

Yes.

### md:order(1200, 1200, ?Q8)

- md:order(1200, 1200, "=")

### md:srl\_compare(1200, 1200, ?R8)

- md:srl\_compare(1200, 1200, "=")

### result(now, Emma, ?R7, ?S7, ?T7)

- result(now, Emma, 0, 1200, money in 14 days)

### md:count(\[\[0, 1200, money in 14 days\]\], ?U7)

- md:count(\[\[0, 1200, money in 14 days\]\], 1)

### refused(b5, ?X7)

No answers.

### md:compare(eq, md:native(`add(0, 1600)`, \[0, 1600\]), 1600)

Yes.

### md:eval(md:native(`add(0, 1600)`, \[0, 1600\]), ?S8)

- md:eval(md:native(`add(0, 1600)`, \[0, 1600\]), 1600)

### md:all\_native(\[0, 1600\])

Yes.

### md:order(1600, 1600, ?T8)

- md:order(1600, 1600, "=")

### md:srl\_compare(1600, 1600, ?U8)

- md:srl\_compare(1600, 1600, "=")

### result(now, Farid, ?R7, ?S7, ?T7)

- result(now, Farid, 0, 1600, "a voucher, as agreed")

### md:count(\[\[0, 1600, "a voucher, as agreed"\]\], ?U7)

- md:count(\[\[0, 1600, "a voucher, as agreed"\]\], 1)

### refused(b6, ?X7)

No answers.

### md:count(\[\[0, 1600, "a voucher for 12 months, and money for what is left"\]\], ?U7)

- md:count(\[\[0, 1600, "a voucher for 12 months, and money for what is left"\]\], 1)

### check 1 fails(?V8, ?W8, ?X8, ?Y8, ?Z8)

No answers.

### check 1 holds(now, Anna, 600, 1800, money in 14 days)

Yes.

### check 1 holds(now, Ben, 1800, 0, money in 14 days)

Yes.

### check 1 holds(now, David, 2100, 0, money in 14 days)

Yes.

### check 1 holds(revision, Anna, 600, 1800, money in 14 days)

Yes.

### check 1 holds(revision, Ben, 1800, 0, money in 14 days)

Yes.

### check 1 holds(now, Chloe, 0, 1500, money in 14 days)

Yes.

### check 1 holds(revision, Chloe, 0, 1500, money in 14 days)

Yes.

### check 1 holds(revision, David, 0, 2100, money in 14 days)

Yes.

### check 1 holds(now, Emma, 0, 1200, money in 14 days)

Yes.

### check 1 holds(revision, Emma, 0, 1200, money in 14 days)

Yes.

### check 1 holds(now, Farid, 0, 1600, "a voucher, as agreed")

Yes.

### check 1 holds(revision, Farid, 0, 1600, "a voucher for 12 months, and money for what is left")

Yes.

### check 2 holds(?A9, ?B9, ?C9, ?D9, ?E9)

- check 2 holds(David, 2100, money in 14 days, 0, money in 14 days)
- check 2 holds(Farid, 0, "a voucher, as agreed", 0, "a voucher for 12 months, and money for what is left")

### changed(?F9, \[?G9, ?H9\], \[?I9, ?J9\])

- changed(David, \[2100, money in 14 days\], \[0, money in 14 days\])
- changed(Farid, \[0, "a voucher, as agreed"\], \[0, "a voucher for 12 months, and money for what is left"\])

### md:ordered(0)

Yes.

### md:ordered(2100)

Yes.

### md:compare(le, 0, 2100)

Yes.

### md:order(0, 2100, ?K9)

- md:order(0, 2100, "\<")

### md:srl\_compare(0, 2100, ?L9)

- md:srl\_compare(0, 2100, "\<")

### md:compare(le, 0, 0)

Yes.

### check 2 fails(?M9, ?N9, ?O9, ?P9, ?Q9)

No answers.

### check 2 holds(David, 2100, money in 14 days, 0, money in 14 days)

Yes.

### check 2 holds(Farid, 0, "a voucher, as agreed", 0, "a voucher for 12 months, and money for what is left")

Yes.

### result(now, Anna, 600, 1800, money in 14 days)

Yes.

### result(now, Ben, 1800, 0, money in 14 days)

Yes.

### result(now, Chloe, 0, 1500, money in 14 days)

Yes.

### result(now, David, 2100, 0, money in 14 days)

Yes.

### result(now, Emma, 0, 1200, money in 14 days)

Yes.

### result(now, Farid, 0, 1600, "a voucher, as agreed")

Yes.

### result(revision, David, 0, 2100, money in 14 days)

Yes.

### result(revision, Ben, 1800, 0, money in 14 days)

Yes.

### refused(b7, the trip has begun)

Yes.

### refused(b8, only the person who booked can cancel)

Yes.

### changed(David, \[2100, money in 14 days\], \[0, money in 14 days\])

Yes.

### changed(Anna, \[600, money in 14 days\], \[600, money in 14 days\])

No.

### refused(b1, the trip has begun)

No.

### handled(revision, pool closed, "a reply in 7 days, and reasons in 60")

Yes.
