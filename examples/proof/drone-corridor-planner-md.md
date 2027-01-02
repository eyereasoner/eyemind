# Proof in Logic Markdown

## Answers

### arrives(?actions, ?time, ?money, ?success)

- arrives(\[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603)
- arrives(\[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025)
- arrives(\[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475)
- arrives(\[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094)
- arrives(\[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445)
- arrives(\[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396)
- arrives(\[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055)
- arrives(\[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204)
- arrives(\[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055)
- arrives(\[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204)
- arrives(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025)
- arrives(\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545)
- arrives(\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545)
- arrives(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196)
- arrives(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196)
- arrives(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975)
- arrives(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498)

### plans(?number)

- plans(17)

## Check results

### arrives(?actions, ?time, ?money, ?success)

- [x] arrives(\[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603)
- [x] arrives(\[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025)
- [x] arrives(\[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475)
- [x] arrives(\[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094)
- [x] arrives(\[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445)
- [x] arrives(\[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396)
- [x] arrives(\[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055)
- [x] arrives(\[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204)
- [x] arrives(\[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055)
- [x] arrives(\[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204)
- [x] arrives(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025)
- [x] arrives(\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545)
- [x] arrives(\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545)
- [x] arrives(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196)
- [x] arrives(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196)
- [x] arrives(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975)
- [x] arrives(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498)

## Steps

### question 1(\[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603)

Clause 26, line 96:

?actions = \[fly Gent Brugge, public coastline\], ?time = 2800, ?money = 0.012, ?success = 0.9603

- arrives(\[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603)

### arrives(\[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603)

Clause 23, line 76:

?n = 2, ?battery = low, ?permit = none, ?actions = \[fly Gent Brugge, public coastline\], ?time = 2800, ?money = 0.012, ?success = 0.9603, ?ease = 0.9504

- plan(2, \[Oostende, low, none\], \[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603, 0.9504)

### plan(2, \[Oostende, low, none\], \[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603, 0.9504)

Clause 22, line 62:

?n = 1, ?here = \[Brugge, mid, none\], ?actions = \[fly Gent Brugge\], ?seconds = 1500, ?cost = 0.006, ?chance = 0.99, ?comfort = 0.99, ?there = \[Oostende, low, none\], ?what = public coastline, ?s = 1300, ?c = 0.006, ?p = 0.97, ?q = 0.96, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 2, ?time = 2800, ?money = 0.012, ?success = 0.9603, ?ease = 0.9504, `Joined0` = \[fly Gent Brugge, public coastline\]

- plan(1, \[Brugge, mid, none\], \[fly Gent Brugge\], 1500, 0.006, 0.99, 0.99)
- act(\[Brugge, mid, none\], \[Oostende, low, none\], public coastline, 1300, 0.006, 0.97, 0.96)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 7
- ?seconds must be a number
- ?s must be a number
- 2800 = 1500 + 1300
- ?cost must be a number
- ?c must be a number
- 0.012 = 0.006 + 0.006
- ?chance must be a number
- ?p must be a number
- 0.9603 = 0.99 \* 0.97
- ?least must be a number or a date
- 0.9603 \> 0.94
- ?budget must be a number or a date
- 0.012 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.9504 = 0.99 \* 0.96
- \[fly Gent Brugge, public coastline\] = (...\[fly Gent Brugge\], public coastline)

### plan(1, \[Brugge, mid, none\], \[fly Gent Brugge\], 1500, 0.006, 0.99, 0.99)

Clause 22, line 62:

?n = 0, ?here = \[Gent, full, none\], ?actions = "\[\]", ?seconds = 0, ?cost = 0, ?chance = 1, ?comfort = 1, ?there = \[Brugge, mid, none\], ?what = fly Gent Brugge, ?s = 1500, ?c = 0.006, ?p = 0.99, ?q = 0.99, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 1, ?time = 1500, ?money = 0.006, ?success = 0.99, ?ease = 0.99, `Joined0` = \[fly Gent Brugge\]

- plan(0, \[Gent, full, none\], "\[\]", 0, 0, 1, 1)
- act(\[Gent, full, none\], \[Brugge, mid, none\], fly Gent Brugge, 1500, 0.006, 0.99, 0.99)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 7
- ?seconds must be a number
- ?s must be a number
- 1500 = 0 + 1500
- ?cost must be a number
- ?c must be a number
- 0.006 = 0 + 0.006
- ?chance must be a number
- ?p must be a number
- 0.99 = 1 \* 0.99
- ?least must be a number or a date
- 0.99 \> 0.94
- ?budget must be a number or a date
- 0.006 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.99 = 1 \* 0.99
- \[fly Gent Brugge\] = (..."\[\]", fly Gent Brugge)

### plan(0, \[Gent, full, none\], "\[\]", 0, 0, 1, 1)

Clause 21, line 58:

?city = Gent, ?battery = full, ?permit = none

- start(Gent, full, none)

### act(\[Gent, full, none\], \[Brugge, mid, none\], fly Gent Brugge, 1500, 0.006, 0.99, 0.99)

Clause 17, line 39:

?from = Gent, ?a = full, ?to = Brugge, ?b = mid, ?what = fly Gent Brugge, ?seconds = 1500, ?cost = 0.006, ?chance = 0.99, ?comfort = 0.99

- move(Gent, full, Brugge, mid, fly Gent Brugge, 1500, 0.006, 0.99, 0.99)

### act(\[Brugge, mid, none\], \[Oostende, low, none\], public coastline, 1300, 0.006, 0.97, 0.96)

Clause 17, line 39:

?from = Brugge, ?a = mid, ?to = Oostende, ?b = low, ?what = public coastline, ?seconds = 1300, ?cost = 0.006, ?chance = 0.97, ?comfort = 0.96

- move(Brugge, mid, Oostende, low, public coastline, 1300, 0.006, 0.97, 0.96)

### question 1(\[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025)

Clause 26, line 96:

?actions = \[train Gent Brugge, public coastline\], ?time = 2900, ?money = 0.018, ?success = 0.974025

- arrives(\[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025)

### arrives(\[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025)

Clause 23, line 76:

?n = 2, ?battery = mid, ?permit = none, ?actions = \[train Gent Brugge, public coastline\], ?time = 2900, ?money = 0.018, ?success = 0.974025, ?ease = 0.9552

- plan(2, \[Oostende, mid, none\], \[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025, 0.9552)

### plan(2, \[Oostende, mid, none\], \[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025, 0.9552)

Clause 22, line 62:

?n = 1, ?here = \[Brugge, full, none\], ?actions = \[train Gent Brugge\], ?seconds = 1700, ?cost = 0.012, ?chance = 0.999, ?comfort = 0.995, ?there = \[Oostende, mid, none\], ?what = public coastline, ?s = 1200, ?c = 0.006, ?p = 0.975, ?q = 0.96, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 2, ?time = 2900, ?money = 0.018, ?success = 0.974025, ?ease = 0.9552, `Joined0` = \[train Gent Brugge, public coastline\]

- plan(1, \[Brugge, full, none\], \[train Gent Brugge\], 1700, 0.012, 0.999, 0.995)
- act(\[Brugge, full, none\], \[Oostende, mid, none\], public coastline, 1200, 0.006, 0.975, 0.96)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 7
- ?seconds must be a number
- ?s must be a number
- 2900 = 1700 + 1200
- ?cost must be a number
- ?c must be a number
- 0.018 = 0.012 + 0.006
- ?chance must be a number
- ?p must be a number
- 0.974025 = 0.999 \* 0.975
- ?least must be a number or a date
- 0.974025 \> 0.94
- ?budget must be a number or a date
- 0.018 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.9552 = 0.995 \* 0.96
- \[train Gent Brugge, public coastline\] = (...\[train Gent Brugge\], public coastline)

### plan(1, \[Brugge, full, none\], \[train Gent Brugge\], 1700, 0.012, 0.999, 0.995)

Clause 22, line 62:

?n = 0, ?here = \[Gent, full, none\], ?actions = "\[\]", ?seconds = 0, ?cost = 0, ?chance = 1, ?comfort = 1, ?there = \[Brugge, full, none\], ?what = train Gent Brugge, ?s = 1700, ?c = 0.012, ?p = 0.999, ?q = 0.995, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 1, ?time = 1700, ?money = 0.012, ?success = 0.999, ?ease = 0.995, `Joined0` = \[train Gent Brugge\]

- plan(0, \[Gent, full, none\], "\[\]", 0, 0, 1, 1)
- act(\[Gent, full, none\], \[Brugge, full, none\], train Gent Brugge, 1700, 0.012, 0.999, 0.995)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 7
- ?seconds must be a number
- ?s must be a number
- 1700 = 0 + 1700
- ?cost must be a number
- ?c must be a number
- 0.012 = 0 + 0.012
- ?chance must be a number
- ?p must be a number
- 0.999 = 1 \* 0.999
- ?least must be a number or a date
- 0.999 \> 0.94
- ?budget must be a number or a date
- 0.012 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.995 = 1 \* 0.995
- \[train Gent Brugge\] = (..."\[\]", train Gent Brugge)

### act(\[Gent, full, none\], \[Brugge, full, none\], train Gent Brugge, 1700, 0.012, 0.999, 0.995)

Clause 17, line 39:

?from = Gent, ?a = full, ?to = Brugge, ?b = full, ?what = train Gent Brugge, ?seconds = 1700, ?cost = 0.012, ?chance = 0.999, ?comfort = 0.995

- move(Gent, full, Brugge, full, train Gent Brugge, 1700, 0.012, 0.999, 0.995)

### act(\[Brugge, full, none\], \[Oostende, mid, none\], public coastline, 1200, 0.006, 0.975, 0.96)

Clause 17, line 39:

?from = Brugge, ?a = full, ?to = Oostende, ?b = mid, ?what = public coastline, ?seconds = 1200, ?cost = 0.006, ?chance = 0.975, ?comfort = 0.96

- move(Brugge, full, Oostende, mid, public coastline, 1200, 0.006, 0.975, 0.96)

### question 1(\[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475)

Clause 26, line 96:

?actions = \[fly Gent Brugge, top up, public coastline\], ?time = 3100, ?money = 0.015, ?success = 0.96428475

- arrives(\[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475)

### arrives(\[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475)

Clause 23, line 76:

?n = 3, ?battery = mid, ?permit = none, ?actions = \[fly Gent Brugge, top up, public coastline\], ?time = 3100, ?money = 0.015, ?success = 0.96428475, ?ease = 0.931392

- plan(3, \[Oostende, mid, none\], \[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475, 0.931392)

### plan(3, \[Oostende, mid, none\], \[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475, 0.931392)

Clause 22, line 62:

?n = 2, ?here = \[Brugge, full, none\], ?actions = \[fly Gent Brugge, top up\], ?seconds = 1900, ?cost = 0.009, ?chance = 0.98901, ?comfort = 0.9702, ?there = \[Oostende, mid, none\], ?what = public coastline, ?s = 1200, ?c = 0.006, ?p = 0.975, ?q = 0.96, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 3, ?time = 3100, ?money = 0.015, ?success = 0.96428475, ?ease = 0.931392, `Joined0` = \[fly Gent Brugge, top up, public coastline\]

- plan(2, \[Brugge, full, none\], \[fly Gent Brugge, top up\], 1900, 0.009, 0.98901, 0.9702)
- act(\[Brugge, full, none\], \[Oostende, mid, none\], public coastline, 1200, 0.006, 0.975, 0.96)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 7
- ?seconds must be a number
- ?s must be a number
- 3100 = 1900 + 1200
- ?cost must be a number
- ?c must be a number
- 0.015 = 0.009 + 0.006
- ?chance must be a number
- ?p must be a number
- 0.96428475 = 0.98901 \* 0.975
- ?least must be a number or a date
- 0.96428475 \> 0.94
- ?budget must be a number or a date
- 0.015 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.931392 = 0.9702 \* 0.96
- \[fly Gent Brugge, top up, public coastline\] = (...\[fly Gent Brugge, top up\], public coastline)

### plan(2, \[Brugge, full, none\], \[fly Gent Brugge, top up\], 1900, 0.009, 0.98901, 0.9702)

Clause 22, line 62:

?n = 1, ?here = \[Brugge, mid, none\], ?actions = \[fly Gent Brugge\], ?seconds = 1500, ?cost = 0.006, ?chance = 0.99, ?comfort = 0.99, ?there = \[Brugge, full, none\], ?what = top up, ?s = 400, ?c = 0.003, ?p = 0.999, ?q = 0.98, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 2, ?time = 1900, ?money = 0.009, ?success = 0.98901, ?ease = 0.9702, `Joined0` = \[fly Gent Brugge, top up\]

- plan(1, \[Brugge, mid, none\], \[fly Gent Brugge\], 1500, 0.006, 0.99, 0.99)
- act(\[Brugge, mid, none\], \[Brugge, full, none\], top up, 400, 0.003, 0.999, 0.98)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 7
- ?seconds must be a number
- ?s must be a number
- 1900 = 1500 + 400
- ?cost must be a number
- ?c must be a number
- 0.009 = 0.006 + 0.003
- ?chance must be a number
- ?p must be a number
- 0.98901 = 0.99 \* 0.999
- ?least must be a number or a date
- 0.98901 \> 0.94
- ?budget must be a number or a date
- 0.009 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.9702 = 0.99 \* 0.98
- \[fly Gent Brugge, top up\] = (...\[fly Gent Brugge\], top up)

### act(\[Brugge, mid, none\], \[Brugge, full, none\], top up, 400, 0.003, 0.999, 0.98)

Clause 17, line 39:

?from = Brugge, ?a = mid, ?to = Brugge, ?b = full, ?what = top up, ?seconds = 400, ?cost = 0.003, ?chance = 0.999, ?comfort = 0.98

- move(Brugge, mid, Brugge, full, top up, 400, 0.003, 0.999, 0.98)

### question 1(\[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094)

Clause 26, line 96:

?actions = \[fly Gent Brugge, buy permit, public coastline\], ?time = 3250, ?money = 0.014, ?success = 0.941094

- arrives(\[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094)

### arrives(\[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094)

Clause 23, line 76:

?n = 3, ?battery = low, ?permit = yes, ?actions = \[fly Gent Brugge, buy permit, public coastline\], ?time = 3250, ?money = 0.014, ?success = 0.941094, ?ease = 0.9504

- plan(3, \[Oostende, low, yes\], \[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094, 0.9504)

### plan(3, \[Oostende, low, yes\], \[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094, 0.9504)

Clause 22, line 62:

?n = 2, ?here = \[Brugge, mid, yes\], ?actions = \[fly Gent Brugge, buy permit\], ?seconds = 1950, ?cost = 0.008, ?chance = 0.9702, ?comfort = 0.99, ?there = \[Oostende, low, yes\], ?what = public coastline, ?s = 1300, ?c = 0.006, ?p = 0.97, ?q = 0.96, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 3, ?time = 3250, ?money = 0.014, ?success = 0.941094, ?ease = 0.9504, `Joined0` = \[fly Gent Brugge, buy permit, public coastline\]

- plan(2, \[Brugge, mid, yes\], \[fly Gent Brugge, buy permit\], 1950, 0.008, 0.9702, 0.99)
- act(\[Brugge, mid, yes\], \[Oostende, low, yes\], public coastline, 1300, 0.006, 0.97, 0.96)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 7
- ?seconds must be a number
- ?s must be a number
- 3250 = 1950 + 1300
- ?cost must be a number
- ?c must be a number
- 0.014 = 0.008 + 0.006
- ?chance must be a number
- ?p must be a number
- 0.941094 = 0.9702 \* 0.97
- ?least must be a number or a date
- 0.941094 \> 0.94
- ?budget must be a number or a date
- 0.014 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.9504 = 0.99 \* 0.96
- \[fly Gent Brugge, buy permit, public coastline\] = (...\[fly Gent Brugge, buy permit\], public coastline)

### plan(2, \[Brugge, mid, yes\], \[fly Gent Brugge, buy permit\], 1950, 0.008, 0.9702, 0.99)

Clause 22, line 62:

?n = 1, ?here = \[Brugge, mid, none\], ?actions = \[fly Gent Brugge\], ?seconds = 1500, ?cost = 0.006, ?chance = 0.99, ?comfort = 0.99, ?there = \[Brugge, mid, yes\], ?what = buy permit, ?s = 450, ?c = 0.002, ?p = 0.98, ?q = 1, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 2, ?time = 1950, ?money = 0.008, ?success = 0.9702, ?ease = 0.99, `Joined0` = \[fly Gent Brugge, buy permit\]

- plan(1, \[Brugge, mid, none\], \[fly Gent Brugge\], 1500, 0.006, 0.99, 0.99)
- act(\[Brugge, mid, none\], \[Brugge, mid, yes\], buy permit, 450, 0.002, 0.98, 1)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 7
- ?seconds must be a number
- ?s must be a number
- 1950 = 1500 + 450
- ?cost must be a number
- ?c must be a number
- 0.008 = 0.006 + 0.002
- ?chance must be a number
- ?p must be a number
- 0.9702 = 0.99 \* 0.98
- ?least must be a number or a date
- 0.9702 \> 0.94
- ?budget must be a number or a date
- 0.008 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.99 = 0.99 \* 1
- \[fly Gent Brugge, buy permit\] = (...\[fly Gent Brugge\], buy permit)

### act(\[Brugge, mid, none\], \[Brugge, mid, yes\], buy permit, 450, 0.002, 0.98, 1)

Clause 20, line 51:

?city = Brugge, ?what = buy permit, ?seconds = 450, ?cost = 0.002, ?chance = 0.98, ?comfort = 1, ?x = Gent, ?y = full, ?battery = mid, ?z = fly Gent Brugge, ?s = 1500, ?c = 0.006, ?p = 0.99, ?q = 0.99

- permit(Brugge, buy permit, 450, 0.002, 0.98, 1)
- move(Gent, full, Brugge, mid, fly Gent Brugge, 1500, 0.006, 0.99, 0.99)

### act(\[Brugge, mid, yes\], \[Oostende, low, yes\], public coastline, 1300, 0.006, 0.97, 0.96)

Clause 18, line 43:

?from = Brugge, ?a = mid, ?to = Oostende, ?b = low, ?what = public coastline, ?seconds = 1300, ?cost = 0.006, ?chance = 0.97, ?comfort = 0.96

- move(Brugge, mid, Oostende, low, public coastline, 1300, 0.006, 0.97, 0.96)

### question 1(\[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445)

Clause 26, line 96:

?actions = \[train Gent Brugge, buy permit, public coastline\], ?time = 3350, ?money = 0.02, ?success = 0.9545445

- arrives(\[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445)

### arrives(\[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445)

Clause 23, line 76:

?n = 3, ?battery = mid, ?permit = yes, ?actions = \[train Gent Brugge, buy permit, public coastline\], ?time = 3350, ?money = 0.02, ?success = 0.9545445, ?ease = 0.9552

- plan(3, \[Oostende, mid, yes\], \[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445, 0.9552)

### plan(3, \[Oostende, mid, yes\], \[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445, 0.9552)

Clause 22, line 62:

?n = 2, ?here = \[Brugge, full, yes\], ?actions = \[train Gent Brugge, buy permit\], ?seconds = 2150, ?cost = 0.014, ?chance = 0.97902, ?comfort = 0.995, ?there = \[Oostende, mid, yes\], ?what = public coastline, ?s = 1200, ?c = 0.006, ?p = 0.975, ?q = 0.96, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 3, ?time = 3350, ?money = 0.02, ?success = 0.9545445, ?ease = 0.9552, `Joined0` = \[train Gent Brugge, buy permit, public coastline\]

- plan(2, \[Brugge, full, yes\], \[train Gent Brugge, buy permit\], 2150, 0.014, 0.97902, 0.995)
- act(\[Brugge, full, yes\], \[Oostende, mid, yes\], public coastline, 1200, 0.006, 0.975, 0.96)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 7
- ?seconds must be a number
- ?s must be a number
- 3350 = 2150 + 1200
- ?cost must be a number
- ?c must be a number
- 0.02 = 0.014 + 0.006
- ?chance must be a number
- ?p must be a number
- 0.9545445 = 0.97902 \* 0.975
- ?least must be a number or a date
- 0.9545445 \> 0.94
- ?budget must be a number or a date
- 0.02 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.9552 = 0.995 \* 0.96
- \[train Gent Brugge, buy permit, public coastline\] = (...\[train Gent Brugge, buy permit\], public coastline)

### plan(2, \[Brugge, full, yes\], \[train Gent Brugge, buy permit\], 2150, 0.014, 0.97902, 0.995)

Clause 22, line 62:

?n = 1, ?here = \[Brugge, full, none\], ?actions = \[train Gent Brugge\], ?seconds = 1700, ?cost = 0.012, ?chance = 0.999, ?comfort = 0.995, ?there = \[Brugge, full, yes\], ?what = buy permit, ?s = 450, ?c = 0.002, ?p = 0.98, ?q = 1, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 2, ?time = 2150, ?money = 0.014, ?success = 0.97902, ?ease = 0.995, `Joined0` = \[train Gent Brugge, buy permit\]

- plan(1, \[Brugge, full, none\], \[train Gent Brugge\], 1700, 0.012, 0.999, 0.995)
- act(\[Brugge, full, none\], \[Brugge, full, yes\], buy permit, 450, 0.002, 0.98, 1)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 7
- ?seconds must be a number
- ?s must be a number
- 2150 = 1700 + 450
- ?cost must be a number
- ?c must be a number
- 0.014 = 0.012 + 0.002
- ?chance must be a number
- ?p must be a number
- 0.97902 = 0.999 \* 0.98
- ?least must be a number or a date
- 0.97902 \> 0.94
- ?budget must be a number or a date
- 0.014 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.995 = 0.995 \* 1
- \[train Gent Brugge, buy permit\] = (...\[train Gent Brugge\], buy permit)

### act(\[Brugge, full, none\], \[Brugge, full, yes\], buy permit, 450, 0.002, 0.98, 1)

Clause 20, line 51:

?city = Brugge, ?what = buy permit, ?seconds = 450, ?cost = 0.002, ?chance = 0.98, ?comfort = 1, ?x = Gent, ?y = full, ?battery = full, ?z = train Gent Brugge, ?s = 1700, ?c = 0.012, ?p = 0.999, ?q = 0.995

- permit(Brugge, buy permit, 450, 0.002, 0.98, 1)
- move(Gent, full, Brugge, full, train Gent Brugge, 1700, 0.012, 0.999, 0.995)

### act(\[Brugge, full, yes\], \[Oostende, mid, yes\], public coastline, 1200, 0.006, 0.975, 0.96)

Clause 18, line 43:

?from = Brugge, ?a = full, ?to = Oostende, ?b = mid, ?what = public coastline, ?seconds = 1200, ?cost = 0.006, ?chance = 0.975, ?comfort = 0.96

- move(Brugge, full, Oostende, mid, public coastline, 1200, 0.006, 0.975, 0.96)

### question 1(\[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396)

Clause 26, line 96:

?actions = \[train Gent Brugge, buy permit, cross corridor\], ?time = 3050, ?money = 0.018, ?success = 0.9594396

- arrives(\[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396)

### arrives(\[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396)

Clause 23, line 76:

?n = 3, ?battery = mid, ?permit = yes, ?actions = \[train Gent Brugge, buy permit, cross corridor\], ?time = 3050, ?money = 0.018, ?success = 0.9594396, ?ease = 0.995

- plan(3, \[Oostende, mid, yes\], \[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396, 0.995)

### plan(3, \[Oostende, mid, yes\], \[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396, 0.995)

Clause 22, line 62:

?n = 2, ?here = \[Brugge, full, yes\], ?actions = \[train Gent Brugge, buy permit\], ?seconds = 2150, ?cost = 0.014, ?chance = 0.97902, ?comfort = 0.995, ?there = \[Oostende, mid, yes\], ?what = cross corridor, ?s = 900, ?c = 0.004, ?p = 0.98, ?q = 1, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 3, ?time = 3050, ?money = 0.018, ?success = 0.9594396, ?ease = 0.995, `Joined0` = \[train Gent Brugge, buy permit, cross corridor\]

- plan(2, \[Brugge, full, yes\], \[train Gent Brugge, buy permit\], 2150, 0.014, 0.97902, 0.995)
- act(\[Brugge, full, yes\], \[Oostende, mid, yes\], cross corridor, 900, 0.004, 0.98, 1)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 7
- ?seconds must be a number
- ?s must be a number
- 3050 = 2150 + 900
- ?cost must be a number
- ?c must be a number
- 0.018 = 0.014 + 0.004
- ?chance must be a number
- ?p must be a number
- 0.9594396 = 0.97902 \* 0.98
- ?least must be a number or a date
- 0.9594396 \> 0.94
- ?budget must be a number or a date
- 0.018 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.995 = 0.995 \* 1
- \[train Gent Brugge, buy permit, cross corridor\] = (...\[train Gent Brugge, buy permit\], cross corridor)

### act(\[Brugge, full, yes\], \[Oostende, mid, yes\], cross corridor, 900, 0.004, 0.98, 1)

Clause 19, line 47:

?from = Brugge, ?a = full, ?to = Oostende, ?b = mid, ?what = cross corridor, ?seconds = 900, ?cost = 0.004, ?chance = 0.98, ?comfort = 1

- corridor(Brugge, full, Oostende, mid, cross corridor, 900, 0.004, 0.98, 1)

### question 1(\[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055)

Clause 26, line 96:

?actions = \[fly Gent Brugge, top up, buy permit, public coastline\], ?time = 3550, ?money = 0.017, ?success = 0.944999055

- arrives(\[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055)

### arrives(\[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055)

Clause 23, line 76:

?n = 4, ?battery = mid, ?permit = yes, ?actions = \[fly Gent Brugge, top up, buy permit, public coastline\], ?time = 3550, ?money = 0.017, ?success = 0.944999055, ?ease = 0.931392

- plan(4, \[Oostende, mid, yes\], \[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055, 0.931392)

### plan(4, \[Oostende, mid, yes\], \[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055, 0.931392)

Clause 22, line 62:

?n = 3, ?here = \[Brugge, full, yes\], ?actions = \[fly Gent Brugge, top up, buy permit\], ?seconds = 2350, ?cost = 0.011, ?chance = 0.9692298, ?comfort = 0.9702, ?there = \[Oostende, mid, yes\], ?what = public coastline, ?s = 1200, ?c = 0.006, ?p = 0.975, ?q = 0.96, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 4, ?time = 3550, ?money = 0.017, ?success = 0.944999055, ?ease = 0.931392, `Joined0` = \[fly Gent Brugge, top up, buy permit, public coastline\]

- plan(3, \[Brugge, full, yes\], \[fly Gent Brugge, top up, buy permit\], 2350, 0.011, 0.9692298, 0.9702)
- act(\[Brugge, full, yes\], \[Oostende, mid, yes\], public coastline, 1200, 0.006, 0.975, 0.96)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 7
- ?seconds must be a number
- ?s must be a number
- 3550 = 2350 + 1200
- ?cost must be a number
- ?c must be a number
- 0.017 = 0.011 + 0.006
- ?chance must be a number
- ?p must be a number
- 0.944999055 = 0.9692298 \* 0.975
- ?least must be a number or a date
- 0.944999055 \> 0.94
- ?budget must be a number or a date
- 0.017 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.931392 = 0.9702 \* 0.96
- \[fly Gent Brugge, top up, buy permit, public coastline\] = (...\[fly Gent Brugge, top up, buy permit\], public coastline)

### plan(3, \[Brugge, full, yes\], \[fly Gent Brugge, top up, buy permit\], 2350, 0.011, 0.9692298, 0.9702)

Clause 22, line 62:

?n = 2, ?here = \[Brugge, full, none\], ?actions = \[fly Gent Brugge, top up\], ?seconds = 1900, ?cost = 0.009, ?chance = 0.98901, ?comfort = 0.9702, ?there = \[Brugge, full, yes\], ?what = buy permit, ?s = 450, ?c = 0.002, ?p = 0.98, ?q = 1, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 3, ?time = 2350, ?money = 0.011, ?success = 0.9692298, ?ease = 0.9702, `Joined0` = \[fly Gent Brugge, top up, buy permit\]

- plan(2, \[Brugge, full, none\], \[fly Gent Brugge, top up\], 1900, 0.009, 0.98901, 0.9702)
- act(\[Brugge, full, none\], \[Brugge, full, yes\], buy permit, 450, 0.002, 0.98, 1)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 7
- ?seconds must be a number
- ?s must be a number
- 2350 = 1900 + 450
- ?cost must be a number
- ?c must be a number
- 0.011 = 0.009 + 0.002
- ?chance must be a number
- ?p must be a number
- 0.9692298 = 0.98901 \* 0.98
- ?least must be a number or a date
- 0.9692298 \> 0.94
- ?budget must be a number or a date
- 0.011 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.9702 = 0.9702 \* 1
- \[fly Gent Brugge, top up, buy permit\] = (...\[fly Gent Brugge, top up\], buy permit)

### question 1(\[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204)

Clause 26, line 96:

?actions = \[fly Gent Brugge, top up, buy permit, cross corridor\], ?time = 3250, ?money = 0.015, ?success = 0.949845204

- arrives(\[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204)

### arrives(\[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204)

Clause 23, line 76:

?n = 4, ?battery = mid, ?permit = yes, ?actions = \[fly Gent Brugge, top up, buy permit, cross corridor\], ?time = 3250, ?money = 0.015, ?success = 0.949845204, ?ease = 0.9702

- plan(4, \[Oostende, mid, yes\], \[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204, 0.9702)

### plan(4, \[Oostende, mid, yes\], \[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204, 0.9702)

Clause 22, line 62:

?n = 3, ?here = \[Brugge, full, yes\], ?actions = \[fly Gent Brugge, top up, buy permit\], ?seconds = 2350, ?cost = 0.011, ?chance = 0.9692298, ?comfort = 0.9702, ?there = \[Oostende, mid, yes\], ?what = cross corridor, ?s = 900, ?c = 0.004, ?p = 0.98, ?q = 1, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 4, ?time = 3250, ?money = 0.015, ?success = 0.949845204, ?ease = 0.9702, `Joined0` = \[fly Gent Brugge, top up, buy permit, cross corridor\]

- plan(3, \[Brugge, full, yes\], \[fly Gent Brugge, top up, buy permit\], 2350, 0.011, 0.9692298, 0.9702)
- act(\[Brugge, full, yes\], \[Oostende, mid, yes\], cross corridor, 900, 0.004, 0.98, 1)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 7
- ?seconds must be a number
- ?s must be a number
- 3250 = 2350 + 900
- ?cost must be a number
- ?c must be a number
- 0.015 = 0.011 + 0.004
- ?chance must be a number
- ?p must be a number
- 0.949845204 = 0.9692298 \* 0.98
- ?least must be a number or a date
- 0.949845204 \> 0.94
- ?budget must be a number or a date
- 0.015 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.9702 = 0.9702 \* 1
- \[fly Gent Brugge, top up, buy permit, cross corridor\] = (...\[fly Gent Brugge, top up, buy permit\], cross corridor)

### question 1(\[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055)

Clause 26, line 96:

?actions = \[fly Gent Brugge, buy permit, top up, public coastline\], ?time = 3550, ?money = 0.017, ?success = 0.944999055

- arrives(\[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055)

### arrives(\[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055)

Clause 23, line 76:

?n = 4, ?battery = mid, ?permit = yes, ?actions = \[fly Gent Brugge, buy permit, top up, public coastline\], ?time = 3550, ?money = 0.017, ?success = 0.944999055, ?ease = 0.931392

- plan(4, \[Oostende, mid, yes\], \[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055, 0.931392)

### plan(4, \[Oostende, mid, yes\], \[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055, 0.931392)

Clause 22, line 62:

?n = 3, ?here = \[Brugge, full, yes\], ?actions = \[fly Gent Brugge, buy permit, top up\], ?seconds = 2350, ?cost = 0.011, ?chance = 0.9692298, ?comfort = 0.9702, ?there = \[Oostende, mid, yes\], ?what = public coastline, ?s = 1200, ?c = 0.006, ?p = 0.975, ?q = 0.96, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 4, ?time = 3550, ?money = 0.017, ?success = 0.944999055, ?ease = 0.931392, `Joined0` = \[fly Gent Brugge, buy permit, top up, public coastline\]

- plan(3, \[Brugge, full, yes\], \[fly Gent Brugge, buy permit, top up\], 2350, 0.011, 0.9692298, 0.9702)
- act(\[Brugge, full, yes\], \[Oostende, mid, yes\], public coastline, 1200, 0.006, 0.975, 0.96)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 7
- ?seconds must be a number
- ?s must be a number
- 3550 = 2350 + 1200
- ?cost must be a number
- ?c must be a number
- 0.017 = 0.011 + 0.006
- ?chance must be a number
- ?p must be a number
- 0.944999055 = 0.9692298 \* 0.975
- ?least must be a number or a date
- 0.944999055 \> 0.94
- ?budget must be a number or a date
- 0.017 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.931392 = 0.9702 \* 0.96
- \[fly Gent Brugge, buy permit, top up, public coastline\] = (...\[fly Gent Brugge, buy permit, top up\], public coastline)

### plan(3, \[Brugge, full, yes\], \[fly Gent Brugge, buy permit, top up\], 2350, 0.011, 0.9692298, 0.9702)

Clause 22, line 62:

?n = 2, ?here = \[Brugge, mid, yes\], ?actions = \[fly Gent Brugge, buy permit\], ?seconds = 1950, ?cost = 0.008, ?chance = 0.9702, ?comfort = 0.99, ?there = \[Brugge, full, yes\], ?what = top up, ?s = 400, ?c = 0.003, ?p = 0.999, ?q = 0.98, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 3, ?time = 2350, ?money = 0.011, ?success = 0.9692298, ?ease = 0.9702, `Joined0` = \[fly Gent Brugge, buy permit, top up\]

- plan(2, \[Brugge, mid, yes\], \[fly Gent Brugge, buy permit\], 1950, 0.008, 0.9702, 0.99)
- act(\[Brugge, mid, yes\], \[Brugge, full, yes\], top up, 400, 0.003, 0.999, 0.98)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 7
- ?seconds must be a number
- ?s must be a number
- 2350 = 1950 + 400
- ?cost must be a number
- ?c must be a number
- 0.011 = 0.008 + 0.003
- ?chance must be a number
- ?p must be a number
- 0.9692298 = 0.9702 \* 0.999
- ?least must be a number or a date
- 0.9692298 \> 0.94
- ?budget must be a number or a date
- 0.011 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.9702 = 0.99 \* 0.98
- \[fly Gent Brugge, buy permit, top up\] = (...\[fly Gent Brugge, buy permit\], top up)

### act(\[Brugge, mid, yes\], \[Brugge, full, yes\], top up, 400, 0.003, 0.999, 0.98)

Clause 18, line 43:

?from = Brugge, ?a = mid, ?to = Brugge, ?b = full, ?what = top up, ?seconds = 400, ?cost = 0.003, ?chance = 0.999, ?comfort = 0.98

- move(Brugge, mid, Brugge, full, top up, 400, 0.003, 0.999, 0.98)

### question 1(\[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204)

Clause 26, line 96:

?actions = \[fly Gent Brugge, buy permit, top up, cross corridor\], ?time = 3250, ?money = 0.015, ?success = 0.949845204

- arrives(\[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204)

### arrives(\[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204)

Clause 23, line 76:

?n = 4, ?battery = mid, ?permit = yes, ?actions = \[fly Gent Brugge, buy permit, top up, cross corridor\], ?time = 3250, ?money = 0.015, ?success = 0.949845204, ?ease = 0.9702

- plan(4, \[Oostende, mid, yes\], \[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204, 0.9702)

### plan(4, \[Oostende, mid, yes\], \[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204, 0.9702)

Clause 22, line 62:

?n = 3, ?here = \[Brugge, full, yes\], ?actions = \[fly Gent Brugge, buy permit, top up\], ?seconds = 2350, ?cost = 0.011, ?chance = 0.9692298, ?comfort = 0.9702, ?there = \[Oostende, mid, yes\], ?what = cross corridor, ?s = 900, ?c = 0.004, ?p = 0.98, ?q = 1, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 4, ?time = 3250, ?money = 0.015, ?success = 0.949845204, ?ease = 0.9702, `Joined0` = \[fly Gent Brugge, buy permit, top up, cross corridor\]

- plan(3, \[Brugge, full, yes\], \[fly Gent Brugge, buy permit, top up\], 2350, 0.011, 0.9692298, 0.9702)
- act(\[Brugge, full, yes\], \[Oostende, mid, yes\], cross corridor, 900, 0.004, 0.98, 1)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 7
- ?seconds must be a number
- ?s must be a number
- 3250 = 2350 + 900
- ?cost must be a number
- ?c must be a number
- 0.015 = 0.011 + 0.004
- ?chance must be a number
- ?p must be a number
- 0.949845204 = 0.9692298 \* 0.98
- ?least must be a number or a date
- 0.949845204 \> 0.94
- ?budget must be a number or a date
- 0.015 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.9702 = 0.9702 \* 1
- \[fly Gent Brugge, buy permit, top up, cross corridor\] = (...\[fly Gent Brugge, buy permit, top up\], cross corridor)

### question 1(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025)

Clause 26, line 96:

?actions = \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], ?time = 5000, ?money = 0.024, ?success = 0.9546419025

- arrives(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025)

### arrives(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025)

Clause 23, line 76:

?n = 4, ?battery = mid, ?permit = none, ?actions = \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], ?time = 5000, ?money = 0.024, ?success = 0.9546419025, ?ease = 0.91266912

- plan(4, \[Oostende, mid, none\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025, 0.91266912)

### plan(4, \[Oostende, mid, none\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025, 0.91266912)

Clause 22, line 62:

?n = 3, ?here = \[Brugge, full, none\], ?actions = \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge\], ?seconds = 3800, ?cost = 0.018, ?chance = 0.9791199, ?comfort = 0.950697, ?there = \[Oostende, mid, none\], ?what = public coastline, ?s = 1200, ?c = 0.006, ?p = 0.975, ?q = 0.96, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 4, ?time = 5000, ?money = 0.024, ?success = 0.9546419025, ?ease = 0.91266912, `Joined0` = \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\]

- plan(3, \[Brugge, full, none\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge\], 3800, 0.018, 0.9791199, 0.950697)
- act(\[Brugge, full, none\], \[Oostende, mid, none\], public coastline, 1200, 0.006, 0.975, 0.96)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 7
- ?seconds must be a number
- ?s must be a number
- 5000 = 3800 + 1200
- ?cost must be a number
- ?c must be a number
- 0.024 = 0.018 + 0.006
- ?chance must be a number
- ?p must be a number
- 0.9546419025 = 0.9791199 \* 0.975
- ?least must be a number or a date
- 0.9546419025 \> 0.94
- ?budget must be a number or a date
- 0.024 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.91266912 = 0.950697 \* 0.96
- \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\] = (...\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge\], public coastline)

### plan(3, \[Brugge, full, none\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge\], 3800, 0.018, 0.9791199, 0.950697)

Clause 22, line 62:

?n = 2, ?here = \[Brugge, low, none\], ?actions = \[fly Gent Kortrijk, fly Kortrijk Brugge\], ?seconds = 3200, ?cost = 0.014, ?chance = 0.9801, ?comfort = 0.9801, ?there = \[Brugge, full, none\], ?what = quick charge, ?s = 600, ?c = 0.004, ?p = 0.999, ?q = 0.97, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 3, ?time = 3800, ?money = 0.018, ?success = 0.9791199, ?ease = 0.950697, `Joined0` = \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge\]

- plan(2, \[Brugge, low, none\], \[fly Gent Kortrijk, fly Kortrijk Brugge\], 3200, 0.014, 0.9801, 0.9801)
- act(\[Brugge, low, none\], \[Brugge, full, none\], quick charge, 600, 0.004, 0.999, 0.97)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 7
- ?seconds must be a number
- ?s must be a number
- 3800 = 3200 + 600
- ?cost must be a number
- ?c must be a number
- 0.018 = 0.014 + 0.004
- ?chance must be a number
- ?p must be a number
- 0.9791199 = 0.9801 \* 0.999
- ?least must be a number or a date
- 0.9791199 \> 0.94
- ?budget must be a number or a date
- 0.018 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.950697 = 0.9801 \* 0.97
- \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge\] = (...\[fly Gent Kortrijk, fly Kortrijk Brugge\], quick charge)

### plan(2, \[Brugge, low, none\], \[fly Gent Kortrijk, fly Kortrijk Brugge\], 3200, 0.014, 0.9801, 0.9801)

Clause 22, line 62:

?n = 1, ?here = \[Kortrijk, mid, none\], ?actions = \[fly Gent Kortrijk\], ?seconds = 1600, ?cost = 0.007, ?chance = 0.99, ?comfort = 0.99, ?there = \[Brugge, low, none\], ?what = fly Kortrijk Brugge, ?s = 1600, ?c = 0.007, ?p = 0.99, ?q = 0.99, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 2, ?time = 3200, ?money = 0.014, ?success = 0.9801, ?ease = 0.9801, `Joined0` = \[fly Gent Kortrijk, fly Kortrijk Brugge\]

- plan(1, \[Kortrijk, mid, none\], \[fly Gent Kortrijk\], 1600, 0.007, 0.99, 0.99)
- act(\[Kortrijk, mid, none\], \[Brugge, low, none\], fly Kortrijk Brugge, 1600, 0.007, 0.99, 0.99)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 7
- ?seconds must be a number
- ?s must be a number
- 3200 = 1600 + 1600
- ?cost must be a number
- ?c must be a number
- 0.014 = 0.007 + 0.007
- ?chance must be a number
- ?p must be a number
- 0.9801 = 0.99 \* 0.99
- ?least must be a number or a date
- 0.9801 \> 0.94
- ?budget must be a number or a date
- 0.014 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.9801 = 0.99 \* 0.99
- \[fly Gent Kortrijk, fly Kortrijk Brugge\] = (...\[fly Gent Kortrijk\], fly Kortrijk Brugge)

### plan(1, \[Kortrijk, mid, none\], \[fly Gent Kortrijk\], 1600, 0.007, 0.99, 0.99)

Clause 22, line 62:

?n = 0, ?here = \[Gent, full, none\], ?actions = "\[\]", ?seconds = 0, ?cost = 0, ?chance = 1, ?comfort = 1, ?there = \[Kortrijk, mid, none\], ?what = fly Gent Kortrijk, ?s = 1600, ?c = 0.007, ?p = 0.99, ?q = 0.99, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 1, ?time = 1600, ?money = 0.007, ?success = 0.99, ?ease = 0.99, `Joined0` = \[fly Gent Kortrijk\]

- plan(0, \[Gent, full, none\], "\[\]", 0, 0, 1, 1)
- act(\[Gent, full, none\], \[Kortrijk, mid, none\], fly Gent Kortrijk, 1600, 0.007, 0.99, 0.99)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 7
- ?seconds must be a number
- ?s must be a number
- 1600 = 0 + 1600
- ?cost must be a number
- ?c must be a number
- 0.007 = 0 + 0.007
- ?chance must be a number
- ?p must be a number
- 0.99 = 1 \* 0.99
- ?least must be a number or a date
- 0.99 \> 0.94
- ?budget must be a number or a date
- 0.007 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.99 = 1 \* 0.99
- \[fly Gent Kortrijk\] = (..."\[\]", fly Gent Kortrijk)

### act(\[Gent, full, none\], \[Kortrijk, mid, none\], fly Gent Kortrijk, 1600, 0.007, 0.99, 0.99)

Clause 17, line 39:

?from = Gent, ?a = full, ?to = Kortrijk, ?b = mid, ?what = fly Gent Kortrijk, ?seconds = 1600, ?cost = 0.007, ?chance = 0.99, ?comfort = 0.99

- move(Gent, full, Kortrijk, mid, fly Gent Kortrijk, 1600, 0.007, 0.99, 0.99)

### act(\[Kortrijk, mid, none\], \[Brugge, low, none\], fly Kortrijk Brugge, 1600, 0.007, 0.99, 0.99)

Clause 17, line 39:

?from = Kortrijk, ?a = mid, ?to = Brugge, ?b = low, ?what = fly Kortrijk Brugge, ?seconds = 1600, ?cost = 0.007, ?chance = 0.99, ?comfort = 0.99

- move(Kortrijk, mid, Brugge, low, fly Kortrijk Brugge, 1600, 0.007, 0.99, 0.99)

### act(\[Brugge, low, none\], \[Brugge, full, none\], quick charge, 600, 0.004, 0.999, 0.97)

Clause 17, line 39:

?from = Brugge, ?a = low, ?to = Brugge, ?b = full, ?what = quick charge, ?seconds = 600, ?cost = 0.004, ?chance = 0.999, ?comfort = 0.97

- move(Brugge, low, Brugge, full, quick charge, 600, 0.004, 0.999, 0.97)

### question 1(\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545)

Clause 26, line 96:

?actions = \[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], ?time = 3500, ?money = 0.02, ?success = 0.94356004545

- arrives(\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545)

### arrives(\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545)

Clause 23, line 76:

?n = 4, ?battery = mid, ?permit = yes, ?actions = \[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], ?time = 3500, ?money = 0.02, ?success = 0.94356004545, ?ease = 0.86526

- plan(4, \[Oostende, mid, yes\], \[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545, 0.86526)

### plan(4, \[Oostende, mid, yes\], \[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545, 0.86526)

Clause 22, line 62:

?n = 3, ?here = \[Kortrijk, full, yes\], ?actions = \[fly Gent Kortrijk, emergency charge, get zone permit\], ?seconds = 2400, ?cost = 0.011, ?chance = 0.98802099, ?comfort = 0.9405, ?there = \[Oostende, mid, yes\], ?what = direct corridor, ?s = 1100, ?c = 0.009, ?p = 0.955, ?q = 0.92, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 4, ?time = 3500, ?money = 0.02, ?success = 0.94356004545, ?ease = 0.86526, `Joined0` = \[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\]

- plan(3, \[Kortrijk, full, yes\], \[fly Gent Kortrijk, emergency charge, get zone permit\], 2400, 0.011, 0.98802099, 0.9405)
- act(\[Kortrijk, full, yes\], \[Oostende, mid, yes\], direct corridor, 1100, 0.009, 0.955, 0.92)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 7
- ?seconds must be a number
- ?s must be a number
- 3500 = 2400 + 1100
- ?cost must be a number
- ?c must be a number
- 0.02 = 0.011 + 0.009
- ?chance must be a number
- ?p must be a number
- 0.94356004545 = 0.98802099 \* 0.955
- ?least must be a number or a date
- 0.94356004545 \> 0.94
- ?budget must be a number or a date
- 0.02 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.86526 = 0.9405 \* 0.92
- \[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\] = (...\[fly Gent Kortrijk, emergency charge, get zone permit\], direct corridor)

### plan(3, \[Kortrijk, full, yes\], \[fly Gent Kortrijk, emergency charge, get zone permit\], 2400, 0.011, 0.98802099, 0.9405)

Clause 22, line 62:

?n = 2, ?here = \[Kortrijk, full, none\], ?actions = \[fly Gent Kortrijk, emergency charge\], ?seconds = 2100, ?cost = 0.01, ?chance = 0.98901, ?comfort = 0.9405, ?there = \[Kortrijk, full, yes\], ?what = get zone permit, ?s = 300, ?c = 0.001, ?p = 0.999, ?q = 1, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 3, ?time = 2400, ?money = 0.011, ?success = 0.98802099, ?ease = 0.9405, `Joined0` = \[fly Gent Kortrijk, emergency charge, get zone permit\]

- plan(2, \[Kortrijk, full, none\], \[fly Gent Kortrijk, emergency charge\], 2100, 0.01, 0.98901, 0.9405)
- act(\[Kortrijk, full, none\], \[Kortrijk, full, yes\], get zone permit, 300, 0.001, 0.999, 1)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 7
- ?seconds must be a number
- ?s must be a number
- 2400 = 2100 + 300
- ?cost must be a number
- ?c must be a number
- 0.011 = 0.01 + 0.001
- ?chance must be a number
- ?p must be a number
- 0.98802099 = 0.98901 \* 0.999
- ?least must be a number or a date
- 0.98802099 \> 0.94
- ?budget must be a number or a date
- 0.011 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.9405 = 0.9405 \* 1
- \[fly Gent Kortrijk, emergency charge, get zone permit\] = (...\[fly Gent Kortrijk, emergency charge\], get zone permit)

### plan(2, \[Kortrijk, full, none\], \[fly Gent Kortrijk, emergency charge\], 2100, 0.01, 0.98901, 0.9405)

Clause 22, line 62:

?n = 1, ?here = \[Kortrijk, mid, none\], ?actions = \[fly Gent Kortrijk\], ?seconds = 1600, ?cost = 0.007, ?chance = 0.99, ?comfort = 0.99, ?there = \[Kortrijk, full, none\], ?what = emergency charge, ?s = 500, ?c = 0.003, ?p = 0.999, ?q = 0.95, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 2, ?time = 2100, ?money = 0.01, ?success = 0.98901, ?ease = 0.9405, `Joined0` = \[fly Gent Kortrijk, emergency charge\]

- plan(1, \[Kortrijk, mid, none\], \[fly Gent Kortrijk\], 1600, 0.007, 0.99, 0.99)
- act(\[Kortrijk, mid, none\], \[Kortrijk, full, none\], emergency charge, 500, 0.003, 0.999, 0.95)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 7
- ?seconds must be a number
- ?s must be a number
- 2100 = 1600 + 500
- ?cost must be a number
- ?c must be a number
- 0.01 = 0.007 + 0.003
- ?chance must be a number
- ?p must be a number
- 0.98901 = 0.99 \* 0.999
- ?least must be a number or a date
- 0.98901 \> 0.94
- ?budget must be a number or a date
- 0.01 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.9405 = 0.99 \* 0.95
- \[fly Gent Kortrijk, emergency charge\] = (...\[fly Gent Kortrijk\], emergency charge)

### act(\[Kortrijk, mid, none\], \[Kortrijk, full, none\], emergency charge, 500, 0.003, 0.999, 0.95)

Clause 17, line 39:

?from = Kortrijk, ?a = mid, ?to = Kortrijk, ?b = full, ?what = emergency charge, ?seconds = 500, ?cost = 0.003, ?chance = 0.999, ?comfort = 0.95

- move(Kortrijk, mid, Kortrijk, full, emergency charge, 500, 0.003, 0.999, 0.95)

### act(\[Kortrijk, full, none\], \[Kortrijk, full, yes\], get zone permit, 300, 0.001, 0.999, 1)

Clause 20, line 51:

?city = Kortrijk, ?what = get zone permit, ?seconds = 300, ?cost = 0.001, ?chance = 0.999, ?comfort = 1, ?x = Kortrijk, ?y = mid, ?battery = full, ?z = emergency charge, ?s = 500, ?c = 0.003, ?p = 0.999, ?q = 0.95

- permit(Kortrijk, get zone permit, 300, 0.001, 0.999, 1)
- move(Kortrijk, mid, Kortrijk, full, emergency charge, 500, 0.003, 0.999, 0.95)

### act(\[Kortrijk, full, yes\], \[Oostende, mid, yes\], direct corridor, 1100, 0.009, 0.955, 0.92)

Clause 19, line 47:

?from = Kortrijk, ?a = full, ?to = Oostende, ?b = mid, ?what = direct corridor, ?seconds = 1100, ?cost = 0.009, ?chance = 0.955, ?comfort = 0.92

- corridor(Kortrijk, full, Oostende, mid, direct corridor, 1100, 0.009, 0.955, 0.92)

### question 1(\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545)

Clause 26, line 96:

?actions = \[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], ?time = 3500, ?money = 0.02, ?success = 0.94356004545

- arrives(\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545)

### arrives(\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545)

Clause 23, line 76:

?n = 4, ?battery = mid, ?permit = yes, ?actions = \[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], ?time = 3500, ?money = 0.02, ?success = 0.94356004545, ?ease = 0.86526

- plan(4, \[Oostende, mid, yes\], \[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545, 0.86526)

### plan(4, \[Oostende, mid, yes\], \[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545, 0.86526)

Clause 22, line 62:

?n = 3, ?here = \[Kortrijk, full, yes\], ?actions = \[fly Gent Kortrijk, get zone permit, emergency charge\], ?seconds = 2400, ?cost = 0.011, ?chance = 0.98802099, ?comfort = 0.9405, ?there = \[Oostende, mid, yes\], ?what = direct corridor, ?s = 1100, ?c = 0.009, ?p = 0.955, ?q = 0.92, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 4, ?time = 3500, ?money = 0.02, ?success = 0.94356004545, ?ease = 0.86526, `Joined0` = \[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\]

- plan(3, \[Kortrijk, full, yes\], \[fly Gent Kortrijk, get zone permit, emergency charge\], 2400, 0.011, 0.98802099, 0.9405)
- act(\[Kortrijk, full, yes\], \[Oostende, mid, yes\], direct corridor, 1100, 0.009, 0.955, 0.92)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 7
- ?seconds must be a number
- ?s must be a number
- 3500 = 2400 + 1100
- ?cost must be a number
- ?c must be a number
- 0.02 = 0.011 + 0.009
- ?chance must be a number
- ?p must be a number
- 0.94356004545 = 0.98802099 \* 0.955
- ?least must be a number or a date
- 0.94356004545 \> 0.94
- ?budget must be a number or a date
- 0.02 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.86526 = 0.9405 \* 0.92
- \[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\] = (...\[fly Gent Kortrijk, get zone permit, emergency charge\], direct corridor)

### plan(3, \[Kortrijk, full, yes\], \[fly Gent Kortrijk, get zone permit, emergency charge\], 2400, 0.011, 0.98802099, 0.9405)

Clause 22, line 62:

?n = 2, ?here = \[Kortrijk, mid, yes\], ?actions = \[fly Gent Kortrijk, get zone permit\], ?seconds = 1900, ?cost = 0.008, ?chance = 0.98901, ?comfort = 0.99, ?there = \[Kortrijk, full, yes\], ?what = emergency charge, ?s = 500, ?c = 0.003, ?p = 0.999, ?q = 0.95, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 3, ?time = 2400, ?money = 0.011, ?success = 0.98802099, ?ease = 0.9405, `Joined0` = \[fly Gent Kortrijk, get zone permit, emergency charge\]

- plan(2, \[Kortrijk, mid, yes\], \[fly Gent Kortrijk, get zone permit\], 1900, 0.008, 0.98901, 0.99)
- act(\[Kortrijk, mid, yes\], \[Kortrijk, full, yes\], emergency charge, 500, 0.003, 0.999, 0.95)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 7
- ?seconds must be a number
- ?s must be a number
- 2400 = 1900 + 500
- ?cost must be a number
- ?c must be a number
- 0.011 = 0.008 + 0.003
- ?chance must be a number
- ?p must be a number
- 0.98802099 = 0.98901 \* 0.999
- ?least must be a number or a date
- 0.98802099 \> 0.94
- ?budget must be a number or a date
- 0.011 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.9405 = 0.99 \* 0.95
- \[fly Gent Kortrijk, get zone permit, emergency charge\] = (...\[fly Gent Kortrijk, get zone permit\], emergency charge)

### plan(2, \[Kortrijk, mid, yes\], \[fly Gent Kortrijk, get zone permit\], 1900, 0.008, 0.98901, 0.99)

Clause 22, line 62:

?n = 1, ?here = \[Kortrijk, mid, none\], ?actions = \[fly Gent Kortrijk\], ?seconds = 1600, ?cost = 0.007, ?chance = 0.99, ?comfort = 0.99, ?there = \[Kortrijk, mid, yes\], ?what = get zone permit, ?s = 300, ?c = 0.001, ?p = 0.999, ?q = 1, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 2, ?time = 1900, ?money = 0.008, ?success = 0.98901, ?ease = 0.99, `Joined0` = \[fly Gent Kortrijk, get zone permit\]

- plan(1, \[Kortrijk, mid, none\], \[fly Gent Kortrijk\], 1600, 0.007, 0.99, 0.99)
- act(\[Kortrijk, mid, none\], \[Kortrijk, mid, yes\], get zone permit, 300, 0.001, 0.999, 1)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 7
- ?seconds must be a number
- ?s must be a number
- 1900 = 1600 + 300
- ?cost must be a number
- ?c must be a number
- 0.008 = 0.007 + 0.001
- ?chance must be a number
- ?p must be a number
- 0.98901 = 0.99 \* 0.999
- ?least must be a number or a date
- 0.98901 \> 0.94
- ?budget must be a number or a date
- 0.008 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.99 = 0.99 \* 1
- \[fly Gent Kortrijk, get zone permit\] = (...\[fly Gent Kortrijk\], get zone permit)

### act(\[Kortrijk, mid, none\], \[Kortrijk, mid, yes\], get zone permit, 300, 0.001, 0.999, 1)

Clause 20, line 51:

?city = Kortrijk, ?what = get zone permit, ?seconds = 300, ?cost = 0.001, ?chance = 0.999, ?comfort = 1, ?x = Gent, ?y = full, ?battery = mid, ?z = fly Gent Kortrijk, ?s = 1600, ?c = 0.007, ?p = 0.99, ?q = 0.99

- permit(Kortrijk, get zone permit, 300, 0.001, 0.999, 1)
- move(Gent, full, Kortrijk, mid, fly Gent Kortrijk, 1600, 0.007, 0.99, 0.99)

### act(\[Kortrijk, mid, yes\], \[Kortrijk, full, yes\], emergency charge, 500, 0.003, 0.999, 0.95)

Clause 18, line 43:

?from = Kortrijk, ?a = mid, ?to = Kortrijk, ?b = full, ?what = emergency charge, ?seconds = 500, ?cost = 0.003, ?chance = 0.999, ?comfort = 0.95

- move(Kortrijk, mid, Kortrijk, full, emergency charge, 500, 0.003, 0.999, 0.95)

### question 1(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196)

Clause 26, line 96:

?actions = \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], ?time = 5150, ?money = 0.024, ?success = 0.94034675196

- arrives(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196)

### arrives(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196)

Clause 23, line 76:

?n = 5, ?battery = mid, ?permit = yes, ?actions = \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], ?time = 5150, ?money = 0.024, ?success = 0.94034675196, ?ease = 0.950697

- plan(5, \[Oostende, mid, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196, 0.950697)

### plan(5, \[Oostende, mid, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196, 0.950697)

Clause 22, line 62:

?n = 4, ?here = \[Brugge, full, yes\], ?actions = \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit\], ?seconds = 4250, ?cost = 0.02, ?chance = 0.959537502, ?comfort = 0.950697, ?there = \[Oostende, mid, yes\], ?what = cross corridor, ?s = 900, ?c = 0.004, ?p = 0.98, ?q = 1, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 5, ?time = 5150, ?money = 0.024, ?success = 0.94034675196, ?ease = 0.950697, `Joined0` = \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\]

- plan(4, \[Brugge, full, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit\], 4250, 0.02, 0.959537502, 0.950697)
- act(\[Brugge, full, yes\], \[Oostende, mid, yes\], cross corridor, 900, 0.004, 0.98, 1)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 7
- ?seconds must be a number
- ?s must be a number
- 5150 = 4250 + 900
- ?cost must be a number
- ?c must be a number
- 0.024 = 0.02 + 0.004
- ?chance must be a number
- ?p must be a number
- 0.94034675196 = 0.959537502 \* 0.98
- ?least must be a number or a date
- 0.94034675196 \> 0.94
- ?budget must be a number or a date
- 0.024 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.950697 = 0.950697 \* 1
- \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\] = (...\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit\], cross corridor)

### plan(4, \[Brugge, full, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit\], 4250, 0.02, 0.959537502, 0.950697)

Clause 22, line 62:

?n = 3, ?here = \[Brugge, full, none\], ?actions = \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge\], ?seconds = 3800, ?cost = 0.018, ?chance = 0.9791199, ?comfort = 0.950697, ?there = \[Brugge, full, yes\], ?what = buy permit, ?s = 450, ?c = 0.002, ?p = 0.98, ?q = 1, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 4, ?time = 4250, ?money = 0.02, ?success = 0.959537502, ?ease = 0.950697, `Joined0` = \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit\]

- plan(3, \[Brugge, full, none\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge\], 3800, 0.018, 0.9791199, 0.950697)
- act(\[Brugge, full, none\], \[Brugge, full, yes\], buy permit, 450, 0.002, 0.98, 1)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 7
- ?seconds must be a number
- ?s must be a number
- 4250 = 3800 + 450
- ?cost must be a number
- ?c must be a number
- 0.02 = 0.018 + 0.002
- ?chance must be a number
- ?p must be a number
- 0.959537502 = 0.9791199 \* 0.98
- ?least must be a number or a date
- 0.959537502 \> 0.94
- ?budget must be a number or a date
- 0.02 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.950697 = 0.950697 \* 1
- \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit\] = (...\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge\], buy permit)

### question 1(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196)

Clause 26, line 96:

?actions = \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], ?time = 5150, ?money = 0.024, ?success = 0.94034675196

- arrives(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196)

### arrives(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196)

Clause 23, line 76:

?n = 5, ?battery = mid, ?permit = yes, ?actions = \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], ?time = 5150, ?money = 0.024, ?success = 0.94034675196, ?ease = 0.950697

- plan(5, \[Oostende, mid, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196, 0.950697)

### plan(5, \[Oostende, mid, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196, 0.950697)

Clause 22, line 62:

?n = 4, ?here = \[Brugge, full, yes\], ?actions = \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge\], ?seconds = 4250, ?cost = 0.02, ?chance = 0.959537502, ?comfort = 0.950697, ?there = \[Oostende, mid, yes\], ?what = cross corridor, ?s = 900, ?c = 0.004, ?p = 0.98, ?q = 1, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 5, ?time = 5150, ?money = 0.024, ?success = 0.94034675196, ?ease = 0.950697, `Joined0` = \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\]

- plan(4, \[Brugge, full, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge\], 4250, 0.02, 0.959537502, 0.950697)
- act(\[Brugge, full, yes\], \[Oostende, mid, yes\], cross corridor, 900, 0.004, 0.98, 1)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 7
- ?seconds must be a number
- ?s must be a number
- 5150 = 4250 + 900
- ?cost must be a number
- ?c must be a number
- 0.024 = 0.02 + 0.004
- ?chance must be a number
- ?p must be a number
- 0.94034675196 = 0.959537502 \* 0.98
- ?least must be a number or a date
- 0.94034675196 \> 0.94
- ?budget must be a number or a date
- 0.024 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.950697 = 0.950697 \* 1
- \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\] = (...\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge\], cross corridor)

### plan(4, \[Brugge, full, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge\], 4250, 0.02, 0.959537502, 0.950697)

Clause 22, line 62:

?n = 3, ?here = \[Brugge, low, yes\], ?actions = \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit\], ?seconds = 3650, ?cost = 0.016, ?chance = 0.960498, ?comfort = 0.9801, ?there = \[Brugge, full, yes\], ?what = quick charge, ?s = 600, ?c = 0.004, ?p = 0.999, ?q = 0.97, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 4, ?time = 4250, ?money = 0.02, ?success = 0.959537502, ?ease = 0.950697, `Joined0` = \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge\]

- plan(3, \[Brugge, low, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit\], 3650, 0.016, 0.960498, 0.9801)
- act(\[Brugge, low, yes\], \[Brugge, full, yes\], quick charge, 600, 0.004, 0.999, 0.97)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 7
- ?seconds must be a number
- ?s must be a number
- 4250 = 3650 + 600
- ?cost must be a number
- ?c must be a number
- 0.02 = 0.016 + 0.004
- ?chance must be a number
- ?p must be a number
- 0.959537502 = 0.960498 \* 0.999
- ?least must be a number or a date
- 0.959537502 \> 0.94
- ?budget must be a number or a date
- 0.02 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.950697 = 0.9801 \* 0.97
- \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge\] = (...\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit\], quick charge)

### plan(3, \[Brugge, low, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit\], 3650, 0.016, 0.960498, 0.9801)

Clause 22, line 62:

?n = 2, ?here = \[Brugge, low, none\], ?actions = \[fly Gent Kortrijk, fly Kortrijk Brugge\], ?seconds = 3200, ?cost = 0.014, ?chance = 0.9801, ?comfort = 0.9801, ?there = \[Brugge, low, yes\], ?what = buy permit, ?s = 450, ?c = 0.002, ?p = 0.98, ?q = 1, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 3, ?time = 3650, ?money = 0.016, ?success = 0.960498, ?ease = 0.9801, `Joined0` = \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit\]

- plan(2, \[Brugge, low, none\], \[fly Gent Kortrijk, fly Kortrijk Brugge\], 3200, 0.014, 0.9801, 0.9801)
- act(\[Brugge, low, none\], \[Brugge, low, yes\], buy permit, 450, 0.002, 0.98, 1)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 7
- ?seconds must be a number
- ?s must be a number
- 3650 = 3200 + 450
- ?cost must be a number
- ?c must be a number
- 0.016 = 0.014 + 0.002
- ?chance must be a number
- ?p must be a number
- 0.960498 = 0.9801 \* 0.98
- ?least must be a number or a date
- 0.960498 \> 0.94
- ?budget must be a number or a date
- 0.016 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.9801 = 0.9801 \* 1
- \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit\] = (...\[fly Gent Kortrijk, fly Kortrijk Brugge\], buy permit)

### act(\[Brugge, low, none\], \[Brugge, low, yes\], buy permit, 450, 0.002, 0.98, 1)

Clause 20, line 51:

?city = Brugge, ?what = buy permit, ?seconds = 450, ?cost = 0.002, ?chance = 0.98, ?comfort = 1, ?x = Kortrijk, ?y = mid, ?battery = low, ?z = fly Kortrijk Brugge, ?s = 1600, ?c = 0.007, ?p = 0.99, ?q = 0.99

- permit(Brugge, buy permit, 450, 0.002, 0.98, 1)
- move(Kortrijk, mid, Brugge, low, fly Kortrijk Brugge, 1600, 0.007, 0.99, 0.99)

### act(\[Brugge, low, yes\], \[Brugge, full, yes\], quick charge, 600, 0.004, 0.999, 0.97)

Clause 18, line 43:

?from = Brugge, ?a = low, ?to = Brugge, ?b = full, ?what = quick charge, ?seconds = 600, ?cost = 0.004, ?chance = 0.999, ?comfort = 0.97

- move(Brugge, low, Brugge, full, quick charge, 600, 0.004, 0.999, 0.97)

### question 1(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975)

Clause 26, line 96:

?actions = \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], ?time = 5300, ?money = 0.025, ?success = 0.9536872605975

- arrives(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975)

### arrives(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975)

Clause 23, line 76:

?n = 5, ?battery = mid, ?permit = yes, ?actions = \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], ?time = 5300, ?money = 0.025, ?success = 0.9536872605975, ?ease = 0.91266912

- plan(5, \[Oostende, mid, yes\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975, 0.91266912)

### plan(5, \[Oostende, mid, yes\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975, 0.91266912)

Clause 22, line 62:

?n = 4, ?here = \[Brugge, full, yes\], ?actions = \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge\], ?seconds = 4100, ?cost = 0.019, ?chance = 0.9781407801, ?comfort = 0.950697, ?there = \[Oostende, mid, yes\], ?what = public coastline, ?s = 1200, ?c = 0.006, ?p = 0.975, ?q = 0.96, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 5, ?time = 5300, ?money = 0.025, ?success = 0.9536872605975, ?ease = 0.91266912, `Joined0` = \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\]

- plan(4, \[Brugge, full, yes\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge\], 4100, 0.019, 0.9781407801, 0.950697)
- act(\[Brugge, full, yes\], \[Oostende, mid, yes\], public coastline, 1200, 0.006, 0.975, 0.96)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 7
- ?seconds must be a number
- ?s must be a number
- 5300 = 4100 + 1200
- ?cost must be a number
- ?c must be a number
- 0.025 = 0.019 + 0.006
- ?chance must be a number
- ?p must be a number
- 0.9536872605975 = 0.9781407801 \* 0.975
- ?least must be a number or a date
- 0.9536872605975 \> 0.94
- ?budget must be a number or a date
- 0.025 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.91266912 = 0.950697 \* 0.96
- \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\] = (...\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge\], public coastline)

### plan(4, \[Brugge, full, yes\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge\], 4100, 0.019, 0.9781407801, 0.950697)

Clause 22, line 62:

?n = 3, ?here = \[Brugge, low, yes\], ?actions = \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge\], ?seconds = 3500, ?cost = 0.015, ?chance = 0.9791199, ?comfort = 0.9801, ?there = \[Brugge, full, yes\], ?what = quick charge, ?s = 600, ?c = 0.004, ?p = 0.999, ?q = 0.97, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 4, ?time = 4100, ?money = 0.019, ?success = 0.9781407801, ?ease = 0.950697, `Joined0` = \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge\]

- plan(3, \[Brugge, low, yes\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge\], 3500, 0.015, 0.9791199, 0.9801)
- act(\[Brugge, low, yes\], \[Brugge, full, yes\], quick charge, 600, 0.004, 0.999, 0.97)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 7
- ?seconds must be a number
- ?s must be a number
- 4100 = 3500 + 600
- ?cost must be a number
- ?c must be a number
- 0.019 = 0.015 + 0.004
- ?chance must be a number
- ?p must be a number
- 0.9781407801 = 0.9791199 \* 0.999
- ?least must be a number or a date
- 0.9781407801 \> 0.94
- ?budget must be a number or a date
- 0.019 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.950697 = 0.9801 \* 0.97
- \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge\] = (...\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge\], quick charge)

### plan(3, \[Brugge, low, yes\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge\], 3500, 0.015, 0.9791199, 0.9801)

Clause 22, line 62:

?n = 2, ?here = \[Kortrijk, mid, yes\], ?actions = \[fly Gent Kortrijk, get zone permit\], ?seconds = 1900, ?cost = 0.008, ?chance = 0.98901, ?comfort = 0.99, ?there = \[Brugge, low, yes\], ?what = fly Kortrijk Brugge, ?s = 1600, ?c = 0.007, ?p = 0.99, ?q = 0.99, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 3, ?time = 3500, ?money = 0.015, ?success = 0.9791199, ?ease = 0.9801, `Joined0` = \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge\]

- plan(2, \[Kortrijk, mid, yes\], \[fly Gent Kortrijk, get zone permit\], 1900, 0.008, 0.98901, 0.99)
- act(\[Kortrijk, mid, yes\], \[Brugge, low, yes\], fly Kortrijk Brugge, 1600, 0.007, 0.99, 0.99)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 7
- ?seconds must be a number
- ?s must be a number
- 3500 = 1900 + 1600
- ?cost must be a number
- ?c must be a number
- 0.015 = 0.008 + 0.007
- ?chance must be a number
- ?p must be a number
- 0.9791199 = 0.98901 \* 0.99
- ?least must be a number or a date
- 0.9791199 \> 0.94
- ?budget must be a number or a date
- 0.015 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.9801 = 0.99 \* 0.99
- \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge\] = (...\[fly Gent Kortrijk, get zone permit\], fly Kortrijk Brugge)

### act(\[Kortrijk, mid, yes\], \[Brugge, low, yes\], fly Kortrijk Brugge, 1600, 0.007, 0.99, 0.99)

Clause 18, line 43:

?from = Kortrijk, ?a = mid, ?to = Brugge, ?b = low, ?what = fly Kortrijk Brugge, ?seconds = 1600, ?cost = 0.007, ?chance = 0.99, ?comfort = 0.99

- move(Kortrijk, mid, Brugge, low, fly Kortrijk Brugge, 1600, 0.007, 0.99, 0.99)

### question 1(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498)

Clause 26, line 96:

?actions = \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], ?time = 5000, ?money = 0.023, ?success = 0.958577964498

- arrives(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498)

### arrives(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498)

Clause 23, line 76:

?n = 5, ?battery = mid, ?permit = yes, ?actions = \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], ?time = 5000, ?money = 0.023, ?success = 0.958577964498, ?ease = 0.950697

- plan(5, \[Oostende, mid, yes\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498, 0.950697)

### plan(5, \[Oostende, mid, yes\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498, 0.950697)

Clause 22, line 62:

?n = 4, ?here = \[Brugge, full, yes\], ?actions = \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge\], ?seconds = 4100, ?cost = 0.019, ?chance = 0.9781407801, ?comfort = 0.950697, ?there = \[Oostende, mid, yes\], ?what = cross corridor, ?s = 900, ?c = 0.004, ?p = 0.98, ?q = 1, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 5, ?time = 5000, ?money = 0.023, ?success = 0.958577964498, ?ease = 0.950697, `Joined0` = \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\]

- plan(4, \[Brugge, full, yes\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge\], 4100, 0.019, 0.9781407801, 0.950697)
- act(\[Brugge, full, yes\], \[Oostende, mid, yes\], cross corridor, 900, 0.004, 0.98, 1)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 7
- ?seconds must be a number
- ?s must be a number
- 5000 = 4100 + 900
- ?cost must be a number
- ?c must be a number
- 0.023 = 0.019 + 0.004
- ?chance must be a number
- ?p must be a number
- 0.958577964498 = 0.9781407801 \* 0.98
- ?least must be a number or a date
- 0.958577964498 \> 0.94
- ?budget must be a number or a date
- 0.023 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.950697 = 0.950697 \* 1
- \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\] = (...\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge\], cross corridor)

### plan(2, \[Kortrijk, low, none\], \[fly Gent Brugge, fly Brugge Kortrijk\], 3100, 0.013, 0.97515, 0.9702)

Clause 22, line 62:

?n = 1, ?here = \[Brugge, mid, none\], ?actions = \[fly Gent Brugge\], ?seconds = 1500, ?cost = 0.006, ?chance = 0.99, ?comfort = 0.99, ?there = \[Kortrijk, low, none\], ?what = fly Brugge Kortrijk, ?s = 1600, ?c = 0.007, ?p = 0.985, ?q = 0.98, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 2, ?time = 3100, ?money = 0.013, ?success = 0.97515, ?ease = 0.9702, `Joined0` = \[fly Gent Brugge, fly Brugge Kortrijk\]

- plan(1, \[Brugge, mid, none\], \[fly Gent Brugge\], 1500, 0.006, 0.99, 0.99)
- act(\[Brugge, mid, none\], \[Kortrijk, low, none\], fly Brugge Kortrijk, 1600, 0.007, 0.985, 0.98)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 7
- ?seconds must be a number
- ?s must be a number
- 3100 = 1500 + 1600
- ?cost must be a number
- ?c must be a number
- 0.013 = 0.006 + 0.007
- ?chance must be a number
- ?p must be a number
- 0.97515 = 0.99 \* 0.985
- ?least must be a number or a date
- 0.97515 \> 0.94
- ?budget must be a number or a date
- 0.013 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.9702 = 0.99 \* 0.98
- \[fly Gent Brugge, fly Brugge Kortrijk\] = (...\[fly Gent Brugge\], fly Brugge Kortrijk)

### act(\[Brugge, mid, none\], \[Kortrijk, low, none\], fly Brugge Kortrijk, 1600, 0.007, 0.985, 0.98)

Clause 17, line 39:

?from = Brugge, ?a = mid, ?to = Kortrijk, ?b = low, ?what = fly Brugge Kortrijk, ?seconds = 1600, ?cost = 0.007, ?chance = 0.985, ?comfort = 0.98

- move(Brugge, mid, Kortrijk, low, fly Brugge Kortrijk, 1600, 0.007, 0.985, 0.98)

### plan(3, \[Kortrijk, low, yes\], \[fly Gent Brugge, fly Brugge Kortrijk, get zone permit\], 3400, 0.014, 0.97417485, 0.9702)

Clause 22, line 62:

?n = 2, ?here = \[Kortrijk, low, none\], ?actions = \[fly Gent Brugge, fly Brugge Kortrijk\], ?seconds = 3100, ?cost = 0.013, ?chance = 0.97515, ?comfort = 0.9702, ?there = \[Kortrijk, low, yes\], ?what = get zone permit, ?s = 300, ?c = 0.001, ?p = 0.999, ?q = 1, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 3, ?time = 3400, ?money = 0.014, ?success = 0.97417485, ?ease = 0.9702, `Joined0` = \[fly Gent Brugge, fly Brugge Kortrijk, get zone permit\]

- plan(2, \[Kortrijk, low, none\], \[fly Gent Brugge, fly Brugge Kortrijk\], 3100, 0.013, 0.97515, 0.9702)
- act(\[Kortrijk, low, none\], \[Kortrijk, low, yes\], get zone permit, 300, 0.001, 0.999, 1)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 7
- ?seconds must be a number
- ?s must be a number
- 3400 = 3100 + 300
- ?cost must be a number
- ?c must be a number
- 0.014 = 0.013 + 0.001
- ?chance must be a number
- ?p must be a number
- 0.97417485 = 0.97515 \* 0.999
- ?least must be a number or a date
- 0.97417485 \> 0.94
- ?budget must be a number or a date
- 0.014 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.9702 = 0.9702 \* 1
- \[fly Gent Brugge, fly Brugge Kortrijk, get zone permit\] = (...\[fly Gent Brugge, fly Brugge Kortrijk\], get zone permit)

### act(\[Kortrijk, low, none\], \[Kortrijk, low, yes\], get zone permit, 300, 0.001, 0.999, 1)

Clause 20, line 51:

?city = Kortrijk, ?what = get zone permit, ?seconds = 300, ?cost = 0.001, ?chance = 0.999, ?comfort = 1, ?x = Brugge, ?y = mid, ?battery = low, ?z = fly Brugge Kortrijk, ?s = 1600, ?c = 0.007, ?p = 0.985, ?q = 0.98

- permit(Kortrijk, get zone permit, 300, 0.001, 0.999, 1)
- move(Brugge, mid, Kortrijk, low, fly Brugge Kortrijk, 1600, 0.007, 0.985, 0.98)

### plan(3, \[Kortrijk, low, yes\], \[fly Gent Brugge, buy permit, fly Brugge Kortrijk\], 3550, 0.015, 0.955647, 0.9702)

Clause 22, line 62:

?n = 2, ?here = \[Brugge, mid, yes\], ?actions = \[fly Gent Brugge, buy permit\], ?seconds = 1950, ?cost = 0.008, ?chance = 0.9702, ?comfort = 0.99, ?there = \[Kortrijk, low, yes\], ?what = fly Brugge Kortrijk, ?s = 1600, ?c = 0.007, ?p = 0.985, ?q = 0.98, ?most = 7, ?least = 0.94, ?budget = 0.03, ?next = 3, ?time = 3550, ?money = 0.015, ?success = 0.955647, ?ease = 0.9702, `Joined0` = \[fly Gent Brugge, buy permit, fly Brugge Kortrijk\]

- plan(2, \[Brugge, mid, yes\], \[fly Gent Brugge, buy permit\], 1950, 0.008, 0.9702, 0.99)
- act(\[Brugge, mid, yes\], \[Kortrijk, low, yes\], fly Brugge Kortrijk, 1600, 0.007, 0.985, 0.98)
- limits(7, 0.94, 0.03)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 7
- ?seconds must be a number
- ?s must be a number
- 3550 = 1950 + 1600
- ?cost must be a number
- ?c must be a number
- 0.015 = 0.008 + 0.007
- ?chance must be a number
- ?p must be a number
- 0.955647 = 0.9702 \* 0.985
- ?least must be a number or a date
- 0.955647 \> 0.94
- ?budget must be a number or a date
- 0.015 \< 0.03
- ?comfort must be a number
- ?q must be a number
- 0.9702 = 0.99 \* 0.98
- \[fly Gent Brugge, buy permit, fly Brugge Kortrijk\] = (...\[fly Gent Brugge, buy permit\], fly Brugge Kortrijk)

### act(\[Brugge, mid, yes\], \[Kortrijk, low, yes\], fly Brugge Kortrijk, 1600, 0.007, 0.985, 0.98)

Clause 18, line 43:

?from = Brugge, ?a = mid, ?to = Kortrijk, ?b = low, ?what = fly Brugge Kortrijk, ?seconds = 1600, ?cost = 0.007, ?chance = 0.985, ?comfort = 0.98

- move(Brugge, mid, Kortrijk, low, fly Brugge Kortrijk, 1600, 0.007, 0.985, 0.98)

### act(\[Gent, full, yes\], \[Brugge, mid, yes\], fly Gent Brugge, 1500, 0.006, 0.99, 0.99)

Clause 18, line 43:

?from = Gent, ?a = full, ?to = Brugge, ?b = mid, ?what = fly Gent Brugge, ?seconds = 1500, ?cost = 0.006, ?chance = 0.99, ?comfort = 0.99

- move(Gent, full, Brugge, mid, fly Gent Brugge, 1500, 0.006, 0.99, 0.99)

### act(\[Gent, full, yes\], \[Brugge, full, yes\], train Gent Brugge, 1700, 0.012, 0.999, 0.995)

Clause 18, line 43:

?from = Gent, ?a = full, ?to = Brugge, ?b = full, ?what = train Gent Brugge, ?seconds = 1700, ?cost = 0.012, ?chance = 0.999, ?comfort = 0.995

- move(Gent, full, Brugge, full, train Gent Brugge, 1700, 0.012, 0.999, 0.995)

### act(\[Gent, full, yes\], \[Kortrijk, mid, yes\], fly Gent Kortrijk, 1600, 0.007, 0.99, 0.99)

Clause 18, line 43:

?from = Gent, ?a = full, ?to = Kortrijk, ?b = mid, ?what = fly Gent Kortrijk, ?seconds = 1600, ?cost = 0.007, ?chance = 0.99, ?comfort = 0.99

- move(Gent, full, Kortrijk, mid, fly Gent Kortrijk, 1600, 0.007, 0.99, 0.99)

### question 2(17)

Clause 28, line 97:

?number = 17

- plans(17)

### plans(17)

Clause 25, line 90:

?actions = ?A, ?time = ?B, ?money = ?C, ?success = ?D, `List0` = \[\[\[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094\], \[\[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204\], \[\[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055\], \[\[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603\], \[\[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204\], \[\[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055\], \[\[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475\], \[\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545\], \[\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196\], \[\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196\], \[\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025\], \[\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545\], \[\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498\], \[\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975\], \[\[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396\], \[\[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445\], \[\[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025\]\], ?number = 17

- every \[?A, ?B, ?C, ?D\] for arrives(?A, ?B, ?C, ?D): \[\[\[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094\], \[\[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204\], \[\[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055\], \[\[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603\], \[\[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204\], \[\[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055\], \[\[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475\], \[\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545\], \[\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196\], \[\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196\], \[\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025\], \[\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545\], \[\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498\], \[\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975\], \[\[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396\], \[\[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445\], \[\[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025\]\]
- 17 = count(\[\[\[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094\], \[\[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204\], \[\[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055\], \[\[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603\], \[\[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204\], \[\[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055\], \[\[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475\], \[\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545\], \[\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196\], \[\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196\], \[\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025\], \[\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545\], \[\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498\], \[\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975\], \[\[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396\], \[\[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445\], \[\[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025\]\])

### check 1 holds(\[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603)

Clause 30, line 103:

?actions = \[fly Gent Brugge, public coastline\], ?time = 2800, ?money = 0.012, ?success = 0.9603, `List0` = "\[\]", `Total0` = 0

- arrives(\[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603)
- ?success must be a number or a date
- 0.9603 \> 0.94
- ?money must be a number or a date
- 0.012 \< 0.03
- every "\[\]" for illegal(\[fly Gent Brugge, public coastline\]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(\[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025)

Clause 30, line 103:

?actions = \[train Gent Brugge, public coastline\], ?time = 2900, ?money = 0.018, ?success = 0.974025, `List0` = "\[\]", `Total0` = 0

- arrives(\[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025)
- ?success must be a number or a date
- 0.974025 \> 0.94
- ?money must be a number or a date
- 0.018 \< 0.03
- every "\[\]" for illegal(\[train Gent Brugge, public coastline\]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(\[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475)

Clause 30, line 103:

?actions = \[fly Gent Brugge, top up, public coastline\], ?time = 3100, ?money = 0.015, ?success = 0.96428475, `List0` = "\[\]", `Total0` = 0

- arrives(\[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475)
- ?success must be a number or a date
- 0.96428475 \> 0.94
- ?money must be a number or a date
- 0.015 \< 0.03
- every "\[\]" for illegal(\[fly Gent Brugge, top up, public coastline\]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(\[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094)

Clause 30, line 103:

?actions = \[fly Gent Brugge, buy permit, public coastline\], ?time = 3250, ?money = 0.014, ?success = 0.941094, `List0` = "\[\]", `Total0` = 0

- arrives(\[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094)
- ?success must be a number or a date
- 0.941094 \> 0.94
- ?money must be a number or a date
- 0.014 \< 0.03
- every "\[\]" for illegal(\[fly Gent Brugge, buy permit, public coastline\]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(\[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445)

Clause 30, line 103:

?actions = \[train Gent Brugge, buy permit, public coastline\], ?time = 3350, ?money = 0.02, ?success = 0.9545445, `List0` = "\[\]", `Total0` = 0

- arrives(\[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445)
- ?success must be a number or a date
- 0.9545445 \> 0.94
- ?money must be a number or a date
- 0.02 \< 0.03
- every "\[\]" for illegal(\[train Gent Brugge, buy permit, public coastline\]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(\[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396)

Clause 30, line 103:

?actions = \[train Gent Brugge, buy permit, cross corridor\], ?time = 3050, ?money = 0.018, ?success = 0.9594396, `List0` = "\[\]", `Total0` = 0

- arrives(\[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396)
- ?success must be a number or a date
- 0.9594396 \> 0.94
- ?money must be a number or a date
- 0.018 \< 0.03
- every "\[\]" for illegal(\[train Gent Brugge, buy permit, cross corridor\]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(\[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055)

Clause 30, line 103:

?actions = \[fly Gent Brugge, top up, buy permit, public coastline\], ?time = 3550, ?money = 0.017, ?success = 0.944999055, `List0` = "\[\]", `Total0` = 0

- arrives(\[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055)
- ?success must be a number or a date
- 0.944999055 \> 0.94
- ?money must be a number or a date
- 0.017 \< 0.03
- every "\[\]" for illegal(\[fly Gent Brugge, top up, buy permit, public coastline\]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(\[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204)

Clause 30, line 103:

?actions = \[fly Gent Brugge, top up, buy permit, cross corridor\], ?time = 3250, ?money = 0.015, ?success = 0.949845204, `List0` = "\[\]", `Total0` = 0

- arrives(\[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204)
- ?success must be a number or a date
- 0.949845204 \> 0.94
- ?money must be a number or a date
- 0.015 \< 0.03
- every "\[\]" for illegal(\[fly Gent Brugge, top up, buy permit, cross corridor\]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(\[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055)

Clause 30, line 103:

?actions = \[fly Gent Brugge, buy permit, top up, public coastline\], ?time = 3550, ?money = 0.017, ?success = 0.944999055, `List0` = "\[\]", `Total0` = 0

- arrives(\[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055)
- ?success must be a number or a date
- 0.944999055 \> 0.94
- ?money must be a number or a date
- 0.017 \< 0.03
- every "\[\]" for illegal(\[fly Gent Brugge, buy permit, top up, public coastline\]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(\[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204)

Clause 30, line 103:

?actions = \[fly Gent Brugge, buy permit, top up, cross corridor\], ?time = 3250, ?money = 0.015, ?success = 0.949845204, `List0` = "\[\]", `Total0` = 0

- arrives(\[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204)
- ?success must be a number or a date
- 0.949845204 \> 0.94
- ?money must be a number or a date
- 0.015 \< 0.03
- every "\[\]" for illegal(\[fly Gent Brugge, buy permit, top up, cross corridor\]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025)

Clause 30, line 103:

?actions = \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], ?time = 5000, ?money = 0.024, ?success = 0.9546419025, `List0` = "\[\]", `Total0` = 0

- arrives(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025)
- ?success must be a number or a date
- 0.9546419025 \> 0.94
- ?money must be a number or a date
- 0.024 \< 0.03
- every "\[\]" for illegal(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545)

Clause 30, line 103:

?actions = \[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], ?time = 3500, ?money = 0.02, ?success = 0.94356004545, `List0` = "\[\]", `Total0` = 0

- arrives(\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545)
- ?success must be a number or a date
- 0.94356004545 \> 0.94
- ?money must be a number or a date
- 0.02 \< 0.03
- every "\[\]" for illegal(\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545)

Clause 30, line 103:

?actions = \[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], ?time = 3500, ?money = 0.02, ?success = 0.94356004545, `List0` = "\[\]", `Total0` = 0

- arrives(\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545)
- ?success must be a number or a date
- 0.94356004545 \> 0.94
- ?money must be a number or a date
- 0.02 \< 0.03
- every "\[\]" for illegal(\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196)

Clause 30, line 103:

?actions = \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], ?time = 5150, ?money = 0.024, ?success = 0.94034675196, `List0` = "\[\]", `Total0` = 0

- arrives(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196)
- ?success must be a number or a date
- 0.94034675196 \> 0.94
- ?money must be a number or a date
- 0.024 \< 0.03
- every "\[\]" for illegal(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196)

Clause 30, line 103:

?actions = \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], ?time = 5150, ?money = 0.024, ?success = 0.94034675196, `List0` = "\[\]", `Total0` = 0

- arrives(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196)
- ?success must be a number or a date
- 0.94034675196 \> 0.94
- ?money must be a number or a date
- 0.024 \< 0.03
- every "\[\]" for illegal(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975)

Clause 30, line 103:

?actions = \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], ?time = 5300, ?money = 0.025, ?success = 0.9536872605975, `List0` = "\[\]", `Total0` = 0

- arrives(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975)
- ?success must be a number or a date
- 0.9536872605975 \> 0.94
- ?money must be a number or a date
- 0.025 \< 0.03
- every "\[\]" for illegal(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498)

Clause 30, line 103:

?actions = \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], ?time = 5000, ?money = 0.023, ?success = 0.958577964498, `List0` = "\[\]", `Total0` = 0

- arrives(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498)
- ?success must be a number or a date
- 0.958577964498 \> 0.94
- ?money must be a number or a date
- 0.023 \< 0.03
- every "\[\]" for illegal(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\]): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?E, ?F, ?G, ?H)

- question 1(\[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603)
- question 1(\[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025)
- question 1(\[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475)
- question 1(\[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094)
- question 1(\[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445)
- question 1(\[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396)
- question 1(\[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055)
- question 1(\[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204)
- question 1(\[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055)
- question 1(\[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204)
- question 1(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025)
- question 1(\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545)
- question 1(\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545)
- question 1(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196)
- question 1(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196)
- question 1(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975)
- question 1(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498)

### arrives(?E, ?F, ?G, ?H)

- arrives(\[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603)
- arrives(\[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025)
- arrives(\[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475)
- arrives(\[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094)
- arrives(\[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445)
- arrives(\[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396)
- arrives(\[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055)
- arrives(\[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204)
- arrives(\[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055)
- arrives(\[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204)
- arrives(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025)
- arrives(\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545)
- arrives(\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545)
- arrives(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196)
- arrives(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196)
- arrives(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975)
- arrives(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498)

### plan(?E, ?F, ?G, ?H, ?I, ?J, ?K)

- plan(0, \[Gent, full, none\], "\[\]", 0, 0, 1, 1)
- plan(1, \[Brugge, mid, none\], \[fly Gent Brugge\], 1500, 0.006, 0.99, 0.99)
- plan(1, \[Brugge, full, none\], \[train Gent Brugge\], 1700, 0.012, 0.999, 0.995)
- plan(1, \[Kortrijk, mid, none\], \[fly Gent Kortrijk\], 1600, 0.007, 0.99, 0.99)
- plan(2, \[Kortrijk, low, none\], \[fly Gent Brugge, fly Brugge Kortrijk\], 3100, 0.013, 0.97515, 0.9702)
- plan(2, \[Brugge, full, none\], \[fly Gent Brugge, top up\], 1900, 0.009, 0.98901, 0.9702)
- plan(2, \[Oostende, low, none\], \[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603, 0.9504)
- plan(2, \[Brugge, mid, yes\], \[fly Gent Brugge, buy permit\], 1950, 0.008, 0.9702, 0.99)
- plan(2, \[Oostende, mid, none\], \[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025, 0.9552)
- plan(2, \[Brugge, full, yes\], \[train Gent Brugge, buy permit\], 2150, 0.014, 0.97902, 0.995)
- plan(2, \[Brugge, low, none\], \[fly Gent Kortrijk, fly Kortrijk Brugge\], 3200, 0.014, 0.9801, 0.9801)
- plan(2, \[Kortrijk, full, none\], \[fly Gent Kortrijk, emergency charge\], 2100, 0.01, 0.98901, 0.9405)
- plan(2, \[Kortrijk, mid, yes\], \[fly Gent Kortrijk, get zone permit\], 1900, 0.008, 0.98901, 0.99)
- plan(3, \[Kortrijk, low, yes\], \[fly Gent Brugge, fly Brugge Kortrijk, get zone permit\], 3400, 0.014, 0.97417485, 0.9702)
- plan(3, \[Oostende, mid, none\], \[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475, 0.931392)
- plan(3, \[Brugge, full, yes\], \[fly Gent Brugge, top up, buy permit\], 2350, 0.011, 0.9692298, 0.9702)
- plan(3, \[Kortrijk, low, yes\], \[fly Gent Brugge, buy permit, fly Brugge Kortrijk\], 3550, 0.015, 0.955647, 0.9702)
- plan(3, \[Brugge, full, yes\], \[fly Gent Brugge, buy permit, top up\], 2350, 0.011, 0.9692298, 0.9702)
- plan(3, \[Oostende, low, yes\], \[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094, 0.9504)
- plan(3, \[Oostende, mid, yes\], \[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445, 0.9552)
- plan(3, \[Oostende, mid, yes\], \[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396, 0.995)
- plan(3, \[Brugge, full, none\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge\], 3800, 0.018, 0.9791199, 0.950697)
- plan(3, \[Brugge, low, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit\], 3650, 0.016, 0.960498, 0.9801)
- plan(3, \[Kortrijk, full, yes\], \[fly Gent Kortrijk, emergency charge, get zone permit\], 2400, 0.011, 0.98802099, 0.9405)
- plan(3, \[Brugge, low, yes\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge\], 3500, 0.015, 0.9791199, 0.9801)
- plan(3, \[Kortrijk, full, yes\], \[fly Gent Kortrijk, get zone permit, emergency charge\], 2400, 0.011, 0.98802099, 0.9405)
- plan(4, \[Oostende, mid, yes\], \[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055, 0.931392)
- plan(4, \[Oostende, mid, yes\], \[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204, 0.9702)
- plan(4, \[Oostende, mid, yes\], \[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055, 0.931392)
- plan(4, \[Oostende, mid, yes\], \[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204, 0.9702)
- plan(4, \[Oostende, mid, none\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025, 0.91266912)
- plan(4, \[Brugge, full, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit\], 4250, 0.02, 0.959537502, 0.950697)
- plan(4, \[Brugge, full, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge\], 4250, 0.02, 0.959537502, 0.950697)
- plan(4, \[Oostende, mid, yes\], \[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545, 0.86526)
- plan(4, \[Brugge, full, yes\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge\], 4100, 0.019, 0.9781407801, 0.950697)
- plan(4, \[Oostende, mid, yes\], \[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545, 0.86526)
- plan(5, \[Oostende, mid, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196, 0.950697)
- plan(5, \[Oostende, mid, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196, 0.950697)
- plan(5, \[Oostende, mid, yes\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975, 0.91266912)
- plan(5, \[Oostende, mid, yes\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498, 0.950697)

### act(?E, ?F, ?G, ?H, ?I, ?J, ?K)

- act(\[Gent, full, none\], \[Brugge, mid, none\], fly Gent Brugge, 1500, 0.006, 0.99, 0.99)
- act(\[Gent, full, none\], \[Brugge, full, none\], train Gent Brugge, 1700, 0.012, 0.999, 0.995)
- act(\[Gent, full, none\], \[Kortrijk, mid, none\], fly Gent Kortrijk, 1600, 0.007, 0.99, 0.99)
- act(\[Kortrijk, mid, none\], \[Brugge, low, none\], fly Kortrijk Brugge, 1600, 0.007, 0.99, 0.99)
- act(\[Brugge, mid, none\], \[Kortrijk, low, none\], fly Brugge Kortrijk, 1600, 0.007, 0.985, 0.98)
- act(\[Brugge, low, none\], \[Brugge, full, none\], quick charge, 600, 0.004, 0.999, 0.97)
- act(\[Brugge, mid, none\], \[Brugge, full, none\], top up, 400, 0.003, 0.999, 0.98)
- act(\[Kortrijk, mid, none\], \[Kortrijk, full, none\], emergency charge, 500, 0.003, 0.999, 0.95)
- act(\[Brugge, mid, none\], \[Oostende, low, none\], public coastline, 1300, 0.006, 0.97, 0.96)
- act(\[Brugge, full, none\], \[Oostende, mid, none\], public coastline, 1200, 0.006, 0.975, 0.96)
- act(\[Gent, full, yes\], \[Brugge, mid, yes\], fly Gent Brugge, 1500, 0.006, 0.99, 0.99)
- act(\[Gent, full, yes\], \[Brugge, full, yes\], train Gent Brugge, 1700, 0.012, 0.999, 0.995)
- act(\[Gent, full, yes\], \[Kortrijk, mid, yes\], fly Gent Kortrijk, 1600, 0.007, 0.99, 0.99)
- act(\[Kortrijk, mid, yes\], \[Brugge, low, yes\], fly Kortrijk Brugge, 1600, 0.007, 0.99, 0.99)
- act(\[Brugge, mid, yes\], \[Kortrijk, low, yes\], fly Brugge Kortrijk, 1600, 0.007, 0.985, 0.98)
- act(\[Brugge, low, yes\], \[Brugge, full, yes\], quick charge, 600, 0.004, 0.999, 0.97)
- act(\[Brugge, mid, yes\], \[Brugge, full, yes\], top up, 400, 0.003, 0.999, 0.98)
- act(\[Kortrijk, mid, yes\], \[Kortrijk, full, yes\], emergency charge, 500, 0.003, 0.999, 0.95)
- act(\[Brugge, mid, yes\], \[Oostende, low, yes\], public coastline, 1300, 0.006, 0.97, 0.96)
- act(\[Brugge, full, yes\], \[Oostende, mid, yes\], public coastline, 1200, 0.006, 0.975, 0.96)
- act(\[Brugge, full, yes\], \[Oostende, mid, yes\], cross corridor, 900, 0.004, 0.98, 1)
- act(\[Kortrijk, full, yes\], \[Oostende, mid, yes\], direct corridor, 1100, 0.009, 0.955, 0.92)
- act(\[Kortrijk, mid, none\], \[Kortrijk, mid, yes\], get zone permit, 300, 0.001, 0.999, 1)
- act(\[Kortrijk, low, none\], \[Kortrijk, low, yes\], get zone permit, 300, 0.001, 0.999, 1)
- act(\[Kortrijk, full, none\], \[Kortrijk, full, yes\], get zone permit, 300, 0.001, 0.999, 1)
- act(\[Brugge, mid, none\], \[Brugge, mid, yes\], buy permit, 450, 0.002, 0.98, 1)
- act(\[Brugge, full, none\], \[Brugge, full, yes\], buy permit, 450, 0.002, 0.98, 1)
- act(\[Brugge, low, none\], \[Brugge, low, yes\], buy permit, 450, 0.002, 0.98, 1)

### question 2(?E)

- question 2(17)

### plans(?E)

- plans(17)

### check 1 holds(?E, ?F, ?G, ?H)

- check 1 holds(\[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603)
- check 1 holds(\[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025)
- check 1 holds(\[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475)
- check 1 holds(\[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094)
- check 1 holds(\[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445)
- check 1 holds(\[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396)
- check 1 holds(\[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055)
- check 1 holds(\[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204)
- check 1 holds(\[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055)
- check 1 holds(\[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204)
- check 1 holds(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025)
- check 1 holds(\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545)
- check 1 holds(\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545)
- check 1 holds(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196)
- check 1 holds(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196)
- check 1 holds(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975)
- check 1 holds(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498)

### illegal(?E)

No answers.

### check 1 fails(?E, ?F, ?G, ?H)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

- question 1(\[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603)
- question 1(\[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025)
- question 1(\[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475)
- question 1(\[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094)
- question 1(\[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445)
- question 1(\[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396)
- question 1(\[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055)
- question 1(\[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204)
- question 1(\[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055)
- question 1(\[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204)
- question 1(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025)
- question 1(\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545)
- question 1(\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545)
- question 1(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196)
- question 1(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196)
- question 1(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975)
- question 1(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498)

### arrives(?E, ?F, ?G, ?H)

- arrives(\[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603)
- arrives(\[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025)
- arrives(\[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475)
- arrives(\[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094)
- arrives(\[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445)
- arrives(\[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396)
- arrives(\[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055)
- arrives(\[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204)
- arrives(\[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055)
- arrives(\[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204)
- arrives(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025)
- arrives(\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545)
- arrives(\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545)
- arrives(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196)
- arrives(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196)
- arrives(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975)
- arrives(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498)

### plan(?I, \[Oostende, ?J, ?K\], ?L, ?M, ?N, ?O, ?P)

- plan(2, \[Oostende, low, none\], \[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603, 0.9504)
- plan(2, \[Oostende, mid, none\], \[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025, 0.9552)
- plan(3, \[Oostende, mid, none\], \[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475, 0.931392)
- plan(3, \[Oostende, low, yes\], \[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094, 0.9504)
- plan(3, \[Oostende, mid, yes\], \[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445, 0.9552)
- plan(3, \[Oostende, mid, yes\], \[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396, 0.995)
- plan(4, \[Oostende, mid, yes\], \[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055, 0.931392)
- plan(4, \[Oostende, mid, yes\], \[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204, 0.9702)
- plan(4, \[Oostende, mid, yes\], \[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055, 0.931392)
- plan(4, \[Oostende, mid, yes\], \[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204, 0.9702)
- plan(4, \[Oostende, mid, none\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025, 0.91266912)
- plan(4, \[Oostende, mid, yes\], \[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545, 0.86526)
- plan(4, \[Oostende, mid, yes\], \[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545, 0.86526)
- plan(5, \[Oostende, mid, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196, 0.950697)
- plan(5, \[Oostende, mid, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196, 0.950697)
- plan(5, \[Oostende, mid, yes\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975, 0.91266912)
- plan(5, \[Oostende, mid, yes\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498, 0.950697)

### plan(?Q, ?R, ?S, ?T, ?U, ?V, ?W)

- plan(0, \[Gent, full, none\], "\[\]", 0, 0, 1, 1)
- plan(1, \[Brugge, mid, none\], \[fly Gent Brugge\], 1500, 0.006, 0.99, 0.99)
- plan(1, \[Brugge, full, none\], \[train Gent Brugge\], 1700, 0.012, 0.999, 0.995)
- plan(1, \[Kortrijk, mid, none\], \[fly Gent Kortrijk\], 1600, 0.007, 0.99, 0.99)
- plan(2, \[Kortrijk, low, none\], \[fly Gent Brugge, fly Brugge Kortrijk\], 3100, 0.013, 0.97515, 0.9702)
- plan(2, \[Brugge, full, none\], \[fly Gent Brugge, top up\], 1900, 0.009, 0.98901, 0.9702)
- plan(2, \[Oostende, low, none\], \[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603, 0.9504)
- plan(2, \[Brugge, mid, yes\], \[fly Gent Brugge, buy permit\], 1950, 0.008, 0.9702, 0.99)
- plan(2, \[Oostende, mid, none\], \[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025, 0.9552)
- plan(2, \[Brugge, full, yes\], \[train Gent Brugge, buy permit\], 2150, 0.014, 0.97902, 0.995)
- plan(2, \[Brugge, low, none\], \[fly Gent Kortrijk, fly Kortrijk Brugge\], 3200, 0.014, 0.9801, 0.9801)
- plan(2, \[Kortrijk, full, none\], \[fly Gent Kortrijk, emergency charge\], 2100, 0.01, 0.98901, 0.9405)
- plan(2, \[Kortrijk, mid, yes\], \[fly Gent Kortrijk, get zone permit\], 1900, 0.008, 0.98901, 0.99)
- plan(3, \[Kortrijk, low, yes\], \[fly Gent Brugge, fly Brugge Kortrijk, get zone permit\], 3400, 0.014, 0.97417485, 0.9702)
- plan(3, \[Oostende, mid, none\], \[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475, 0.931392)
- plan(3, \[Brugge, full, yes\], \[fly Gent Brugge, top up, buy permit\], 2350, 0.011, 0.9692298, 0.9702)
- plan(3, \[Kortrijk, low, yes\], \[fly Gent Brugge, buy permit, fly Brugge Kortrijk\], 3550, 0.015, 0.955647, 0.9702)
- plan(3, \[Brugge, full, yes\], \[fly Gent Brugge, buy permit, top up\], 2350, 0.011, 0.9692298, 0.9702)
- plan(3, \[Oostende, low, yes\], \[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094, 0.9504)
- plan(3, \[Oostende, mid, yes\], \[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445, 0.9552)
- plan(3, \[Oostende, mid, yes\], \[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396, 0.995)
- plan(3, \[Brugge, full, none\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge\], 3800, 0.018, 0.9791199, 0.950697)
- plan(3, \[Brugge, low, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit\], 3650, 0.016, 0.960498, 0.9801)
- plan(3, \[Kortrijk, full, yes\], \[fly Gent Kortrijk, emergency charge, get zone permit\], 2400, 0.011, 0.98802099, 0.9405)
- plan(3, \[Brugge, low, yes\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge\], 3500, 0.015, 0.9791199, 0.9801)
- plan(3, \[Kortrijk, full, yes\], \[fly Gent Kortrijk, get zone permit, emergency charge\], 2400, 0.011, 0.98802099, 0.9405)
- plan(4, \[Oostende, mid, yes\], \[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055, 0.931392)
- plan(4, \[Oostende, mid, yes\], \[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204, 0.9702)
- plan(4, \[Oostende, mid, yes\], \[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055, 0.931392)
- plan(4, \[Oostende, mid, yes\], \[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204, 0.9702)
- plan(4, \[Oostende, mid, none\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025, 0.91266912)
- plan(4, \[Brugge, full, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit\], 4250, 0.02, 0.959537502, 0.950697)
- plan(4, \[Brugge, full, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge\], 4250, 0.02, 0.959537502, 0.950697)
- plan(4, \[Oostende, mid, yes\], \[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545, 0.86526)
- plan(4, \[Brugge, full, yes\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge\], 4100, 0.019, 0.9781407801, 0.950697)
- plan(4, \[Oostende, mid, yes\], \[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545, 0.86526)
- plan(5, \[Oostende, mid, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196, 0.950697)
- plan(5, \[Oostende, mid, yes\], \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196, 0.950697)
- plan(5, \[Oostende, mid, yes\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975, 0.91266912)
- plan(5, \[Oostende, mid, yes\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498, 0.950697)

### act(\[Gent, full, none\], ?X, ?Y, ?Z, ?A1, ?B1, ?C1)

- act(\[Gent, full, none\], \[Brugge, mid, none\], fly Gent Brugge, 1500, 0.006, 0.99, 0.99)
- act(\[Gent, full, none\], \[Brugge, full, none\], train Gent Brugge, 1700, 0.012, 0.999, 0.995)
- act(\[Gent, full, none\], \[Kortrijk, mid, none\], fly Gent Kortrijk, 1600, 0.007, 0.99, 0.99)

### md:number(0)

Yes.

### md:is(?D1, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?E1)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:ordered(7)

Yes.

### md:number(7)

Yes.

### md:compare(le, 1, 7)

Yes.

### md:order(1, 7, ?F1)

- md:order(1, 7, "\<")

### md:srl\_compare(1, 7, ?G1)

- md:srl\_compare(1, 7, "\<")

### md:number(1500)

Yes.

### md:is(?H1, md:native(`add(0, 1500)`, \[0, 1500\]))

- md:is(1500, md:native(`add(0, 1500)`, \[0, 1500\]))

### md:eval(md:native(`add(0, 1500)`, \[0, 1500\]), ?I1)

- md:eval(md:native(`add(0, 1500)`, \[0, 1500\]), 1500)

### md:all\_native(\[0, 1500\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:number(0.006)

Yes.

### md:is(?J1, md:native(`add(0, decimal(6, 3))`, \[0, 0.006\]))

- md:is(0.006, md:native(`add(0, decimal(6, 3))`, \[0, 0.006\]))

### md:eval(md:native(`add(0, decimal(6, 3))`, \[0, 0.006\]), ?K1)

- md:eval(md:native(`add(0, decimal(6, 3))`, \[0, 0.006\]), 0.006)

### md:all\_native(\[0, 0.006\])

No.

### md:eval(`add(0, decimal(6, 3))`, ?L1)

- md:eval(`add(0, decimal(6, 3))`, 0.006)

### md:eval\_args(\[0, 0.006\], ?M1)

- md:eval\_args(\[0, 0.006\], \[0, 0.006\])

### md:apply(add, \[0, 0.006\], ?N1)

- md:apply(add, \[0, 0.006\], 0.006)

### md:calculate(add, \[0, 0.006\], ?O1)

- md:calculate(add, \[0, 0.006\], 0.006)

### md:shortest(6, 3, ?P1)

- md:shortest(6, 3, 0.006)

### md:number(1)

Yes.

### md:number(0.99)

Yes.

### md:is(?Q1, md:native(`mul(1, decimal(99, 2))`, \[1, 0.99\]))

- md:is(0.99, md:native(`mul(1, decimal(99, 2))`, \[1, 0.99\]))

### md:eval(md:native(`mul(1, decimal(99, 2))`, \[1, 0.99\]), ?R1)

- md:eval(md:native(`mul(1, decimal(99, 2))`, \[1, 0.99\]), 0.99)

### md:all\_native(\[1, 0.99\])

No.

### md:eval(`mul(1, decimal(99, 2))`, ?S1)

- md:eval(`mul(1, decimal(99, 2))`, 0.99)

### md:eval\_args(\[1, 0.99\], ?T1)

- md:eval\_args(\[1, 0.99\], \[1, 0.99\])

### md:apply(mul, \[1, 0.99\], ?U1)

- md:apply(mul, \[1, 0.99\], 0.99)

### md:calculate(mul, \[1, 0.99\], ?V1)

- md:calculate(mul, \[1, 0.99\], 0.99)

### md:shortest(99, 2, ?W1)

- md:shortest(99, 2, 0.99)

### md:ordered(0.94)

Yes.

### md:number(0.94)

Yes.

### md:compare(gt, 0.99, 0.94)

Yes.

### md:order(0.99, 0.94, ?X1)

- md:order(0.99, 0.94, "\>")

### md:srl\_compare(99, 94, ?Y1)

- md:srl\_compare(99, 94, "\>")

### md:ordered(0.03)

Yes.

### md:number(0.03)

Yes.

### md:compare(lt, 0.006, 0.03)

Yes.

### md:order(0.006, 0.03, ?Z1)

- md:order(0.006, 0.03, "\<")

### md:srl\_compare(6, 30, ?A2)

- md:srl\_compare(6, 30, "\<")

### md:join(\[`all([])`, `one('fly Gent Brugge')`\], ?B2)

- md:join(\[`all([])`, `one('fly Gent Brugge')`\], \[fly Gent Brugge\])

### md:list("\[\]")

Yes.

### md:join(\[`one('fly Gent Brugge')`\], ?C2)

- md:join(\[`one('fly Gent Brugge')`\], \[fly Gent Brugge\])

### md:join("\[\]", ?D2)

- md:join("\[\]", "\[\]")

### md:append("\[\]", \[fly Gent Brugge\], ?E2)

- md:append("\[\]", \[fly Gent Brugge\], \[fly Gent Brugge\])

### md:number(1700)

Yes.

### md:is(?H1, md:native(`add(0, 1700)`, \[0, 1700\]))

- md:is(1700, md:native(`add(0, 1700)`, \[0, 1700\]))

### md:eval(md:native(`add(0, 1700)`, \[0, 1700\]), ?F2)

- md:eval(md:native(`add(0, 1700)`, \[0, 1700\]), 1700)

### md:all\_native(\[0, 1700\])

Yes.

### md:number(0.012)

Yes.

### md:is(?J1, md:native(`add(0, decimal(12, 3))`, \[0, 0.012\]))

- md:is(0.012, md:native(`add(0, decimal(12, 3))`, \[0, 0.012\]))

### md:eval(md:native(`add(0, decimal(12, 3))`, \[0, 0.012\]), ?G2)

- md:eval(md:native(`add(0, decimal(12, 3))`, \[0, 0.012\]), 0.012)

### md:all\_native(\[0, 0.012\])

No.

### md:eval(`add(0, decimal(12, 3))`, ?H2)

- md:eval(`add(0, decimal(12, 3))`, 0.012)

### md:eval\_args(\[0, 0.012\], ?I2)

- md:eval\_args(\[0, 0.012\], \[0, 0.012\])

### md:apply(add, \[0, 0.012\], ?J2)

- md:apply(add, \[0, 0.012\], 0.012)

### md:calculate(add, \[0, 0.012\], ?K2)

- md:calculate(add, \[0, 0.012\], 0.012)

### md:shortest(12, 3, ?L2)

- md:shortest(12, 3, 0.012)

### md:number(0.999)

Yes.

### md:is(?Q1, md:native(`mul(1, decimal(999, 3))`, \[1, 0.999\]))

- md:is(0.999, md:native(`mul(1, decimal(999, 3))`, \[1, 0.999\]))

### md:eval(md:native(`mul(1, decimal(999, 3))`, \[1, 0.999\]), ?M2)

- md:eval(md:native(`mul(1, decimal(999, 3))`, \[1, 0.999\]), 0.999)

### md:all\_native(\[1, 0.999\])

No.

### md:eval(`mul(1, decimal(999, 3))`, ?N2)

- md:eval(`mul(1, decimal(999, 3))`, 0.999)

### md:eval\_args(\[1, 0.999\], ?O2)

- md:eval\_args(\[1, 0.999\], \[1, 0.999\])

### md:apply(mul, \[1, 0.999\], ?P2)

- md:apply(mul, \[1, 0.999\], 0.999)

### md:calculate(mul, \[1, 0.999\], ?Q2)

- md:calculate(mul, \[1, 0.999\], 0.999)

### md:shortest(999, 3, ?R2)

- md:shortest(999, 3, 0.999)

### md:compare(gt, 0.999, 0.94)

Yes.

### md:order(0.999, 0.94, ?S2)

- md:order(0.999, 0.94, "\>")

### md:srl\_compare(999, 940, ?T2)

- md:srl\_compare(999, 940, "\>")

### md:compare(lt, 0.012, 0.03)

Yes.

### md:order(0.012, 0.03, ?U2)

- md:order(0.012, 0.03, "\<")

### md:srl\_compare(12, 30, ?V2)

- md:srl\_compare(12, 30, "\<")

### md:number(0.995)

Yes.

### md:is(?W2, md:native(`mul(1, decimal(995, 3))`, \[1, 0.995\]))

- md:is(0.995, md:native(`mul(1, decimal(995, 3))`, \[1, 0.995\]))

### md:eval(md:native(`mul(1, decimal(995, 3))`, \[1, 0.995\]), ?X2)

- md:eval(md:native(`mul(1, decimal(995, 3))`, \[1, 0.995\]), 0.995)

### md:all\_native(\[1, 0.995\])

No.

### md:eval(`mul(1, decimal(995, 3))`, ?Y2)

- md:eval(`mul(1, decimal(995, 3))`, 0.995)

### md:eval\_args(\[1, 0.995\], ?Z2)

- md:eval\_args(\[1, 0.995\], \[1, 0.995\])

### md:apply(mul, \[1, 0.995\], ?A3)

- md:apply(mul, \[1, 0.995\], 0.995)

### md:calculate(mul, \[1, 0.995\], ?B3)

- md:calculate(mul, \[1, 0.995\], 0.995)

### md:shortest(995, 3, ?C3)

- md:shortest(995, 3, 0.995)

### md:join(\[`all([])`, `one('train Gent Brugge')`\], ?B2)

- md:join(\[`all([])`, `one('train Gent Brugge')`\], \[train Gent Brugge\])

### md:join(\[`one('train Gent Brugge')`\], ?D3)

- md:join(\[`one('train Gent Brugge')`\], \[train Gent Brugge\])

### md:append("\[\]", \[train Gent Brugge\], ?E3)

- md:append("\[\]", \[train Gent Brugge\], \[train Gent Brugge\])

### md:number(1600)

Yes.

### md:is(?H1, md:native(`add(0, 1600)`, \[0, 1600\]))

- md:is(1600, md:native(`add(0, 1600)`, \[0, 1600\]))

### md:eval(md:native(`add(0, 1600)`, \[0, 1600\]), ?F3)

- md:eval(md:native(`add(0, 1600)`, \[0, 1600\]), 1600)

### md:all\_native(\[0, 1600\])

Yes.

### md:number(0.007)

Yes.

### md:is(?J1, md:native(`add(0, decimal(7, 3))`, \[0, 0.007\]))

- md:is(0.007, md:native(`add(0, decimal(7, 3))`, \[0, 0.007\]))

### md:eval(md:native(`add(0, decimal(7, 3))`, \[0, 0.007\]), ?G3)

- md:eval(md:native(`add(0, decimal(7, 3))`, \[0, 0.007\]), 0.007)

### md:all\_native(\[0, 0.007\])

No.

### md:eval(`add(0, decimal(7, 3))`, ?H3)

- md:eval(`add(0, decimal(7, 3))`, 0.007)

### md:eval\_args(\[0, 0.007\], ?I3)

- md:eval\_args(\[0, 0.007\], \[0, 0.007\])

### md:apply(add, \[0, 0.007\], ?J3)

- md:apply(add, \[0, 0.007\], 0.007)

### md:calculate(add, \[0, 0.007\], ?K3)

- md:calculate(add, \[0, 0.007\], 0.007)

### md:shortest(7, 3, ?L3)

- md:shortest(7, 3, 0.007)

### md:compare(lt, 0.007, 0.03)

Yes.

### md:order(0.007, 0.03, ?M3)

- md:order(0.007, 0.03, "\<")

### md:srl\_compare(7, 30, ?N3)

- md:srl\_compare(7, 30, "\<")

### md:join(\[`all([])`, `one('fly Gent Kortrijk')`\], ?B2)

- md:join(\[`all([])`, `one('fly Gent Kortrijk')`\], \[fly Gent Kortrijk\])

### md:join(\[`one('fly Gent Kortrijk')`\], ?O3)

- md:join(\[`one('fly Gent Kortrijk')`\], \[fly Gent Kortrijk\])

### md:append("\[\]", \[fly Gent Kortrijk\], ?P3)

- md:append("\[\]", \[fly Gent Kortrijk\], \[fly Gent Kortrijk\])

### act(\[Brugge, mid, none\], ?X, ?Y, ?Z, ?A1, ?B1, ?C1)

- act(\[Brugge, mid, none\], \[Kortrijk, low, none\], fly Brugge Kortrijk, 1600, 0.007, 0.985, 0.98)
- act(\[Brugge, mid, none\], \[Brugge, full, none\], top up, 400, 0.003, 0.999, 0.98)
- act(\[Brugge, mid, none\], \[Oostende, low, none\], public coastline, 1300, 0.006, 0.97, 0.96)
- act(\[Brugge, mid, none\], \[Brugge, mid, yes\], buy permit, 450, 0.002, 0.98, 1)

### md:is(?D1, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?Q3)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 7)

Yes.

### md:order(2, 7, ?R3)

- md:order(2, 7, "\<")

### md:srl\_compare(2, 7, ?S3)

- md:srl\_compare(2, 7, "\<")

### md:is(?H1, md:native(`add(1500, 1600)`, \[1500, 1600\]))

- md:is(3100, md:native(`add(1500, 1600)`, \[1500, 1600\]))

### md:eval(md:native(`add(1500, 1600)`, \[1500, 1600\]), ?T3)

- md:eval(md:native(`add(1500, 1600)`, \[1500, 1600\]), 3100)

### md:all\_native(\[1500, 1600\])

Yes.

### md:is(?J1, md:native(`add(decimal(6, 3), decimal(7, 3))`, \[0.006, 0.007\]))

- md:is(0.013, md:native(`add(decimal(6, 3), decimal(7, 3))`, \[0.006, 0.007\]))

### md:eval(md:native(`add(decimal(6, 3), decimal(7, 3))`, \[0.006, 0.007\]), ?U3)

- md:eval(md:native(`add(decimal(6, 3), decimal(7, 3))`, \[0.006, 0.007\]), 0.013)

### md:all\_native(\[0.006, 0.007\])

No.

### md:eval(`add(decimal(6, 3), decimal(7, 3))`, ?V3)

- md:eval(`add(decimal(6, 3), decimal(7, 3))`, 0.013)

### md:eval\_args(\[0.006, 0.007\], ?W3)

- md:eval\_args(\[0.006, 0.007\], \[0.006, 0.007\])

### md:apply(add, \[0.006, 0.007\], ?X3)

- md:apply(add, \[0.006, 0.007\], 0.013)

### md:calculate(add, \[0.006, 0.007\], ?Y3)

- md:calculate(add, \[0.006, 0.007\], 0.013)

### md:shortest(13, 3, ?Z3)

- md:shortest(13, 3, 0.013)

### md:number(0.985)

Yes.

### md:is(?Q1, md:native(`mul(decimal(99, 2), decimal(985, 3))`, \[0.99, 0.985\]))

- md:is(0.97515, md:native(`mul(decimal(99, 2), decimal(985, 3))`, \[0.99, 0.985\]))

### md:eval(md:native(`mul(decimal(99, 2), decimal(985, 3))`, \[0.99, 0.985\]), ?A4)

- md:eval(md:native(`mul(decimal(99, 2), decimal(985, 3))`, \[0.99, 0.985\]), 0.97515)

### md:all\_native(\[0.99, 0.985\])

No.

### md:eval(`mul(decimal(99, 2), decimal(985, 3))`, ?B4)

- md:eval(`mul(decimal(99, 2), decimal(985, 3))`, 0.97515)

### md:eval\_args(\[0.99, 0.985\], ?C4)

- md:eval\_args(\[0.99, 0.985\], \[0.99, 0.985\])

### md:apply(mul, \[0.99, 0.985\], ?D4)

- md:apply(mul, \[0.99, 0.985\], 0.97515)

### md:calculate(mul, \[0.99, 0.985\], ?E4)

- md:calculate(mul, \[0.99, 0.985\], 0.97515)

### md:shortest(97515, 5, ?F4)

- md:shortest(97515, 5, 0.97515)

### md:compare(gt, 0.97515, 0.94)

Yes.

### md:order(0.97515, 0.94, ?G4)

- md:order(0.97515, 0.94, "\>")

### md:srl\_compare(97515, 94000, ?H4)

- md:srl\_compare(97515, 94000, "\>")

### md:compare(lt, 0.013, 0.03)

Yes.

### md:order(0.013, 0.03, ?I4)

- md:order(0.013, 0.03, "\<")

### md:srl\_compare(13, 30, ?J4)

- md:srl\_compare(13, 30, "\<")

### md:number(0.98)

Yes.

### md:is(?W2, md:native(`mul(decimal(99, 2), decimal(98, 2))`, \[0.99, 0.98\]))

- md:is(0.9702, md:native(`mul(decimal(99, 2), decimal(98, 2))`, \[0.99, 0.98\]))

### md:eval(md:native(`mul(decimal(99, 2), decimal(98, 2))`, \[0.99, 0.98\]), ?K4)

- md:eval(md:native(`mul(decimal(99, 2), decimal(98, 2))`, \[0.99, 0.98\]), 0.9702)

### md:all\_native(\[0.99, 0.98\])

No.

### md:eval(`mul(decimal(99, 2), decimal(98, 2))`, ?L4)

- md:eval(`mul(decimal(99, 2), decimal(98, 2))`, 0.9702)

### md:eval\_args(\[0.99, 0.98\], ?M4)

- md:eval\_args(\[0.99, 0.98\], \[0.99, 0.98\])

### md:apply(mul, \[0.99, 0.98\], ?N4)

- md:apply(mul, \[0.99, 0.98\], 0.9702)

### md:calculate(mul, \[0.99, 0.98\], ?O4)

- md:calculate(mul, \[0.99, 0.98\], 0.9702)

### md:shortest(9702, 4, ?P4)

- md:shortest(9702, 4, 0.9702)

### md:join(\[`all(['fly Gent Brugge'])`, `one('fly Brugge Kortrijk')`\], ?B2)

- md:join(\[`all(['fly Gent Brugge'])`, `one('fly Brugge Kortrijk')`\], \[fly Gent Brugge, fly Brugge Kortrijk\])

### md:list(\[fly Gent Brugge\])

Yes.

### md:join(\[`one('fly Brugge Kortrijk')`\], ?Q4)

- md:join(\[`one('fly Brugge Kortrijk')`\], \[fly Brugge Kortrijk\])

### md:append(\[fly Gent Brugge\], \[fly Brugge Kortrijk\], ?R4)

- md:append(\[fly Gent Brugge\], \[fly Brugge Kortrijk\], \[fly Gent Brugge, fly Brugge Kortrijk\])

### md:append("\[\]", \[fly Brugge Kortrijk\], ?S4)

- md:append("\[\]", \[fly Brugge Kortrijk\], \[fly Brugge Kortrijk\])

### md:number(400)

Yes.

### md:is(?H1, md:native(`add(1500, 400)`, \[1500, 400\]))

- md:is(1900, md:native(`add(1500, 400)`, \[1500, 400\]))

### md:eval(md:native(`add(1500, 400)`, \[1500, 400\]), ?T4)

- md:eval(md:native(`add(1500, 400)`, \[1500, 400\]), 1900)

### md:all\_native(\[1500, 400\])

Yes.

### md:number(0.003)

Yes.

### md:is(?J1, md:native(`add(decimal(6, 3), decimal(3, 3))`, \[0.006, 0.003\]))

- md:is(0.009, md:native(`add(decimal(6, 3), decimal(3, 3))`, \[0.006, 0.003\]))

### md:eval(md:native(`add(decimal(6, 3), decimal(3, 3))`, \[0.006, 0.003\]), ?U4)

- md:eval(md:native(`add(decimal(6, 3), decimal(3, 3))`, \[0.006, 0.003\]), 0.009)

### md:all\_native(\[0.006, 0.003\])

No.

### md:eval(`add(decimal(6, 3), decimal(3, 3))`, ?V4)

- md:eval(`add(decimal(6, 3), decimal(3, 3))`, 0.009)

### md:eval\_args(\[0.006, 0.003\], ?W4)

- md:eval\_args(\[0.006, 0.003\], \[0.006, 0.003\])

### md:apply(add, \[0.006, 0.003\], ?X4)

- md:apply(add, \[0.006, 0.003\], 0.009)

### md:calculate(add, \[0.006, 0.003\], ?Y4)

- md:calculate(add, \[0.006, 0.003\], 0.009)

### md:shortest(9, 3, ?Z4)

- md:shortest(9, 3, 0.009)

### md:is(?Q1, md:native(`mul(decimal(99, 2), decimal(999, 3))`, \[0.99, 0.999\]))

- md:is(0.98901, md:native(`mul(decimal(99, 2), decimal(999, 3))`, \[0.99, 0.999\]))

### md:eval(md:native(`mul(decimal(99, 2), decimal(999, 3))`, \[0.99, 0.999\]), ?A5)

- md:eval(md:native(`mul(decimal(99, 2), decimal(999, 3))`, \[0.99, 0.999\]), 0.98901)

### md:all\_native(\[0.99, 0.999\])

No.

### md:eval(`mul(decimal(99, 2), decimal(999, 3))`, ?B5)

- md:eval(`mul(decimal(99, 2), decimal(999, 3))`, 0.98901)

### md:eval\_args(\[0.99, 0.999\], ?C5)

- md:eval\_args(\[0.99, 0.999\], \[0.99, 0.999\])

### md:apply(mul, \[0.99, 0.999\], ?D5)

- md:apply(mul, \[0.99, 0.999\], 0.98901)

### md:calculate(mul, \[0.99, 0.999\], ?E5)

- md:calculate(mul, \[0.99, 0.999\], 0.98901)

### md:shortest(98901, 5, ?F5)

- md:shortest(98901, 5, 0.98901)

### md:compare(gt, 0.98901, 0.94)

Yes.

### md:order(0.98901, 0.94, ?G5)

- md:order(0.98901, 0.94, "\>")

### md:srl\_compare(98901, 94000, ?H5)

- md:srl\_compare(98901, 94000, "\>")

### md:compare(lt, 0.009, 0.03)

Yes.

### md:order(0.009, 0.03, ?I5)

- md:order(0.009, 0.03, "\<")

### md:srl\_compare(9, 30, ?J5)

- md:srl\_compare(9, 30, "\<")

### md:join(\[`all(['fly Gent Brugge'])`, `one('top up')`\], ?B2)

- md:join(\[`all(['fly Gent Brugge'])`, `one('top up')`\], \[fly Gent Brugge, top up\])

### md:join(\[`one('top up')`\], ?K5)

- md:join(\[`one('top up')`\], \[top up\])

### md:append(\[fly Gent Brugge\], \[top up\], ?L5)

- md:append(\[fly Gent Brugge\], \[top up\], \[fly Gent Brugge, top up\])

### md:append("\[\]", \[top up\], ?M5)

- md:append("\[\]", \[top up\], \[top up\])

### md:number(1300)

Yes.

### md:is(?H1, md:native(`add(1500, 1300)`, \[1500, 1300\]))

- md:is(2800, md:native(`add(1500, 1300)`, \[1500, 1300\]))

### md:eval(md:native(`add(1500, 1300)`, \[1500, 1300\]), ?N5)

- md:eval(md:native(`add(1500, 1300)`, \[1500, 1300\]), 2800)

### md:all\_native(\[1500, 1300\])

Yes.

### md:is(?J1, md:native(`add(decimal(6, 3), decimal(6, 3))`, \[0.006, 0.006\]))

- md:is(0.012, md:native(`add(decimal(6, 3), decimal(6, 3))`, \[0.006, 0.006\]))

### md:eval(md:native(`add(decimal(6, 3), decimal(6, 3))`, \[0.006, 0.006\]), ?O5)

- md:eval(md:native(`add(decimal(6, 3), decimal(6, 3))`, \[0.006, 0.006\]), 0.012)

### md:all\_native(\[0.006, 0.006\])

No.

### md:eval(`add(decimal(6, 3), decimal(6, 3))`, ?P5)

- md:eval(`add(decimal(6, 3), decimal(6, 3))`, 0.012)

### md:eval\_args(\[0.006, 0.006\], ?Q5)

- md:eval\_args(\[0.006, 0.006\], \[0.006, 0.006\])

### md:apply(add, \[0.006, 0.006\], ?R5)

- md:apply(add, \[0.006, 0.006\], 0.012)

### md:calculate(add, \[0.006, 0.006\], ?S5)

- md:calculate(add, \[0.006, 0.006\], 0.012)

### md:number(0.97)

Yes.

### md:is(?Q1, md:native(`mul(decimal(99, 2), decimal(97, 2))`, \[0.99, 0.97\]))

- md:is(0.9603, md:native(`mul(decimal(99, 2), decimal(97, 2))`, \[0.99, 0.97\]))

### md:eval(md:native(`mul(decimal(99, 2), decimal(97, 2))`, \[0.99, 0.97\]), ?T5)

- md:eval(md:native(`mul(decimal(99, 2), decimal(97, 2))`, \[0.99, 0.97\]), 0.9603)

### md:all\_native(\[0.99, 0.97\])

No.

### md:eval(`mul(decimal(99, 2), decimal(97, 2))`, ?U5)

- md:eval(`mul(decimal(99, 2), decimal(97, 2))`, 0.9603)

### md:eval\_args(\[0.99, 0.97\], ?V5)

- md:eval\_args(\[0.99, 0.97\], \[0.99, 0.97\])

### md:apply(mul, \[0.99, 0.97\], ?W5)

- md:apply(mul, \[0.99, 0.97\], 0.9603)

### md:calculate(mul, \[0.99, 0.97\], ?X5)

- md:calculate(mul, \[0.99, 0.97\], 0.9603)

### md:shortest(9603, 4, ?Y5)

- md:shortest(9603, 4, 0.9603)

### md:compare(gt, 0.9603, 0.94)

Yes.

### md:order(0.9603, 0.94, ?Z5)

- md:order(0.9603, 0.94, "\>")

### md:srl\_compare(9603, 9400, ?A6)

- md:srl\_compare(9603, 9400, "\>")

### md:number(0.96)

Yes.

### md:is(?W2, md:native(`mul(decimal(99, 2), decimal(96, 2))`, \[0.99, 0.96\]))

- md:is(0.9504, md:native(`mul(decimal(99, 2), decimal(96, 2))`, \[0.99, 0.96\]))

### md:eval(md:native(`mul(decimal(99, 2), decimal(96, 2))`, \[0.99, 0.96\]), ?B6)

- md:eval(md:native(`mul(decimal(99, 2), decimal(96, 2))`, \[0.99, 0.96\]), 0.9504)

### md:all\_native(\[0.99, 0.96\])

No.

### md:eval(`mul(decimal(99, 2), decimal(96, 2))`, ?C6)

- md:eval(`mul(decimal(99, 2), decimal(96, 2))`, 0.9504)

### md:eval\_args(\[0.99, 0.96\], ?D6)

- md:eval\_args(\[0.99, 0.96\], \[0.99, 0.96\])

### md:apply(mul, \[0.99, 0.96\], ?E6)

- md:apply(mul, \[0.99, 0.96\], 0.9504)

### md:calculate(mul, \[0.99, 0.96\], ?F6)

- md:calculate(mul, \[0.99, 0.96\], 0.9504)

### md:shortest(9504, 4, ?G6)

- md:shortest(9504, 4, 0.9504)

### md:join(\[`all(['fly Gent Brugge'])`, `one('public coastline')`\], ?B2)

- md:join(\[`all(['fly Gent Brugge'])`, `one('public coastline')`\], \[fly Gent Brugge, public coastline\])

### md:join(\[`one('public coastline')`\], ?H6)

- md:join(\[`one('public coastline')`\], \[public coastline\])

### md:append(\[fly Gent Brugge\], \[public coastline\], ?I6)

- md:append(\[fly Gent Brugge\], \[public coastline\], \[fly Gent Brugge, public coastline\])

### md:append("\[\]", \[public coastline\], ?J6)

- md:append("\[\]", \[public coastline\], \[public coastline\])

### md:number(450)

Yes.

### md:is(?H1, md:native(`add(1500, 450)`, \[1500, 450\]))

- md:is(1950, md:native(`add(1500, 450)`, \[1500, 450\]))

### md:eval(md:native(`add(1500, 450)`, \[1500, 450\]), ?K6)

- md:eval(md:native(`add(1500, 450)`, \[1500, 450\]), 1950)

### md:all\_native(\[1500, 450\])

Yes.

### md:number(0.002)

Yes.

### md:is(?J1, md:native(`add(decimal(6, 3), decimal(2, 3))`, \[0.006, 0.002\]))

- md:is(0.008, md:native(`add(decimal(6, 3), decimal(2, 3))`, \[0.006, 0.002\]))

### md:eval(md:native(`add(decimal(6, 3), decimal(2, 3))`, \[0.006, 0.002\]), ?L6)

- md:eval(md:native(`add(decimal(6, 3), decimal(2, 3))`, \[0.006, 0.002\]), 0.008)

### md:all\_native(\[0.006, 0.002\])

No.

### md:eval(`add(decimal(6, 3), decimal(2, 3))`, ?M6)

- md:eval(`add(decimal(6, 3), decimal(2, 3))`, 0.008)

### md:eval\_args(\[0.006, 0.002\], ?N6)

- md:eval\_args(\[0.006, 0.002\], \[0.006, 0.002\])

### md:apply(add, \[0.006, 0.002\], ?O6)

- md:apply(add, \[0.006, 0.002\], 0.008)

### md:calculate(add, \[0.006, 0.002\], ?P6)

- md:calculate(add, \[0.006, 0.002\], 0.008)

### md:shortest(8, 3, ?Q6)

- md:shortest(8, 3, 0.008)

### md:compare(gt, 0.9702, 0.94)

Yes.

### md:order(0.9702, 0.94, ?R6)

- md:order(0.9702, 0.94, "\>")

### md:srl\_compare(9702, 9400, ?S6)

- md:srl\_compare(9702, 9400, "\>")

### md:compare(lt, 0.008, 0.03)

Yes.

### md:order(0.008, 0.03, ?T6)

- md:order(0.008, 0.03, "\<")

### md:srl\_compare(8, 30, ?U6)

- md:srl\_compare(8, 30, "\<")

### md:is(?W2, md:native(`mul(decimal(99, 2), 1)`, \[0.99, 1\]))

- md:is(0.99, md:native(`mul(decimal(99, 2), 1)`, \[0.99, 1\]))

### md:eval(md:native(`mul(decimal(99, 2), 1)`, \[0.99, 1\]), ?V6)

- md:eval(md:native(`mul(decimal(99, 2), 1)`, \[0.99, 1\]), 0.99)

### md:all\_native(\[0.99, 1\])

No.

### md:eval(`mul(decimal(99, 2), 1)`, ?W6)

- md:eval(`mul(decimal(99, 2), 1)`, 0.99)

### md:eval\_args(\[0.99, 1\], ?X6)

- md:eval\_args(\[0.99, 1\], \[0.99, 1\])

### md:apply(mul, \[0.99, 1\], ?Y6)

- md:apply(mul, \[0.99, 1\], 0.99)

### md:calculate(mul, \[0.99, 1\], ?Z6)

- md:calculate(mul, \[0.99, 1\], 0.99)

### md:join(\[`all(['fly Gent Brugge'])`, `one('buy permit')`\], ?B2)

- md:join(\[`all(['fly Gent Brugge'])`, `one('buy permit')`\], \[fly Gent Brugge, buy permit\])

### md:join(\[`one('buy permit')`\], ?A7)

- md:join(\[`one('buy permit')`\], \[buy permit\])

### md:append(\[fly Gent Brugge\], \[buy permit\], ?B7)

- md:append(\[fly Gent Brugge\], \[buy permit\], \[fly Gent Brugge, buy permit\])

### md:append("\[\]", \[buy permit\], ?C7)

- md:append("\[\]", \[buy permit\], \[buy permit\])

### act(\[Brugge, full, none\], ?X, ?Y, ?Z, ?A1, ?B1, ?C1)

- act(\[Brugge, full, none\], \[Oostende, mid, none\], public coastline, 1200, 0.006, 0.975, 0.96)
- act(\[Brugge, full, none\], \[Brugge, full, yes\], buy permit, 450, 0.002, 0.98, 1)

### md:number(1200)

Yes.

### md:is(?H1, md:native(`add(1700, 1200)`, \[1700, 1200\]))

- md:is(2900, md:native(`add(1700, 1200)`, \[1700, 1200\]))

### md:eval(md:native(`add(1700, 1200)`, \[1700, 1200\]), ?D7)

- md:eval(md:native(`add(1700, 1200)`, \[1700, 1200\]), 2900)

### md:all\_native(\[1700, 1200\])

Yes.

### md:is(?J1, md:native(`add(decimal(12, 3), decimal(6, 3))`, \[0.012, 0.006\]))

- md:is(0.018, md:native(`add(decimal(12, 3), decimal(6, 3))`, \[0.012, 0.006\]))

### md:eval(md:native(`add(decimal(12, 3), decimal(6, 3))`, \[0.012, 0.006\]), ?E7)

- md:eval(md:native(`add(decimal(12, 3), decimal(6, 3))`, \[0.012, 0.006\]), 0.018)

### md:all\_native(\[0.012, 0.006\])

No.

### md:eval(`add(decimal(12, 3), decimal(6, 3))`, ?F7)

- md:eval(`add(decimal(12, 3), decimal(6, 3))`, 0.018)

### md:eval\_args(\[0.012, 0.006\], ?G7)

- md:eval\_args(\[0.012, 0.006\], \[0.012, 0.006\])

### md:apply(add, \[0.012, 0.006\], ?H7)

- md:apply(add, \[0.012, 0.006\], 0.018)

### md:calculate(add, \[0.012, 0.006\], ?I7)

- md:calculate(add, \[0.012, 0.006\], 0.018)

### md:shortest(18, 3, ?J7)

- md:shortest(18, 3, 0.018)

### md:number(0.975)

Yes.

### md:is(?Q1, md:native(`mul(decimal(999, 3), decimal(975, 3))`, \[0.999, 0.975\]))

- md:is(0.974025, md:native(`mul(decimal(999, 3), decimal(975, 3))`, \[0.999, 0.975\]))

### md:eval(md:native(`mul(decimal(999, 3), decimal(975, 3))`, \[0.999, 0.975\]), ?K7)

- md:eval(md:native(`mul(decimal(999, 3), decimal(975, 3))`, \[0.999, 0.975\]), 0.974025)

### md:all\_native(\[0.999, 0.975\])

No.

### md:eval(`mul(decimal(999, 3), decimal(975, 3))`, ?L7)

- md:eval(`mul(decimal(999, 3), decimal(975, 3))`, 0.974025)

### md:eval\_args(\[0.999, 0.975\], ?M7)

- md:eval\_args(\[0.999, 0.975\], \[0.999, 0.975\])

### md:apply(mul, \[0.999, 0.975\], ?N7)

- md:apply(mul, \[0.999, 0.975\], 0.974025)

### md:calculate(mul, \[0.999, 0.975\], ?O7)

- md:calculate(mul, \[0.999, 0.975\], 0.974025)

### md:shortest(974025, 6, ?P7)

- md:shortest(974025, 6, 0.974025)

### md:compare(gt, 0.974025, 0.94)

Yes.

### md:order(0.974025, 0.94, ?Q7)

- md:order(0.974025, 0.94, "\>")

### md:srl\_compare(974025, 940000, ?R7)

- md:srl\_compare(974025, 940000, "\>")

### md:compare(lt, 0.018, 0.03)

Yes.

### md:order(0.018, 0.03, ?S7)

- md:order(0.018, 0.03, "\<")

### md:srl\_compare(18, 30, ?T7)

- md:srl\_compare(18, 30, "\<")

### md:is(?W2, md:native(`mul(decimal(995, 3), decimal(96, 2))`, \[0.995, 0.96\]))

- md:is(0.9552, md:native(`mul(decimal(995, 3), decimal(96, 2))`, \[0.995, 0.96\]))

### md:eval(md:native(`mul(decimal(995, 3), decimal(96, 2))`, \[0.995, 0.96\]), ?U7)

- md:eval(md:native(`mul(decimal(995, 3), decimal(96, 2))`, \[0.995, 0.96\]), 0.9552)

### md:all\_native(\[0.995, 0.96\])

No.

### md:eval(`mul(decimal(995, 3), decimal(96, 2))`, ?V7)

- md:eval(`mul(decimal(995, 3), decimal(96, 2))`, 0.9552)

### md:eval\_args(\[0.995, 0.96\], ?W7)

- md:eval\_args(\[0.995, 0.96\], \[0.995, 0.96\])

### md:apply(mul, \[0.995, 0.96\], ?X7)

- md:apply(mul, \[0.995, 0.96\], 0.9552)

### md:calculate(mul, \[0.995, 0.96\], ?Y7)

- md:calculate(mul, \[0.995, 0.96\], 0.9552)

### md:shortest(95520, 5, ?Z7)

- md:shortest(95520, 5, 0.9552)

### md:shortest(9552, 4, ?A8)

- md:shortest(9552, 4, 0.9552)

### md:join(\[`all(['train Gent Brugge'])`, `one('public coastline')`\], ?B2)

- md:join(\[`all(['train Gent Brugge'])`, `one('public coastline')`\], \[train Gent Brugge, public coastline\])

### md:list(\[train Gent Brugge\])

Yes.

### md:append(\[train Gent Brugge\], \[public coastline\], ?B8)

- md:append(\[train Gent Brugge\], \[public coastline\], \[train Gent Brugge, public coastline\])

### md:is(?H1, md:native(`add(1700, 450)`, \[1700, 450\]))

- md:is(2150, md:native(`add(1700, 450)`, \[1700, 450\]))

### md:eval(md:native(`add(1700, 450)`, \[1700, 450\]), ?C8)

- md:eval(md:native(`add(1700, 450)`, \[1700, 450\]), 2150)

### md:all\_native(\[1700, 450\])

Yes.

### md:is(?J1, md:native(`add(decimal(12, 3), decimal(2, 3))`, \[0.012, 0.002\]))

- md:is(0.014, md:native(`add(decimal(12, 3), decimal(2, 3))`, \[0.012, 0.002\]))

### md:eval(md:native(`add(decimal(12, 3), decimal(2, 3))`, \[0.012, 0.002\]), ?D8)

- md:eval(md:native(`add(decimal(12, 3), decimal(2, 3))`, \[0.012, 0.002\]), 0.014)

### md:all\_native(\[0.012, 0.002\])

No.

### md:eval(`add(decimal(12, 3), decimal(2, 3))`, ?E8)

- md:eval(`add(decimal(12, 3), decimal(2, 3))`, 0.014)

### md:eval\_args(\[0.012, 0.002\], ?F8)

- md:eval\_args(\[0.012, 0.002\], \[0.012, 0.002\])

### md:apply(add, \[0.012, 0.002\], ?G8)

- md:apply(add, \[0.012, 0.002\], 0.014)

### md:calculate(add, \[0.012, 0.002\], ?H8)

- md:calculate(add, \[0.012, 0.002\], 0.014)

### md:shortest(14, 3, ?I8)

- md:shortest(14, 3, 0.014)

### md:is(?Q1, md:native(`mul(decimal(999, 3), decimal(98, 2))`, \[0.999, 0.98\]))

- md:is(0.97902, md:native(`mul(decimal(999, 3), decimal(98, 2))`, \[0.999, 0.98\]))

### md:eval(md:native(`mul(decimal(999, 3), decimal(98, 2))`, \[0.999, 0.98\]), ?J8)

- md:eval(md:native(`mul(decimal(999, 3), decimal(98, 2))`, \[0.999, 0.98\]), 0.97902)

### md:all\_native(\[0.999, 0.98\])

No.

### md:eval(`mul(decimal(999, 3), decimal(98, 2))`, ?K8)

- md:eval(`mul(decimal(999, 3), decimal(98, 2))`, 0.97902)

### md:eval\_args(\[0.999, 0.98\], ?L8)

- md:eval\_args(\[0.999, 0.98\], \[0.999, 0.98\])

### md:apply(mul, \[0.999, 0.98\], ?M8)

- md:apply(mul, \[0.999, 0.98\], 0.97902)

### md:calculate(mul, \[0.999, 0.98\], ?N8)

- md:calculate(mul, \[0.999, 0.98\], 0.97902)

### md:shortest(97902, 5, ?O8)

- md:shortest(97902, 5, 0.97902)

### md:compare(gt, 0.97902, 0.94)

Yes.

### md:order(0.97902, 0.94, ?P8)

- md:order(0.97902, 0.94, "\>")

### md:srl\_compare(97902, 94000, ?Q8)

- md:srl\_compare(97902, 94000, "\>")

### md:compare(lt, 0.014, 0.03)

Yes.

### md:order(0.014, 0.03, ?R8)

- md:order(0.014, 0.03, "\<")

### md:srl\_compare(14, 30, ?S8)

- md:srl\_compare(14, 30, "\<")

### md:is(?W2, md:native(`mul(decimal(995, 3), 1)`, \[0.995, 1\]))

- md:is(0.995, md:native(`mul(decimal(995, 3), 1)`, \[0.995, 1\]))

### md:eval(md:native(`mul(decimal(995, 3), 1)`, \[0.995, 1\]), ?T8)

- md:eval(md:native(`mul(decimal(995, 3), 1)`, \[0.995, 1\]), 0.995)

### md:all\_native(\[0.995, 1\])

No.

### md:eval(`mul(decimal(995, 3), 1)`, ?U8)

- md:eval(`mul(decimal(995, 3), 1)`, 0.995)

### md:eval\_args(\[0.995, 1\], ?V8)

- md:eval\_args(\[0.995, 1\], \[0.995, 1\])

### md:apply(mul, \[0.995, 1\], ?W8)

- md:apply(mul, \[0.995, 1\], 0.995)

### md:calculate(mul, \[0.995, 1\], ?X8)

- md:calculate(mul, \[0.995, 1\], 0.995)

### md:join(\[`all(['train Gent Brugge'])`, `one('buy permit')`\], ?B2)

- md:join(\[`all(['train Gent Brugge'])`, `one('buy permit')`\], \[train Gent Brugge, buy permit\])

### md:append(\[train Gent Brugge\], \[buy permit\], ?Y8)

- md:append(\[train Gent Brugge\], \[buy permit\], \[train Gent Brugge, buy permit\])

### act(\[Kortrijk, mid, none\], ?X, ?Y, ?Z, ?A1, ?B1, ?C1)

- act(\[Kortrijk, mid, none\], \[Brugge, low, none\], fly Kortrijk Brugge, 1600, 0.007, 0.99, 0.99)
- act(\[Kortrijk, mid, none\], \[Kortrijk, full, none\], emergency charge, 500, 0.003, 0.999, 0.95)
- act(\[Kortrijk, mid, none\], \[Kortrijk, mid, yes\], get zone permit, 300, 0.001, 0.999, 1)

### md:is(?H1, md:native(`add(1600, 1600)`, \[1600, 1600\]))

- md:is(3200, md:native(`add(1600, 1600)`, \[1600, 1600\]))

### md:eval(md:native(`add(1600, 1600)`, \[1600, 1600\]), ?Z8)

- md:eval(md:native(`add(1600, 1600)`, \[1600, 1600\]), 3200)

### md:all\_native(\[1600, 1600\])

Yes.

### md:is(?J1, md:native(`add(decimal(7, 3), decimal(7, 3))`, \[0.007, 0.007\]))

- md:is(0.014, md:native(`add(decimal(7, 3), decimal(7, 3))`, \[0.007, 0.007\]))

### md:eval(md:native(`add(decimal(7, 3), decimal(7, 3))`, \[0.007, 0.007\]), ?A9)

- md:eval(md:native(`add(decimal(7, 3), decimal(7, 3))`, \[0.007, 0.007\]), 0.014)

### md:all\_native(\[0.007, 0.007\])

No.

### md:eval(`add(decimal(7, 3), decimal(7, 3))`, ?B9)

- md:eval(`add(decimal(7, 3), decimal(7, 3))`, 0.014)

### md:eval\_args(\[0.007, 0.007\], ?C9)

- md:eval\_args(\[0.007, 0.007\], \[0.007, 0.007\])

### md:apply(add, \[0.007, 0.007\], ?D9)

- md:apply(add, \[0.007, 0.007\], 0.014)

### md:calculate(add, \[0.007, 0.007\], ?E9)

- md:calculate(add, \[0.007, 0.007\], 0.014)

### md:is(?Q1, md:native(`mul(decimal(99, 2), decimal(99, 2))`, \[0.99, 0.99\]))

- md:is(0.9801, md:native(`mul(decimal(99, 2), decimal(99, 2))`, \[0.99, 0.99\]))

### md:eval(md:native(`mul(decimal(99, 2), decimal(99, 2))`, \[0.99, 0.99\]), ?F9)

- md:eval(md:native(`mul(decimal(99, 2), decimal(99, 2))`, \[0.99, 0.99\]), 0.9801)

### md:all\_native(\[0.99, 0.99\])

No.

### md:eval(`mul(decimal(99, 2), decimal(99, 2))`, ?G9)

- md:eval(`mul(decimal(99, 2), decimal(99, 2))`, 0.9801)

### md:eval\_args(\[0.99, 0.99\], ?H9)

- md:eval\_args(\[0.99, 0.99\], \[0.99, 0.99\])

### md:apply(mul, \[0.99, 0.99\], ?I9)

- md:apply(mul, \[0.99, 0.99\], 0.9801)

### md:calculate(mul, \[0.99, 0.99\], ?J9)

- md:calculate(mul, \[0.99, 0.99\], 0.9801)

### md:shortest(9801, 4, ?K9)

- md:shortest(9801, 4, 0.9801)

### md:compare(gt, 0.9801, 0.94)

Yes.

### md:order(0.9801, 0.94, ?L9)

- md:order(0.9801, 0.94, "\>")

### md:srl\_compare(9801, 9400, ?M9)

- md:srl\_compare(9801, 9400, "\>")

### md:join(\[`all(['fly Gent Kortrijk'])`, `one('fly Kortrijk Brugge')`\], ?B2)

- md:join(\[`all(['fly Gent Kortrijk'])`, `one('fly Kortrijk Brugge')`\], \[fly Gent Kortrijk, fly Kortrijk Brugge\])

### md:list(\[fly Gent Kortrijk\])

Yes.

### md:join(\[`one('fly Kortrijk Brugge')`\], ?N9)

- md:join(\[`one('fly Kortrijk Brugge')`\], \[fly Kortrijk Brugge\])

### md:append(\[fly Gent Kortrijk\], \[fly Kortrijk Brugge\], ?O9)

- md:append(\[fly Gent Kortrijk\], \[fly Kortrijk Brugge\], \[fly Gent Kortrijk, fly Kortrijk Brugge\])

### md:append("\[\]", \[fly Kortrijk Brugge\], ?P9)

- md:append("\[\]", \[fly Kortrijk Brugge\], \[fly Kortrijk Brugge\])

### md:number(500)

Yes.

### md:is(?H1, md:native(`add(1600, 500)`, \[1600, 500\]))

- md:is(2100, md:native(`add(1600, 500)`, \[1600, 500\]))

### md:eval(md:native(`add(1600, 500)`, \[1600, 500\]), ?Q9)

- md:eval(md:native(`add(1600, 500)`, \[1600, 500\]), 2100)

### md:all\_native(\[1600, 500\])

Yes.

### md:is(?J1, md:native(`add(decimal(7, 3), decimal(3, 3))`, \[0.007, 0.003\]))

- md:is(0.01, md:native(`add(decimal(7, 3), decimal(3, 3))`, \[0.007, 0.003\]))

### md:eval(md:native(`add(decimal(7, 3), decimal(3, 3))`, \[0.007, 0.003\]), ?R9)

- md:eval(md:native(`add(decimal(7, 3), decimal(3, 3))`, \[0.007, 0.003\]), 0.01)

### md:all\_native(\[0.007, 0.003\])

No.

### md:eval(`add(decimal(7, 3), decimal(3, 3))`, ?S9)

- md:eval(`add(decimal(7, 3), decimal(3, 3))`, 0.01)

### md:eval\_args(\[0.007, 0.003\], ?T9)

- md:eval\_args(\[0.007, 0.003\], \[0.007, 0.003\])

### md:apply(add, \[0.007, 0.003\], ?U9)

- md:apply(add, \[0.007, 0.003\], 0.01)

### md:calculate(add, \[0.007, 0.003\], ?V9)

- md:calculate(add, \[0.007, 0.003\], 0.01)

### md:shortest(10, 3, ?W9)

- md:shortest(10, 3, 0.01)

### md:shortest(1, 2, ?X9)

- md:shortest(1, 2, 0.01)

### md:compare(lt, 0.01, 0.03)

Yes.

### md:order(0.01, 0.03, ?Y9)

- md:order(0.01, 0.03, "\<")

### md:srl\_compare(1, 3, ?Z9)

- md:srl\_compare(1, 3, "\<")

### md:number(0.95)

Yes.

### md:is(?W2, md:native(`mul(decimal(99, 2), decimal(95, 2))`, \[0.99, 0.95\]))

- md:is(0.9405, md:native(`mul(decimal(99, 2), decimal(95, 2))`, \[0.99, 0.95\]))

### md:eval(md:native(`mul(decimal(99, 2), decimal(95, 2))`, \[0.99, 0.95\]), ?A10)

- md:eval(md:native(`mul(decimal(99, 2), decimal(95, 2))`, \[0.99, 0.95\]), 0.9405)

### md:all\_native(\[0.99, 0.95\])

No.

### md:eval(`mul(decimal(99, 2), decimal(95, 2))`, ?B10)

- md:eval(`mul(decimal(99, 2), decimal(95, 2))`, 0.9405)

### md:eval\_args(\[0.99, 0.95\], ?C10)

- md:eval\_args(\[0.99, 0.95\], \[0.99, 0.95\])

### md:apply(mul, \[0.99, 0.95\], ?D10)

- md:apply(mul, \[0.99, 0.95\], 0.9405)

### md:calculate(mul, \[0.99, 0.95\], ?E10)

- md:calculate(mul, \[0.99, 0.95\], 0.9405)

### md:shortest(9405, 4, ?F10)

- md:shortest(9405, 4, 0.9405)

### md:join(\[`all(['fly Gent Kortrijk'])`, `one('emergency charge')`\], ?B2)

- md:join(\[`all(['fly Gent Kortrijk'])`, `one('emergency charge')`\], \[fly Gent Kortrijk, emergency charge\])

### md:join(\[`one('emergency charge')`\], ?G10)

- md:join(\[`one('emergency charge')`\], \[emergency charge\])

### md:append(\[fly Gent Kortrijk\], \[emergency charge\], ?H10)

- md:append(\[fly Gent Kortrijk\], \[emergency charge\], \[fly Gent Kortrijk, emergency charge\])

### md:append("\[\]", \[emergency charge\], ?I10)

- md:append("\[\]", \[emergency charge\], \[emergency charge\])

### md:number(300)

Yes.

### md:is(?H1, md:native(`add(1600, 300)`, \[1600, 300\]))

- md:is(1900, md:native(`add(1600, 300)`, \[1600, 300\]))

### md:eval(md:native(`add(1600, 300)`, \[1600, 300\]), ?J10)

- md:eval(md:native(`add(1600, 300)`, \[1600, 300\]), 1900)

### md:all\_native(\[1600, 300\])

Yes.

### md:number(0.001)

Yes.

### md:is(?J1, md:native(`add(decimal(7, 3), decimal(1, 3))`, \[0.007, 0.001\]))

- md:is(0.008, md:native(`add(decimal(7, 3), decimal(1, 3))`, \[0.007, 0.001\]))

### md:eval(md:native(`add(decimal(7, 3), decimal(1, 3))`, \[0.007, 0.001\]), ?K10)

- md:eval(md:native(`add(decimal(7, 3), decimal(1, 3))`, \[0.007, 0.001\]), 0.008)

### md:all\_native(\[0.007, 0.001\])

No.

### md:eval(`add(decimal(7, 3), decimal(1, 3))`, ?L10)

- md:eval(`add(decimal(7, 3), decimal(1, 3))`, 0.008)

### md:eval\_args(\[0.007, 0.001\], ?M10)

- md:eval\_args(\[0.007, 0.001\], \[0.007, 0.001\])

### md:apply(add, \[0.007, 0.001\], ?N10)

- md:apply(add, \[0.007, 0.001\], 0.008)

### md:calculate(add, \[0.007, 0.001\], ?O10)

- md:calculate(add, \[0.007, 0.001\], 0.008)

### md:join(\[`all(['fly Gent Kortrijk'])`, `one('get zone permit')`\], ?B2)

- md:join(\[`all(['fly Gent Kortrijk'])`, `one('get zone permit')`\], \[fly Gent Kortrijk, get zone permit\])

### md:join(\[`one('get zone permit')`\], ?P10)

- md:join(\[`one('get zone permit')`\], \[get zone permit\])

### md:append(\[fly Gent Kortrijk\], \[get zone permit\], ?Q10)

- md:append(\[fly Gent Kortrijk\], \[get zone permit\], \[fly Gent Kortrijk, get zone permit\])

### md:append("\[\]", \[get zone permit\], ?R10)

- md:append("\[\]", \[get zone permit\], \[get zone permit\])

### act(\[Kortrijk, low, none\], ?X, ?Y, ?Z, ?A1, ?B1, ?C1)

- act(\[Kortrijk, low, none\], \[Kortrijk, low, yes\], get zone permit, 300, 0.001, 0.999, 1)

### md:number(2)

Yes.

### md:is(?D1, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?S10)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 7)

Yes.

### md:order(3, 7, ?T10)

- md:order(3, 7, "\<")

### md:srl\_compare(3, 7, ?U10)

- md:srl\_compare(3, 7, "\<")

### md:number(3100)

Yes.

### md:is(?H1, md:native(`add(3100, 300)`, \[3100, 300\]))

- md:is(3400, md:native(`add(3100, 300)`, \[3100, 300\]))

### md:eval(md:native(`add(3100, 300)`, \[3100, 300\]), ?V10)

- md:eval(md:native(`add(3100, 300)`, \[3100, 300\]), 3400)

### md:all\_native(\[3100, 300\])

Yes.

### md:number(0.013)

Yes.

### md:is(?J1, md:native(`add(decimal(13, 3), decimal(1, 3))`, \[0.013, 0.001\]))

- md:is(0.014, md:native(`add(decimal(13, 3), decimal(1, 3))`, \[0.013, 0.001\]))

### md:eval(md:native(`add(decimal(13, 3), decimal(1, 3))`, \[0.013, 0.001\]), ?W10)

- md:eval(md:native(`add(decimal(13, 3), decimal(1, 3))`, \[0.013, 0.001\]), 0.014)

### md:all\_native(\[0.013, 0.001\])

No.

### md:eval(`add(decimal(13, 3), decimal(1, 3))`, ?X10)

- md:eval(`add(decimal(13, 3), decimal(1, 3))`, 0.014)

### md:eval\_args(\[0.013, 0.001\], ?Y10)

- md:eval\_args(\[0.013, 0.001\], \[0.013, 0.001\])

### md:apply(add, \[0.013, 0.001\], ?Z10)

- md:apply(add, \[0.013, 0.001\], 0.014)

### md:calculate(add, \[0.013, 0.001\], ?A11)

- md:calculate(add, \[0.013, 0.001\], 0.014)

### md:number(0.97515)

Yes.

### md:is(?Q1, md:native(`mul(decimal(97515, 5), decimal(999, 3))`, \[0.97515, 0.999\]))

- md:is(0.97417485, md:native(`mul(decimal(97515, 5), decimal(999, 3))`, \[0.97515, 0.999\]))

### md:eval(md:native(`mul(decimal(97515, 5), decimal(999, 3))`, \[0.97515, 0.999\]), ?B11)

- md:eval(md:native(`mul(decimal(97515, 5), decimal(999, 3))`, \[0.97515, 0.999\]), 0.97417485)

### md:all\_native(\[0.97515, 0.999\])

No.

### md:eval(`mul(decimal(97515, 5), decimal(999, 3))`, ?C11)

- md:eval(`mul(decimal(97515, 5), decimal(999, 3))`, 0.97417485)

### md:eval\_args(\[0.97515, 0.999\], ?D11)

- md:eval\_args(\[0.97515, 0.999\], \[0.97515, 0.999\])

### md:apply(mul, \[0.97515, 0.999\], ?E11)

- md:apply(mul, \[0.97515, 0.999\], 0.97417485)

### md:calculate(mul, \[0.97515, 0.999\], ?F11)

- md:calculate(mul, \[0.97515, 0.999\], 0.97417485)

### md:shortest(97417485, 8, ?G11)

- md:shortest(97417485, 8, 0.97417485)

### md:compare(gt, 0.97417485, 0.94)

Yes.

### md:order(0.97417485, 0.94, ?H11)

- md:order(0.97417485, 0.94, "\>")

### md:srl\_compare(97417485, 94000000, ?I11)

- md:srl\_compare(97417485, 94000000, "\>")

### md:number(0.9702)

Yes.

### md:is(?W2, md:native(`mul(decimal(9702, 4), 1)`, \[0.9702, 1\]))

- md:is(0.9702, md:native(`mul(decimal(9702, 4), 1)`, \[0.9702, 1\]))

### md:eval(md:native(`mul(decimal(9702, 4), 1)`, \[0.9702, 1\]), ?J11)

- md:eval(md:native(`mul(decimal(9702, 4), 1)`, \[0.9702, 1\]), 0.9702)

### md:all\_native(\[0.9702, 1\])

No.

### md:eval(`mul(decimal(9702, 4), 1)`, ?K11)

- md:eval(`mul(decimal(9702, 4), 1)`, 0.9702)

### md:eval\_args(\[0.9702, 1\], ?L11)

- md:eval\_args(\[0.9702, 1\], \[0.9702, 1\])

### md:apply(mul, \[0.9702, 1\], ?M11)

- md:apply(mul, \[0.9702, 1\], 0.9702)

### md:calculate(mul, \[0.9702, 1\], ?N11)

- md:calculate(mul, \[0.9702, 1\], 0.9702)

### md:join(\[`all(['fly Gent Brugge', 'fly Brugge Kortrijk'])`, `one('get zone permit')`\], ?B2)

- md:join(\[`all(['fly Gent Brugge', 'fly Brugge Kortrijk'])`, `one('get zone permit')`\], \[fly Gent Brugge, fly Brugge Kortrijk, get zone permit\])

### md:list(\[fly Gent Brugge, fly Brugge Kortrijk\])

Yes.

### md:append(\[fly Gent Brugge, fly Brugge Kortrijk\], \[get zone permit\], ?O11)

- md:append(\[fly Gent Brugge, fly Brugge Kortrijk\], \[get zone permit\], \[fly Gent Brugge, fly Brugge Kortrijk, get zone permit\])

### md:append(\[fly Brugge Kortrijk\], \[get zone permit\], ?P11)

- md:append(\[fly Brugge Kortrijk\], \[get zone permit\], \[fly Brugge Kortrijk, get zone permit\])

### md:number(1900)

Yes.

### md:is(?H1, md:native(`add(1900, 1200)`, \[1900, 1200\]))

- md:is(3100, md:native(`add(1900, 1200)`, \[1900, 1200\]))

### md:eval(md:native(`add(1900, 1200)`, \[1900, 1200\]), ?Q11)

- md:eval(md:native(`add(1900, 1200)`, \[1900, 1200\]), 3100)

### md:all\_native(\[1900, 1200\])

Yes.

### md:number(0.009)

Yes.

### md:is(?J1, md:native(`add(decimal(9, 3), decimal(6, 3))`, \[0.009, 0.006\]))

- md:is(0.015, md:native(`add(decimal(9, 3), decimal(6, 3))`, \[0.009, 0.006\]))

### md:eval(md:native(`add(decimal(9, 3), decimal(6, 3))`, \[0.009, 0.006\]), ?R11)

- md:eval(md:native(`add(decimal(9, 3), decimal(6, 3))`, \[0.009, 0.006\]), 0.015)

### md:all\_native(\[0.009, 0.006\])

No.

### md:eval(`add(decimal(9, 3), decimal(6, 3))`, ?S11)

- md:eval(`add(decimal(9, 3), decimal(6, 3))`, 0.015)

### md:eval\_args(\[0.009, 0.006\], ?T11)

- md:eval\_args(\[0.009, 0.006\], \[0.009, 0.006\])

### md:apply(add, \[0.009, 0.006\], ?U11)

- md:apply(add, \[0.009, 0.006\], 0.015)

### md:calculate(add, \[0.009, 0.006\], ?V11)

- md:calculate(add, \[0.009, 0.006\], 0.015)

### md:shortest(15, 3, ?W11)

- md:shortest(15, 3, 0.015)

### md:number(0.98901)

Yes.

### md:is(?Q1, md:native(`mul(decimal(98901, 5), decimal(975, 3))`, \[0.98901, 0.975\]))

- md:is(0.96428475, md:native(`mul(decimal(98901, 5), decimal(975, 3))`, \[0.98901, 0.975\]))

### md:eval(md:native(`mul(decimal(98901, 5), decimal(975, 3))`, \[0.98901, 0.975\]), ?X11)

- md:eval(md:native(`mul(decimal(98901, 5), decimal(975, 3))`, \[0.98901, 0.975\]), 0.96428475)

### md:all\_native(\[0.98901, 0.975\])

No.

### md:eval(`mul(decimal(98901, 5), decimal(975, 3))`, ?Y11)

- md:eval(`mul(decimal(98901, 5), decimal(975, 3))`, 0.96428475)

### md:eval\_args(\[0.98901, 0.975\], ?Z11)

- md:eval\_args(\[0.98901, 0.975\], \[0.98901, 0.975\])

### md:apply(mul, \[0.98901, 0.975\], ?A12)

- md:apply(mul, \[0.98901, 0.975\], 0.96428475)

### md:calculate(mul, \[0.98901, 0.975\], ?B12)

- md:calculate(mul, \[0.98901, 0.975\], 0.96428475)

### md:shortest(96428475, 8, ?C12)

- md:shortest(96428475, 8, 0.96428475)

### md:compare(gt, 0.96428475, 0.94)

Yes.

### md:order(0.96428475, 0.94, ?D12)

- md:order(0.96428475, 0.94, "\>")

### md:srl\_compare(96428475, 94000000, ?E12)

- md:srl\_compare(96428475, 94000000, "\>")

### md:compare(lt, 0.015, 0.03)

Yes.

### md:order(0.015, 0.03, ?F12)

- md:order(0.015, 0.03, "\<")

### md:srl\_compare(15, 30, ?G12)

- md:srl\_compare(15, 30, "\<")

### md:is(?W2, md:native(`mul(decimal(9702, 4), decimal(96, 2))`, \[0.9702, 0.96\]))

- md:is(0.931392, md:native(`mul(decimal(9702, 4), decimal(96, 2))`, \[0.9702, 0.96\]))

### md:eval(md:native(`mul(decimal(9702, 4), decimal(96, 2))`, \[0.9702, 0.96\]), ?H12)

- md:eval(md:native(`mul(decimal(9702, 4), decimal(96, 2))`, \[0.9702, 0.96\]), 0.931392)

### md:all\_native(\[0.9702, 0.96\])

No.

### md:eval(`mul(decimal(9702, 4), decimal(96, 2))`, ?I12)

- md:eval(`mul(decimal(9702, 4), decimal(96, 2))`, 0.931392)

### md:eval\_args(\[0.9702, 0.96\], ?J12)

- md:eval\_args(\[0.9702, 0.96\], \[0.9702, 0.96\])

### md:apply(mul, \[0.9702, 0.96\], ?K12)

- md:apply(mul, \[0.9702, 0.96\], 0.931392)

### md:calculate(mul, \[0.9702, 0.96\], ?L12)

- md:calculate(mul, \[0.9702, 0.96\], 0.931392)

### md:shortest(931392, 6, ?M12)

- md:shortest(931392, 6, 0.931392)

### md:join(\[`all(['fly Gent Brugge', 'top up'])`, `one('public coastline')`\], ?B2)

- md:join(\[`all(['fly Gent Brugge', 'top up'])`, `one('public coastline')`\], \[fly Gent Brugge, top up, public coastline\])

### md:list(\[fly Gent Brugge, top up\])

Yes.

### md:append(\[fly Gent Brugge, top up\], \[public coastline\], ?N12)

- md:append(\[fly Gent Brugge, top up\], \[public coastline\], \[fly Gent Brugge, top up, public coastline\])

### md:append(\[top up\], \[public coastline\], ?O12)

- md:append(\[top up\], \[public coastline\], \[top up, public coastline\])

### md:is(?H1, md:native(`add(1900, 450)`, \[1900, 450\]))

- md:is(2350, md:native(`add(1900, 450)`, \[1900, 450\]))

### md:eval(md:native(`add(1900, 450)`, \[1900, 450\]), ?P12)

- md:eval(md:native(`add(1900, 450)`, \[1900, 450\]), 2350)

### md:all\_native(\[1900, 450\])

Yes.

### md:is(?J1, md:native(`add(decimal(9, 3), decimal(2, 3))`, \[0.009, 0.002\]))

- md:is(0.011, md:native(`add(decimal(9, 3), decimal(2, 3))`, \[0.009, 0.002\]))

### md:eval(md:native(`add(decimal(9, 3), decimal(2, 3))`, \[0.009, 0.002\]), ?Q12)

- md:eval(md:native(`add(decimal(9, 3), decimal(2, 3))`, \[0.009, 0.002\]), 0.011)

### md:all\_native(\[0.009, 0.002\])

No.

### md:eval(`add(decimal(9, 3), decimal(2, 3))`, ?R12)

- md:eval(`add(decimal(9, 3), decimal(2, 3))`, 0.011)

### md:eval\_args(\[0.009, 0.002\], ?S12)

- md:eval\_args(\[0.009, 0.002\], \[0.009, 0.002\])

### md:apply(add, \[0.009, 0.002\], ?T12)

- md:apply(add, \[0.009, 0.002\], 0.011)

### md:calculate(add, \[0.009, 0.002\], ?U12)

- md:calculate(add, \[0.009, 0.002\], 0.011)

### md:shortest(11, 3, ?V12)

- md:shortest(11, 3, 0.011)

### md:is(?Q1, md:native(`mul(decimal(98901, 5), decimal(98, 2))`, \[0.98901, 0.98\]))

- md:is(0.9692298, md:native(`mul(decimal(98901, 5), decimal(98, 2))`, \[0.98901, 0.98\]))

### md:eval(md:native(`mul(decimal(98901, 5), decimal(98, 2))`, \[0.98901, 0.98\]), ?W12)

- md:eval(md:native(`mul(decimal(98901, 5), decimal(98, 2))`, \[0.98901, 0.98\]), 0.9692298)

### md:all\_native(\[0.98901, 0.98\])

No.

### md:eval(`mul(decimal(98901, 5), decimal(98, 2))`, ?X12)

- md:eval(`mul(decimal(98901, 5), decimal(98, 2))`, 0.9692298)

### md:eval\_args(\[0.98901, 0.98\], ?Y12)

- md:eval\_args(\[0.98901, 0.98\], \[0.98901, 0.98\])

### md:apply(mul, \[0.98901, 0.98\], ?Z12)

- md:apply(mul, \[0.98901, 0.98\], 0.9692298)

### md:calculate(mul, \[0.98901, 0.98\], ?A13)

- md:calculate(mul, \[0.98901, 0.98\], 0.9692298)

### md:shortest(9692298, 7, ?B13)

- md:shortest(9692298, 7, 0.9692298)

### md:compare(gt, 0.9692298, 0.94)

Yes.

### md:order(0.9692298, 0.94, ?C13)

- md:order(0.9692298, 0.94, "\>")

### md:srl\_compare(9692298, 9400000, ?D13)

- md:srl\_compare(9692298, 9400000, "\>")

### md:compare(lt, 0.011, 0.03)

Yes.

### md:order(0.011, 0.03, ?E13)

- md:order(0.011, 0.03, "\<")

### md:srl\_compare(11, 30, ?F13)

- md:srl\_compare(11, 30, "\<")

### md:join(\[`all(['fly Gent Brugge', 'top up'])`, `one('buy permit')`\], ?B2)

- md:join(\[`all(['fly Gent Brugge', 'top up'])`, `one('buy permit')`\], \[fly Gent Brugge, top up, buy permit\])

### md:append(\[fly Gent Brugge, top up\], \[buy permit\], ?G13)

- md:append(\[fly Gent Brugge, top up\], \[buy permit\], \[fly Gent Brugge, top up, buy permit\])

### md:append(\[top up\], \[buy permit\], ?H13)

- md:append(\[top up\], \[buy permit\], \[top up, buy permit\])

### act(\[Oostende, low, none\], ?X, ?Y, ?Z, ?A1, ?B1, ?C1)

No answers.

### act(\[Brugge, mid, yes\], ?X, ?Y, ?Z, ?A1, ?B1, ?C1)

- act(\[Brugge, mid, yes\], \[Kortrijk, low, yes\], fly Brugge Kortrijk, 1600, 0.007, 0.985, 0.98)
- act(\[Brugge, mid, yes\], \[Brugge, full, yes\], top up, 400, 0.003, 0.999, 0.98)
- act(\[Brugge, mid, yes\], \[Oostende, low, yes\], public coastline, 1300, 0.006, 0.97, 0.96)

### md:number(1950)

Yes.

### md:is(?H1, md:native(`add(1950, 1600)`, \[1950, 1600\]))

- md:is(3550, md:native(`add(1950, 1600)`, \[1950, 1600\]))

### md:eval(md:native(`add(1950, 1600)`, \[1950, 1600\]), ?I13)

- md:eval(md:native(`add(1950, 1600)`, \[1950, 1600\]), 3550)

### md:all\_native(\[1950, 1600\])

Yes.

### md:number(0.008)

Yes.

### md:is(?J1, md:native(`add(decimal(8, 3), decimal(7, 3))`, \[0.008, 0.007\]))

- md:is(0.015, md:native(`add(decimal(8, 3), decimal(7, 3))`, \[0.008, 0.007\]))

### md:eval(md:native(`add(decimal(8, 3), decimal(7, 3))`, \[0.008, 0.007\]), ?J13)

- md:eval(md:native(`add(decimal(8, 3), decimal(7, 3))`, \[0.008, 0.007\]), 0.015)

### md:all\_native(\[0.008, 0.007\])

No.

### md:eval(`add(decimal(8, 3), decimal(7, 3))`, ?K13)

- md:eval(`add(decimal(8, 3), decimal(7, 3))`, 0.015)

### md:eval\_args(\[0.008, 0.007\], ?L13)

- md:eval\_args(\[0.008, 0.007\], \[0.008, 0.007\])

### md:apply(add, \[0.008, 0.007\], ?M13)

- md:apply(add, \[0.008, 0.007\], 0.015)

### md:calculate(add, \[0.008, 0.007\], ?N13)

- md:calculate(add, \[0.008, 0.007\], 0.015)

### md:is(?Q1, md:native(`mul(decimal(9702, 4), decimal(985, 3))`, \[0.9702, 0.985\]))

- md:is(0.955647, md:native(`mul(decimal(9702, 4), decimal(985, 3))`, \[0.9702, 0.985\]))

### md:eval(md:native(`mul(decimal(9702, 4), decimal(985, 3))`, \[0.9702, 0.985\]), ?O13)

- md:eval(md:native(`mul(decimal(9702, 4), decimal(985, 3))`, \[0.9702, 0.985\]), 0.955647)

### md:all\_native(\[0.9702, 0.985\])

No.

### md:eval(`mul(decimal(9702, 4), decimal(985, 3))`, ?P13)

- md:eval(`mul(decimal(9702, 4), decimal(985, 3))`, 0.955647)

### md:eval\_args(\[0.9702, 0.985\], ?Q13)

- md:eval\_args(\[0.9702, 0.985\], \[0.9702, 0.985\])

### md:apply(mul, \[0.9702, 0.985\], ?R13)

- md:apply(mul, \[0.9702, 0.985\], 0.955647)

### md:calculate(mul, \[0.9702, 0.985\], ?S13)

- md:calculate(mul, \[0.9702, 0.985\], 0.955647)

### md:shortest(9556470, 7, ?T13)

- md:shortest(9556470, 7, 0.955647)

### md:shortest(955647, 6, ?U13)

- md:shortest(955647, 6, 0.955647)

### md:compare(gt, 0.955647, 0.94)

Yes.

### md:order(0.955647, 0.94, ?V13)

- md:order(0.955647, 0.94, "\>")

### md:srl\_compare(955647, 940000, ?W13)

- md:srl\_compare(955647, 940000, "\>")

### md:join(\[`all(['fly Gent Brugge', 'buy permit'])`, `one('fly Brugge Kortrijk')`\], ?B2)

- md:join(\[`all(['fly Gent Brugge', 'buy permit'])`, `one('fly Brugge Kortrijk')`\], \[fly Gent Brugge, buy permit, fly Brugge Kortrijk\])

### md:list(\[fly Gent Brugge, buy permit\])

Yes.

### md:append(\[fly Gent Brugge, buy permit\], \[fly Brugge Kortrijk\], ?X13)

- md:append(\[fly Gent Brugge, buy permit\], \[fly Brugge Kortrijk\], \[fly Gent Brugge, buy permit, fly Brugge Kortrijk\])

### md:append(\[buy permit\], \[fly Brugge Kortrijk\], ?Y13)

- md:append(\[buy permit\], \[fly Brugge Kortrijk\], \[buy permit, fly Brugge Kortrijk\])

### md:is(?H1, md:native(`add(1950, 400)`, \[1950, 400\]))

- md:is(2350, md:native(`add(1950, 400)`, \[1950, 400\]))

### md:eval(md:native(`add(1950, 400)`, \[1950, 400\]), ?Z13)

- md:eval(md:native(`add(1950, 400)`, \[1950, 400\]), 2350)

### md:all\_native(\[1950, 400\])

Yes.

### md:is(?J1, md:native(`add(decimal(8, 3), decimal(3, 3))`, \[0.008, 0.003\]))

- md:is(0.011, md:native(`add(decimal(8, 3), decimal(3, 3))`, \[0.008, 0.003\]))

### md:eval(md:native(`add(decimal(8, 3), decimal(3, 3))`, \[0.008, 0.003\]), ?A14)

- md:eval(md:native(`add(decimal(8, 3), decimal(3, 3))`, \[0.008, 0.003\]), 0.011)

### md:all\_native(\[0.008, 0.003\])

No.

### md:eval(`add(decimal(8, 3), decimal(3, 3))`, ?B14)

- md:eval(`add(decimal(8, 3), decimal(3, 3))`, 0.011)

### md:eval\_args(\[0.008, 0.003\], ?C14)

- md:eval\_args(\[0.008, 0.003\], \[0.008, 0.003\])

### md:apply(add, \[0.008, 0.003\], ?D14)

- md:apply(add, \[0.008, 0.003\], 0.011)

### md:calculate(add, \[0.008, 0.003\], ?E14)

- md:calculate(add, \[0.008, 0.003\], 0.011)

### md:is(?Q1, md:native(`mul(decimal(9702, 4), decimal(999, 3))`, \[0.9702, 0.999\]))

- md:is(0.9692298, md:native(`mul(decimal(9702, 4), decimal(999, 3))`, \[0.9702, 0.999\]))

### md:eval(md:native(`mul(decimal(9702, 4), decimal(999, 3))`, \[0.9702, 0.999\]), ?F14)

- md:eval(md:native(`mul(decimal(9702, 4), decimal(999, 3))`, \[0.9702, 0.999\]), 0.9692298)

### md:all\_native(\[0.9702, 0.999\])

No.

### md:eval(`mul(decimal(9702, 4), decimal(999, 3))`, ?G14)

- md:eval(`mul(decimal(9702, 4), decimal(999, 3))`, 0.9692298)

### md:eval\_args(\[0.9702, 0.999\], ?H14)

- md:eval\_args(\[0.9702, 0.999\], \[0.9702, 0.999\])

### md:apply(mul, \[0.9702, 0.999\], ?I14)

- md:apply(mul, \[0.9702, 0.999\], 0.9692298)

### md:calculate(mul, \[0.9702, 0.999\], ?J14)

- md:calculate(mul, \[0.9702, 0.999\], 0.9692298)

### md:join(\[`all(['fly Gent Brugge', 'buy permit'])`, `one('top up')`\], ?B2)

- md:join(\[`all(['fly Gent Brugge', 'buy permit'])`, `one('top up')`\], \[fly Gent Brugge, buy permit, top up\])

### md:append(\[fly Gent Brugge, buy permit\], \[top up\], ?K14)

- md:append(\[fly Gent Brugge, buy permit\], \[top up\], \[fly Gent Brugge, buy permit, top up\])

### md:append(\[buy permit\], \[top up\], ?L14)

- md:append(\[buy permit\], \[top up\], \[buy permit, top up\])

### md:is(?H1, md:native(`add(1950, 1300)`, \[1950, 1300\]))

- md:is(3250, md:native(`add(1950, 1300)`, \[1950, 1300\]))

### md:eval(md:native(`add(1950, 1300)`, \[1950, 1300\]), ?M14)

- md:eval(md:native(`add(1950, 1300)`, \[1950, 1300\]), 3250)

### md:all\_native(\[1950, 1300\])

Yes.

### md:is(?J1, md:native(`add(decimal(8, 3), decimal(6, 3))`, \[0.008, 0.006\]))

- md:is(0.014, md:native(`add(decimal(8, 3), decimal(6, 3))`, \[0.008, 0.006\]))

### md:eval(md:native(`add(decimal(8, 3), decimal(6, 3))`, \[0.008, 0.006\]), ?N14)

- md:eval(md:native(`add(decimal(8, 3), decimal(6, 3))`, \[0.008, 0.006\]), 0.014)

### md:all\_native(\[0.008, 0.006\])

No.

### md:eval(`add(decimal(8, 3), decimal(6, 3))`, ?O14)

- md:eval(`add(decimal(8, 3), decimal(6, 3))`, 0.014)

### md:eval\_args(\[0.008, 0.006\], ?P14)

- md:eval\_args(\[0.008, 0.006\], \[0.008, 0.006\])

### md:apply(add, \[0.008, 0.006\], ?Q14)

- md:apply(add, \[0.008, 0.006\], 0.014)

### md:calculate(add, \[0.008, 0.006\], ?R14)

- md:calculate(add, \[0.008, 0.006\], 0.014)

### md:is(?Q1, md:native(`mul(decimal(9702, 4), decimal(97, 2))`, \[0.9702, 0.97\]))

- md:is(0.941094, md:native(`mul(decimal(9702, 4), decimal(97, 2))`, \[0.9702, 0.97\]))

### md:eval(md:native(`mul(decimal(9702, 4), decimal(97, 2))`, \[0.9702, 0.97\]), ?S14)

- md:eval(md:native(`mul(decimal(9702, 4), decimal(97, 2))`, \[0.9702, 0.97\]), 0.941094)

### md:all\_native(\[0.9702, 0.97\])

No.

### md:eval(`mul(decimal(9702, 4), decimal(97, 2))`, ?T14)

- md:eval(`mul(decimal(9702, 4), decimal(97, 2))`, 0.941094)

### md:eval\_args(\[0.9702, 0.97\], ?U14)

- md:eval\_args(\[0.9702, 0.97\], \[0.9702, 0.97\])

### md:apply(mul, \[0.9702, 0.97\], ?V14)

- md:apply(mul, \[0.9702, 0.97\], 0.941094)

### md:calculate(mul, \[0.9702, 0.97\], ?W14)

- md:calculate(mul, \[0.9702, 0.97\], 0.941094)

### md:shortest(941094, 6, ?X14)

- md:shortest(941094, 6, 0.941094)

### md:compare(gt, 0.941094, 0.94)

Yes.

### md:order(0.941094, 0.94, ?Y14)

- md:order(0.941094, 0.94, "\>")

### md:srl\_compare(941094, 940000, ?Z14)

- md:srl\_compare(941094, 940000, "\>")

### md:join(\[`all(['fly Gent Brugge', 'buy permit'])`, `one('public coastline')`\], ?B2)

- md:join(\[`all(['fly Gent Brugge', 'buy permit'])`, `one('public coastline')`\], \[fly Gent Brugge, buy permit, public coastline\])

### md:append(\[fly Gent Brugge, buy permit\], \[public coastline\], ?A15)

- md:append(\[fly Gent Brugge, buy permit\], \[public coastline\], \[fly Gent Brugge, buy permit, public coastline\])

### md:append(\[buy permit\], \[public coastline\], ?B15)

- md:append(\[buy permit\], \[public coastline\], \[buy permit, public coastline\])

### act(\[Oostende, mid, none\], ?X, ?Y, ?Z, ?A1, ?B1, ?C1)

No answers.

### act(\[Brugge, full, yes\], ?X, ?Y, ?Z, ?A1, ?B1, ?C1)

- act(\[Brugge, full, yes\], \[Oostende, mid, yes\], public coastline, 1200, 0.006, 0.975, 0.96)
- act(\[Brugge, full, yes\], \[Oostende, mid, yes\], cross corridor, 900, 0.004, 0.98, 1)

### md:number(2150)

Yes.

### md:is(?H1, md:native(`add(2150, 1200)`, \[2150, 1200\]))

- md:is(3350, md:native(`add(2150, 1200)`, \[2150, 1200\]))

### md:eval(md:native(`add(2150, 1200)`, \[2150, 1200\]), ?C15)

- md:eval(md:native(`add(2150, 1200)`, \[2150, 1200\]), 3350)

### md:all\_native(\[2150, 1200\])

Yes.

### md:number(0.014)

Yes.

### md:is(?J1, md:native(`add(decimal(14, 3), decimal(6, 3))`, \[0.014, 0.006\]))

- md:is(0.02, md:native(`add(decimal(14, 3), decimal(6, 3))`, \[0.014, 0.006\]))

### md:eval(md:native(`add(decimal(14, 3), decimal(6, 3))`, \[0.014, 0.006\]), ?D15)

- md:eval(md:native(`add(decimal(14, 3), decimal(6, 3))`, \[0.014, 0.006\]), 0.02)

### md:all\_native(\[0.014, 0.006\])

No.

### md:eval(`add(decimal(14, 3), decimal(6, 3))`, ?E15)

- md:eval(`add(decimal(14, 3), decimal(6, 3))`, 0.02)

### md:eval\_args(\[0.014, 0.006\], ?F15)

- md:eval\_args(\[0.014, 0.006\], \[0.014, 0.006\])

### md:apply(add, \[0.014, 0.006\], ?G15)

- md:apply(add, \[0.014, 0.006\], 0.02)

### md:calculate(add, \[0.014, 0.006\], ?H15)

- md:calculate(add, \[0.014, 0.006\], 0.02)

### md:shortest(20, 3, ?I15)

- md:shortest(20, 3, 0.02)

### md:shortest(2, 2, ?J15)

- md:shortest(2, 2, 0.02)

### md:number(0.97902)

Yes.

### md:is(?Q1, md:native(`mul(decimal(97902, 5), decimal(975, 3))`, \[0.97902, 0.975\]))

- md:is(0.9545445, md:native(`mul(decimal(97902, 5), decimal(975, 3))`, \[0.97902, 0.975\]))

### md:eval(md:native(`mul(decimal(97902, 5), decimal(975, 3))`, \[0.97902, 0.975\]), ?K15)

- md:eval(md:native(`mul(decimal(97902, 5), decimal(975, 3))`, \[0.97902, 0.975\]), 0.9545445)

### md:all\_native(\[0.97902, 0.975\])

No.

### md:eval(`mul(decimal(97902, 5), decimal(975, 3))`, ?L15)

- md:eval(`mul(decimal(97902, 5), decimal(975, 3))`, 0.9545445)

### md:eval\_args(\[0.97902, 0.975\], ?M15)

- md:eval\_args(\[0.97902, 0.975\], \[0.97902, 0.975\])

### md:apply(mul, \[0.97902, 0.975\], ?N15)

- md:apply(mul, \[0.97902, 0.975\], 0.9545445)

### md:calculate(mul, \[0.97902, 0.975\], ?O15)

- md:calculate(mul, \[0.97902, 0.975\], 0.9545445)

### md:shortest(95454450, 8, ?P15)

- md:shortest(95454450, 8, 0.9545445)

### md:shortest(9545445, 7, ?Q15)

- md:shortest(9545445, 7, 0.9545445)

### md:compare(gt, 0.9545445, 0.94)

Yes.

### md:order(0.9545445, 0.94, ?R15)

- md:order(0.9545445, 0.94, "\>")

### md:srl\_compare(9545445, 9400000, ?S15)

- md:srl\_compare(9545445, 9400000, "\>")

### md:compare(lt, 0.02, 0.03)

Yes.

### md:order(0.02, 0.03, ?T15)

- md:order(0.02, 0.03, "\<")

### md:srl\_compare(2, 3, ?U15)

- md:srl\_compare(2, 3, "\<")

### md:join(\[`all(['train Gent Brugge', 'buy permit'])`, `one('public coastline')`\], ?B2)

- md:join(\[`all(['train Gent Brugge', 'buy permit'])`, `one('public coastline')`\], \[train Gent Brugge, buy permit, public coastline\])

### md:list(\[train Gent Brugge, buy permit\])

Yes.

### md:append(\[train Gent Brugge, buy permit\], \[public coastline\], ?V15)

- md:append(\[train Gent Brugge, buy permit\], \[public coastline\], \[train Gent Brugge, buy permit, public coastline\])

### md:number(900)

Yes.

### md:is(?H1, md:native(`add(2150, 900)`, \[2150, 900\]))

- md:is(3050, md:native(`add(2150, 900)`, \[2150, 900\]))

### md:eval(md:native(`add(2150, 900)`, \[2150, 900\]), ?W15)

- md:eval(md:native(`add(2150, 900)`, \[2150, 900\]), 3050)

### md:all\_native(\[2150, 900\])

Yes.

### md:number(0.004)

Yes.

### md:is(?J1, md:native(`add(decimal(14, 3), decimal(4, 3))`, \[0.014, 0.004\]))

- md:is(0.018, md:native(`add(decimal(14, 3), decimal(4, 3))`, \[0.014, 0.004\]))

### md:eval(md:native(`add(decimal(14, 3), decimal(4, 3))`, \[0.014, 0.004\]), ?X15)

- md:eval(md:native(`add(decimal(14, 3), decimal(4, 3))`, \[0.014, 0.004\]), 0.018)

### md:all\_native(\[0.014, 0.004\])

No.

### md:eval(`add(decimal(14, 3), decimal(4, 3))`, ?Y15)

- md:eval(`add(decimal(14, 3), decimal(4, 3))`, 0.018)

### md:eval\_args(\[0.014, 0.004\], ?Z15)

- md:eval\_args(\[0.014, 0.004\], \[0.014, 0.004\])

### md:apply(add, \[0.014, 0.004\], ?A16)

- md:apply(add, \[0.014, 0.004\], 0.018)

### md:calculate(add, \[0.014, 0.004\], ?B16)

- md:calculate(add, \[0.014, 0.004\], 0.018)

### md:is(?Q1, md:native(`mul(decimal(97902, 5), decimal(98, 2))`, \[0.97902, 0.98\]))

- md:is(0.9594396, md:native(`mul(decimal(97902, 5), decimal(98, 2))`, \[0.97902, 0.98\]))

### md:eval(md:native(`mul(decimal(97902, 5), decimal(98, 2))`, \[0.97902, 0.98\]), ?C16)

- md:eval(md:native(`mul(decimal(97902, 5), decimal(98, 2))`, \[0.97902, 0.98\]), 0.9594396)

### md:all\_native(\[0.97902, 0.98\])

No.

### md:eval(`mul(decimal(97902, 5), decimal(98, 2))`, ?D16)

- md:eval(`mul(decimal(97902, 5), decimal(98, 2))`, 0.9594396)

### md:eval\_args(\[0.97902, 0.98\], ?E16)

- md:eval\_args(\[0.97902, 0.98\], \[0.97902, 0.98\])

### md:apply(mul, \[0.97902, 0.98\], ?F16)

- md:apply(mul, \[0.97902, 0.98\], 0.9594396)

### md:calculate(mul, \[0.97902, 0.98\], ?G16)

- md:calculate(mul, \[0.97902, 0.98\], 0.9594396)

### md:shortest(9594396, 7, ?H16)

- md:shortest(9594396, 7, 0.9594396)

### md:compare(gt, 0.9594396, 0.94)

Yes.

### md:order(0.9594396, 0.94, ?I16)

- md:order(0.9594396, 0.94, "\>")

### md:srl\_compare(9594396, 9400000, ?J16)

- md:srl\_compare(9594396, 9400000, "\>")

### md:join(\[`all(['train Gent Brugge', 'buy permit'])`, `one('cross corridor')`\], ?B2)

- md:join(\[`all(['train Gent Brugge', 'buy permit'])`, `one('cross corridor')`\], \[train Gent Brugge, buy permit, cross corridor\])

### md:join(\[`one('cross corridor')`\], ?K16)

- md:join(\[`one('cross corridor')`\], \[cross corridor\])

### md:append(\[train Gent Brugge, buy permit\], \[cross corridor\], ?L16)

- md:append(\[train Gent Brugge, buy permit\], \[cross corridor\], \[train Gent Brugge, buy permit, cross corridor\])

### md:append(\[buy permit\], \[cross corridor\], ?M16)

- md:append(\[buy permit\], \[cross corridor\], \[buy permit, cross corridor\])

### md:append("\[\]", \[cross corridor\], ?N16)

- md:append("\[\]", \[cross corridor\], \[cross corridor\])

### act(\[Brugge, low, none\], ?X, ?Y, ?Z, ?A1, ?B1, ?C1)

- act(\[Brugge, low, none\], \[Brugge, full, none\], quick charge, 600, 0.004, 0.999, 0.97)
- act(\[Brugge, low, none\], \[Brugge, low, yes\], buy permit, 450, 0.002, 0.98, 1)

### md:number(3200)

Yes.

### md:number(600)

Yes.

### md:is(?H1, md:native(`add(3200, 600)`, \[3200, 600\]))

- md:is(3800, md:native(`add(3200, 600)`, \[3200, 600\]))

### md:eval(md:native(`add(3200, 600)`, \[3200, 600\]), ?O16)

- md:eval(md:native(`add(3200, 600)`, \[3200, 600\]), 3800)

### md:all\_native(\[3200, 600\])

Yes.

### md:number(0.9801)

Yes.

### md:is(?Q1, md:native(`mul(decimal(9801, 4), decimal(999, 3))`, \[0.9801, 0.999\]))

- md:is(0.9791199, md:native(`mul(decimal(9801, 4), decimal(999, 3))`, \[0.9801, 0.999\]))

### md:eval(md:native(`mul(decimal(9801, 4), decimal(999, 3))`, \[0.9801, 0.999\]), ?P16)

- md:eval(md:native(`mul(decimal(9801, 4), decimal(999, 3))`, \[0.9801, 0.999\]), 0.9791199)

### md:all\_native(\[0.9801, 0.999\])

No.

### md:eval(`mul(decimal(9801, 4), decimal(999, 3))`, ?Q16)

- md:eval(`mul(decimal(9801, 4), decimal(999, 3))`, 0.9791199)

### md:eval\_args(\[0.9801, 0.999\], ?R16)

- md:eval\_args(\[0.9801, 0.999\], \[0.9801, 0.999\])

### md:apply(mul, \[0.9801, 0.999\], ?S16)

- md:apply(mul, \[0.9801, 0.999\], 0.9791199)

### md:calculate(mul, \[0.9801, 0.999\], ?T16)

- md:calculate(mul, \[0.9801, 0.999\], 0.9791199)

### md:shortest(9791199, 7, ?U16)

- md:shortest(9791199, 7, 0.9791199)

### md:compare(gt, 0.9791199, 0.94)

Yes.

### md:order(0.9791199, 0.94, ?V16)

- md:order(0.9791199, 0.94, "\>")

### md:srl\_compare(9791199, 9400000, ?W16)

- md:srl\_compare(9791199, 9400000, "\>")

### md:is(?W2, md:native(`mul(decimal(9801, 4), decimal(97, 2))`, \[0.9801, 0.97\]))

- md:is(0.950697, md:native(`mul(decimal(9801, 4), decimal(97, 2))`, \[0.9801, 0.97\]))

### md:eval(md:native(`mul(decimal(9801, 4), decimal(97, 2))`, \[0.9801, 0.97\]), ?X16)

- md:eval(md:native(`mul(decimal(9801, 4), decimal(97, 2))`, \[0.9801, 0.97\]), 0.950697)

### md:all\_native(\[0.9801, 0.97\])

No.

### md:eval(`mul(decimal(9801, 4), decimal(97, 2))`, ?Y16)

- md:eval(`mul(decimal(9801, 4), decimal(97, 2))`, 0.950697)

### md:eval\_args(\[0.9801, 0.97\], ?Z16)

- md:eval\_args(\[0.9801, 0.97\], \[0.9801, 0.97\])

### md:apply(mul, \[0.9801, 0.97\], ?A17)

- md:apply(mul, \[0.9801, 0.97\], 0.950697)

### md:calculate(mul, \[0.9801, 0.97\], ?B17)

- md:calculate(mul, \[0.9801, 0.97\], 0.950697)

### md:shortest(950697, 6, ?C17)

- md:shortest(950697, 6, 0.950697)

### md:join(\[`all(['fly Gent Kortrijk', 'fly Kortrijk Brugge'])`, `one('quick charge')`\], ?B2)

- md:join(\[`all(['fly Gent Kortrijk', 'fly Kortrijk Brugge'])`, `one('quick charge')`\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge\])

### md:list(\[fly Gent Kortrijk, fly Kortrijk Brugge\])

Yes.

### md:join(\[`one('quick charge')`\], ?D17)

- md:join(\[`one('quick charge')`\], \[quick charge\])

### md:append(\[fly Gent Kortrijk, fly Kortrijk Brugge\], \[quick charge\], ?E17)

- md:append(\[fly Gent Kortrijk, fly Kortrijk Brugge\], \[quick charge\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge\])

### md:append(\[fly Kortrijk Brugge\], \[quick charge\], ?F17)

- md:append(\[fly Kortrijk Brugge\], \[quick charge\], \[fly Kortrijk Brugge, quick charge\])

### md:append("\[\]", \[quick charge\], ?G17)

- md:append("\[\]", \[quick charge\], \[quick charge\])

### md:is(?H1, md:native(`add(3200, 450)`, \[3200, 450\]))

- md:is(3650, md:native(`add(3200, 450)`, \[3200, 450\]))

### md:eval(md:native(`add(3200, 450)`, \[3200, 450\]), ?H17)

- md:eval(md:native(`add(3200, 450)`, \[3200, 450\]), 3650)

### md:all\_native(\[3200, 450\])

Yes.

### md:is(?J1, md:native(`add(decimal(14, 3), decimal(2, 3))`, \[0.014, 0.002\]))

- md:is(0.016, md:native(`add(decimal(14, 3), decimal(2, 3))`, \[0.014, 0.002\]))

### md:eval(md:native(`add(decimal(14, 3), decimal(2, 3))`, \[0.014, 0.002\]), ?I17)

- md:eval(md:native(`add(decimal(14, 3), decimal(2, 3))`, \[0.014, 0.002\]), 0.016)

### md:all\_native(\[0.014, 0.002\])

No.

### md:eval(`add(decimal(14, 3), decimal(2, 3))`, ?J17)

- md:eval(`add(decimal(14, 3), decimal(2, 3))`, 0.016)

### md:eval\_args(\[0.014, 0.002\], ?K17)

- md:eval\_args(\[0.014, 0.002\], \[0.014, 0.002\])

### md:apply(add, \[0.014, 0.002\], ?L17)

- md:apply(add, \[0.014, 0.002\], 0.016)

### md:calculate(add, \[0.014, 0.002\], ?M17)

- md:calculate(add, \[0.014, 0.002\], 0.016)

### md:shortest(16, 3, ?N17)

- md:shortest(16, 3, 0.016)

### md:is(?Q1, md:native(`mul(decimal(9801, 4), decimal(98, 2))`, \[0.9801, 0.98\]))

- md:is(0.960498, md:native(`mul(decimal(9801, 4), decimal(98, 2))`, \[0.9801, 0.98\]))

### md:eval(md:native(`mul(decimal(9801, 4), decimal(98, 2))`, \[0.9801, 0.98\]), ?O17)

- md:eval(md:native(`mul(decimal(9801, 4), decimal(98, 2))`, \[0.9801, 0.98\]), 0.960498)

### md:all\_native(\[0.9801, 0.98\])

No.

### md:eval(`mul(decimal(9801, 4), decimal(98, 2))`, ?P17)

- md:eval(`mul(decimal(9801, 4), decimal(98, 2))`, 0.960498)

### md:eval\_args(\[0.9801, 0.98\], ?Q17)

- md:eval\_args(\[0.9801, 0.98\], \[0.9801, 0.98\])

### md:apply(mul, \[0.9801, 0.98\], ?R17)

- md:apply(mul, \[0.9801, 0.98\], 0.960498)

### md:calculate(mul, \[0.9801, 0.98\], ?S17)

- md:calculate(mul, \[0.9801, 0.98\], 0.960498)

### md:shortest(960498, 6, ?T17)

- md:shortest(960498, 6, 0.960498)

### md:compare(gt, 0.960498, 0.94)

Yes.

### md:order(0.960498, 0.94, ?U17)

- md:order(0.960498, 0.94, "\>")

### md:srl\_compare(960498, 940000, ?V17)

- md:srl\_compare(960498, 940000, "\>")

### md:compare(lt, 0.016, 0.03)

Yes.

### md:order(0.016, 0.03, ?W17)

- md:order(0.016, 0.03, "\<")

### md:srl\_compare(16, 30, ?X17)

- md:srl\_compare(16, 30, "\<")

### md:is(?W2, md:native(`mul(decimal(9801, 4), 1)`, \[0.9801, 1\]))

- md:is(0.9801, md:native(`mul(decimal(9801, 4), 1)`, \[0.9801, 1\]))

### md:eval(md:native(`mul(decimal(9801, 4), 1)`, \[0.9801, 1\]), ?Y17)

- md:eval(md:native(`mul(decimal(9801, 4), 1)`, \[0.9801, 1\]), 0.9801)

### md:all\_native(\[0.9801, 1\])

No.

### md:eval(`mul(decimal(9801, 4), 1)`, ?Z17)

- md:eval(`mul(decimal(9801, 4), 1)`, 0.9801)

### md:eval\_args(\[0.9801, 1\], ?A18)

- md:eval\_args(\[0.9801, 1\], \[0.9801, 1\])

### md:apply(mul, \[0.9801, 1\], ?B18)

- md:apply(mul, \[0.9801, 1\], 0.9801)

### md:calculate(mul, \[0.9801, 1\], ?C18)

- md:calculate(mul, \[0.9801, 1\], 0.9801)

### md:join(\[`all(['fly Gent Kortrijk', 'fly Kortrijk Brugge'])`, `one('buy permit')`\], ?B2)

- md:join(\[`all(['fly Gent Kortrijk', 'fly Kortrijk Brugge'])`, `one('buy permit')`\], \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit\])

### md:append(\[fly Gent Kortrijk, fly Kortrijk Brugge\], \[buy permit\], ?D18)

- md:append(\[fly Gent Kortrijk, fly Kortrijk Brugge\], \[buy permit\], \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit\])

### md:append(\[fly Kortrijk Brugge\], \[buy permit\], ?E18)

- md:append(\[fly Kortrijk Brugge\], \[buy permit\], \[fly Kortrijk Brugge, buy permit\])

### act(\[Kortrijk, full, none\], ?X, ?Y, ?Z, ?A1, ?B1, ?C1)

- act(\[Kortrijk, full, none\], \[Kortrijk, full, yes\], get zone permit, 300, 0.001, 0.999, 1)

### md:number(2100)

Yes.

### md:is(?H1, md:native(`add(2100, 300)`, \[2100, 300\]))

- md:is(2400, md:native(`add(2100, 300)`, \[2100, 300\]))

### md:eval(md:native(`add(2100, 300)`, \[2100, 300\]), ?F18)

- md:eval(md:native(`add(2100, 300)`, \[2100, 300\]), 2400)

### md:all\_native(\[2100, 300\])

Yes.

### md:number(0.01)

Yes.

### md:is(?J1, md:native(`add(decimal(1, 2), decimal(1, 3))`, \[0.01, 0.001\]))

- md:is(0.011, md:native(`add(decimal(1, 2), decimal(1, 3))`, \[0.01, 0.001\]))

### md:eval(md:native(`add(decimal(1, 2), decimal(1, 3))`, \[0.01, 0.001\]), ?G18)

- md:eval(md:native(`add(decimal(1, 2), decimal(1, 3))`, \[0.01, 0.001\]), 0.011)

### md:all\_native(\[0.01, 0.001\])

No.

### md:eval(`add(decimal(1, 2), decimal(1, 3))`, ?H18)

- md:eval(`add(decimal(1, 2), decimal(1, 3))`, 0.011)

### md:eval\_args(\[0.01, 0.001\], ?I18)

- md:eval\_args(\[0.01, 0.001\], \[0.01, 0.001\])

### md:apply(add, \[0.01, 0.001\], ?J18)

- md:apply(add, \[0.01, 0.001\], 0.011)

### md:calculate(add, \[0.01, 0.001\], ?K18)

- md:calculate(add, \[0.01, 0.001\], 0.011)

### md:is(?Q1, md:native(`mul(decimal(98901, 5), decimal(999, 3))`, \[0.98901, 0.999\]))

- md:is(0.98802099, md:native(`mul(decimal(98901, 5), decimal(999, 3))`, \[0.98901, 0.999\]))

### md:eval(md:native(`mul(decimal(98901, 5), decimal(999, 3))`, \[0.98901, 0.999\]), ?L18)

- md:eval(md:native(`mul(decimal(98901, 5), decimal(999, 3))`, \[0.98901, 0.999\]), 0.98802099)

### md:all\_native(\[0.98901, 0.999\])

No.

### md:eval(`mul(decimal(98901, 5), decimal(999, 3))`, ?M18)

- md:eval(`mul(decimal(98901, 5), decimal(999, 3))`, 0.98802099)

### md:eval\_args(\[0.98901, 0.999\], ?N18)

- md:eval\_args(\[0.98901, 0.999\], \[0.98901, 0.999\])

### md:apply(mul, \[0.98901, 0.999\], ?O18)

- md:apply(mul, \[0.98901, 0.999\], 0.98802099)

### md:calculate(mul, \[0.98901, 0.999\], ?P18)

- md:calculate(mul, \[0.98901, 0.999\], 0.98802099)

### md:shortest(98802099, 8, ?Q18)

- md:shortest(98802099, 8, 0.98802099)

### md:compare(gt, 0.98802099, 0.94)

Yes.

### md:order(0.98802099, 0.94, ?R18)

- md:order(0.98802099, 0.94, "\>")

### md:srl\_compare(98802099, 94000000, ?S18)

- md:srl\_compare(98802099, 94000000, "\>")

### md:number(0.9405)

Yes.

### md:is(?W2, md:native(`mul(decimal(9405, 4), 1)`, \[0.9405, 1\]))

- md:is(0.9405, md:native(`mul(decimal(9405, 4), 1)`, \[0.9405, 1\]))

### md:eval(md:native(`mul(decimal(9405, 4), 1)`, \[0.9405, 1\]), ?T18)

- md:eval(md:native(`mul(decimal(9405, 4), 1)`, \[0.9405, 1\]), 0.9405)

### md:all\_native(\[0.9405, 1\])

No.

### md:eval(`mul(decimal(9405, 4), 1)`, ?U18)

- md:eval(`mul(decimal(9405, 4), 1)`, 0.9405)

### md:eval\_args(\[0.9405, 1\], ?V18)

- md:eval\_args(\[0.9405, 1\], \[0.9405, 1\])

### md:apply(mul, \[0.9405, 1\], ?W18)

- md:apply(mul, \[0.9405, 1\], 0.9405)

### md:calculate(mul, \[0.9405, 1\], ?X18)

- md:calculate(mul, \[0.9405, 1\], 0.9405)

### md:join(\[`all(['fly Gent Kortrijk', 'emergency charge'])`, `one('get zone permit')`\], ?B2)

- md:join(\[`all(['fly Gent Kortrijk', 'emergency charge'])`, `one('get zone permit')`\], \[fly Gent Kortrijk, emergency charge, get zone permit\])

### md:list(\[fly Gent Kortrijk, emergency charge\])

Yes.

### md:append(\[fly Gent Kortrijk, emergency charge\], \[get zone permit\], ?Y18)

- md:append(\[fly Gent Kortrijk, emergency charge\], \[get zone permit\], \[fly Gent Kortrijk, emergency charge, get zone permit\])

### md:append(\[emergency charge\], \[get zone permit\], ?Z18)

- md:append(\[emergency charge\], \[get zone permit\], \[emergency charge, get zone permit\])

### act(\[Kortrijk, mid, yes\], ?X, ?Y, ?Z, ?A1, ?B1, ?C1)

- act(\[Kortrijk, mid, yes\], \[Brugge, low, yes\], fly Kortrijk Brugge, 1600, 0.007, 0.99, 0.99)
- act(\[Kortrijk, mid, yes\], \[Kortrijk, full, yes\], emergency charge, 500, 0.003, 0.999, 0.95)

### md:is(?H1, md:native(`add(1900, 1600)`, \[1900, 1600\]))

- md:is(3500, md:native(`add(1900, 1600)`, \[1900, 1600\]))

### md:eval(md:native(`add(1900, 1600)`, \[1900, 1600\]), ?A19)

- md:eval(md:native(`add(1900, 1600)`, \[1900, 1600\]), 3500)

### md:all\_native(\[1900, 1600\])

Yes.

### md:is(?Q1, md:native(`mul(decimal(98901, 5), decimal(99, 2))`, \[0.98901, 0.99\]))

- md:is(0.9791199, md:native(`mul(decimal(98901, 5), decimal(99, 2))`, \[0.98901, 0.99\]))

### md:eval(md:native(`mul(decimal(98901, 5), decimal(99, 2))`, \[0.98901, 0.99\]), ?B19)

- md:eval(md:native(`mul(decimal(98901, 5), decimal(99, 2))`, \[0.98901, 0.99\]), 0.9791199)

### md:all\_native(\[0.98901, 0.99\])

No.

### md:eval(`mul(decimal(98901, 5), decimal(99, 2))`, ?C19)

- md:eval(`mul(decimal(98901, 5), decimal(99, 2))`, 0.9791199)

### md:eval\_args(\[0.98901, 0.99\], ?D19)

- md:eval\_args(\[0.98901, 0.99\], \[0.98901, 0.99\])

### md:apply(mul, \[0.98901, 0.99\], ?E19)

- md:apply(mul, \[0.98901, 0.99\], 0.9791199)

### md:calculate(mul, \[0.98901, 0.99\], ?F19)

- md:calculate(mul, \[0.98901, 0.99\], 0.9791199)

### md:join(\[`all(['fly Gent Kortrijk', 'get zone permit'])`, `one('fly Kortrijk Brugge')`\], ?B2)

- md:join(\[`all(['fly Gent Kortrijk', 'get zone permit'])`, `one('fly Kortrijk Brugge')`\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge\])

### md:list(\[fly Gent Kortrijk, get zone permit\])

Yes.

### md:append(\[fly Gent Kortrijk, get zone permit\], \[fly Kortrijk Brugge\], ?G19)

- md:append(\[fly Gent Kortrijk, get zone permit\], \[fly Kortrijk Brugge\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge\])

### md:append(\[get zone permit\], \[fly Kortrijk Brugge\], ?H19)

- md:append(\[get zone permit\], \[fly Kortrijk Brugge\], \[get zone permit, fly Kortrijk Brugge\])

### md:is(?H1, md:native(`add(1900, 500)`, \[1900, 500\]))

- md:is(2400, md:native(`add(1900, 500)`, \[1900, 500\]))

### md:eval(md:native(`add(1900, 500)`, \[1900, 500\]), ?I19)

- md:eval(md:native(`add(1900, 500)`, \[1900, 500\]), 2400)

### md:all\_native(\[1900, 500\])

Yes.

### md:join(\[`all(['fly Gent Kortrijk', 'get zone permit'])`, `one('emergency charge')`\], ?B2)

- md:join(\[`all(['fly Gent Kortrijk', 'get zone permit'])`, `one('emergency charge')`\], \[fly Gent Kortrijk, get zone permit, emergency charge\])

### md:append(\[fly Gent Kortrijk, get zone permit\], \[emergency charge\], ?J19)

- md:append(\[fly Gent Kortrijk, get zone permit\], \[emergency charge\], \[fly Gent Kortrijk, get zone permit, emergency charge\])

### md:append(\[get zone permit\], \[emergency charge\], ?K19)

- md:append(\[get zone permit\], \[emergency charge\], \[get zone permit, emergency charge\])

### act(\[Kortrijk, low, yes\], ?X, ?Y, ?Z, ?A1, ?B1, ?C1)

No answers.

### md:number(3)

Yes.

### md:is(?D1, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?L19)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### md:compare(le, 4, 7)

Yes.

### md:order(4, 7, ?M19)

- md:order(4, 7, "\<")

### md:srl\_compare(4, 7, ?N19)

- md:srl\_compare(4, 7, "\<")

### md:number(2350)

Yes.

### md:is(?H1, md:native(`add(2350, 1200)`, \[2350, 1200\]))

- md:is(3550, md:native(`add(2350, 1200)`, \[2350, 1200\]))

### md:eval(md:native(`add(2350, 1200)`, \[2350, 1200\]), ?O19)

- md:eval(md:native(`add(2350, 1200)`, \[2350, 1200\]), 3550)

### md:all\_native(\[2350, 1200\])

Yes.

### md:number(0.011)

Yes.

### md:is(?J1, md:native(`add(decimal(11, 3), decimal(6, 3))`, \[0.011, 0.006\]))

- md:is(0.017, md:native(`add(decimal(11, 3), decimal(6, 3))`, \[0.011, 0.006\]))

### md:eval(md:native(`add(decimal(11, 3), decimal(6, 3))`, \[0.011, 0.006\]), ?P19)

- md:eval(md:native(`add(decimal(11, 3), decimal(6, 3))`, \[0.011, 0.006\]), 0.017)

### md:all\_native(\[0.011, 0.006\])

No.

### md:eval(`add(decimal(11, 3), decimal(6, 3))`, ?Q19)

- md:eval(`add(decimal(11, 3), decimal(6, 3))`, 0.017)

### md:eval\_args(\[0.011, 0.006\], ?R19)

- md:eval\_args(\[0.011, 0.006\], \[0.011, 0.006\])

### md:apply(add, \[0.011, 0.006\], ?S19)

- md:apply(add, \[0.011, 0.006\], 0.017)

### md:calculate(add, \[0.011, 0.006\], ?T19)

- md:calculate(add, \[0.011, 0.006\], 0.017)

### md:shortest(17, 3, ?U19)

- md:shortest(17, 3, 0.017)

### md:number(0.9692298)

Yes.

### md:is(?Q1, md:native(`mul(decimal(9692298, 7), decimal(975, 3))`, \[0.9692298, 0.975\]))

- md:is(0.944999055, md:native(`mul(decimal(9692298, 7), decimal(975, 3))`, \[0.9692298, 0.975\]))

### md:eval(md:native(`mul(decimal(9692298, 7), decimal(975, 3))`, \[0.9692298, 0.975\]), ?V19)

- md:eval(md:native(`mul(decimal(9692298, 7), decimal(975, 3))`, \[0.9692298, 0.975\]), 0.944999055)

### md:all\_native(\[0.9692298, 0.975\])

No.

### md:eval(`mul(decimal(9692298, 7), decimal(975, 3))`, ?W19)

- md:eval(`mul(decimal(9692298, 7), decimal(975, 3))`, 0.944999055)

### md:eval\_args(\[0.9692298, 0.975\], ?X19)

- md:eval\_args(\[0.9692298, 0.975\], \[0.9692298, 0.975\])

### md:apply(mul, \[0.9692298, 0.975\], ?Y19)

- md:apply(mul, \[0.9692298, 0.975\], 0.944999055)

### md:calculate(mul, \[0.9692298, 0.975\], ?Z19)

- md:calculate(mul, \[0.9692298, 0.975\], 0.944999055)

### md:shortest(9449990550, 10, ?A20)

- md:shortest(9449990550, 10, 0.944999055)

### md:shortest(944999055, 9, ?B20)

- md:shortest(944999055, 9, 0.944999055)

### md:compare(gt, 0.944999055, 0.94)

Yes.

### md:order(0.944999055, 0.94, ?C20)

- md:order(0.944999055, 0.94, "\>")

### md:srl\_compare(944999055, 940000000, ?D20)

- md:srl\_compare(944999055, 940000000, "\>")

### md:compare(lt, 0.017, 0.03)

Yes.

### md:order(0.017, 0.03, ?E20)

- md:order(0.017, 0.03, "\<")

### md:srl\_compare(17, 30, ?F20)

- md:srl\_compare(17, 30, "\<")

### md:join(\[`all(['fly Gent Brugge', 'top up', 'buy permit'])`, `one('public coastline')`\], ?B2)

- md:join(\[`all(['fly Gent Brugge', 'top up', 'buy permit'])`, `one('public coastline')`\], \[fly Gent Brugge, top up, buy permit, public coastline\])

### md:list(\[fly Gent Brugge, top up, buy permit\])

Yes.

### md:append(\[fly Gent Brugge, top up, buy permit\], \[public coastline\], ?G20)

- md:append(\[fly Gent Brugge, top up, buy permit\], \[public coastline\], \[fly Gent Brugge, top up, buy permit, public coastline\])

### md:append(\[top up, buy permit\], \[public coastline\], ?H20)

- md:append(\[top up, buy permit\], \[public coastline\], \[top up, buy permit, public coastline\])

### md:is(?H1, md:native(`add(2350, 900)`, \[2350, 900\]))

- md:is(3250, md:native(`add(2350, 900)`, \[2350, 900\]))

### md:eval(md:native(`add(2350, 900)`, \[2350, 900\]), ?I20)

- md:eval(md:native(`add(2350, 900)`, \[2350, 900\]), 3250)

### md:all\_native(\[2350, 900\])

Yes.

### md:is(?J1, md:native(`add(decimal(11, 3), decimal(4, 3))`, \[0.011, 0.004\]))

- md:is(0.015, md:native(`add(decimal(11, 3), decimal(4, 3))`, \[0.011, 0.004\]))

### md:eval(md:native(`add(decimal(11, 3), decimal(4, 3))`, \[0.011, 0.004\]), ?J20)

- md:eval(md:native(`add(decimal(11, 3), decimal(4, 3))`, \[0.011, 0.004\]), 0.015)

### md:all\_native(\[0.011, 0.004\])

No.

### md:eval(`add(decimal(11, 3), decimal(4, 3))`, ?K20)

- md:eval(`add(decimal(11, 3), decimal(4, 3))`, 0.015)

### md:eval\_args(\[0.011, 0.004\], ?L20)

- md:eval\_args(\[0.011, 0.004\], \[0.011, 0.004\])

### md:apply(add, \[0.011, 0.004\], ?M20)

- md:apply(add, \[0.011, 0.004\], 0.015)

### md:calculate(add, \[0.011, 0.004\], ?N20)

- md:calculate(add, \[0.011, 0.004\], 0.015)

### md:is(?Q1, md:native(`mul(decimal(9692298, 7), decimal(98, 2))`, \[0.9692298, 0.98\]))

- md:is(0.949845204, md:native(`mul(decimal(9692298, 7), decimal(98, 2))`, \[0.9692298, 0.98\]))

### md:eval(md:native(`mul(decimal(9692298, 7), decimal(98, 2))`, \[0.9692298, 0.98\]), ?O20)

- md:eval(md:native(`mul(decimal(9692298, 7), decimal(98, 2))`, \[0.9692298, 0.98\]), 0.949845204)

### md:all\_native(\[0.9692298, 0.98\])

No.

### md:eval(`mul(decimal(9692298, 7), decimal(98, 2))`, ?P20)

- md:eval(`mul(decimal(9692298, 7), decimal(98, 2))`, 0.949845204)

### md:eval\_args(\[0.9692298, 0.98\], ?Q20)

- md:eval\_args(\[0.9692298, 0.98\], \[0.9692298, 0.98\])

### md:apply(mul, \[0.9692298, 0.98\], ?R20)

- md:apply(mul, \[0.9692298, 0.98\], 0.949845204)

### md:calculate(mul, \[0.9692298, 0.98\], ?S20)

- md:calculate(mul, \[0.9692298, 0.98\], 0.949845204)

### md:shortest(949845204, 9, ?T20)

- md:shortest(949845204, 9, 0.949845204)

### md:compare(gt, 0.949845204, 0.94)

Yes.

### md:order(0.949845204, 0.94, ?U20)

- md:order(0.949845204, 0.94, "\>")

### md:srl\_compare(949845204, 940000000, ?V20)

- md:srl\_compare(949845204, 940000000, "\>")

### md:join(\[`all(['fly Gent Brugge', 'top up', 'buy permit'])`, `one('cross corridor')`\], ?B2)

- md:join(\[`all(['fly Gent Brugge', 'top up', 'buy permit'])`, `one('cross corridor')`\], \[fly Gent Brugge, top up, buy permit, cross corridor\])

### md:append(\[fly Gent Brugge, top up, buy permit\], \[cross corridor\], ?W20)

- md:append(\[fly Gent Brugge, top up, buy permit\], \[cross corridor\], \[fly Gent Brugge, top up, buy permit, cross corridor\])

### md:append(\[top up, buy permit\], \[cross corridor\], ?X20)

- md:append(\[top up, buy permit\], \[cross corridor\], \[top up, buy permit, cross corridor\])

### md:join(\[`all(['fly Gent Brugge', 'buy permit', 'top up'])`, `one('public coastline')`\], ?B2)

- md:join(\[`all(['fly Gent Brugge', 'buy permit', 'top up'])`, `one('public coastline')`\], \[fly Gent Brugge, buy permit, top up, public coastline\])

### md:list(\[fly Gent Brugge, buy permit, top up\])

Yes.

### md:append(\[fly Gent Brugge, buy permit, top up\], \[public coastline\], ?Y20)

- md:append(\[fly Gent Brugge, buy permit, top up\], \[public coastline\], \[fly Gent Brugge, buy permit, top up, public coastline\])

### md:append(\[buy permit, top up\], \[public coastline\], ?Z20)

- md:append(\[buy permit, top up\], \[public coastline\], \[buy permit, top up, public coastline\])

### md:join(\[`all(['fly Gent Brugge', 'buy permit', 'top up'])`, `one('cross corridor')`\], ?B2)

- md:join(\[`all(['fly Gent Brugge', 'buy permit', 'top up'])`, `one('cross corridor')`\], \[fly Gent Brugge, buy permit, top up, cross corridor\])

### md:append(\[fly Gent Brugge, buy permit, top up\], \[cross corridor\], ?A21)

- md:append(\[fly Gent Brugge, buy permit, top up\], \[cross corridor\], \[fly Gent Brugge, buy permit, top up, cross corridor\])

### md:append(\[buy permit, top up\], \[cross corridor\], ?B21)

- md:append(\[buy permit, top up\], \[cross corridor\], \[buy permit, top up, cross corridor\])

### md:append(\[top up\], \[cross corridor\], ?C21)

- md:append(\[top up\], \[cross corridor\], \[top up, cross corridor\])

### act(\[Oostende, low, yes\], ?X, ?Y, ?Z, ?A1, ?B1, ?C1)

No answers.

### act(\[Oostende, mid, yes\], ?X, ?Y, ?Z, ?A1, ?B1, ?C1)

No answers.

### md:number(3800)

Yes.

### md:is(?H1, md:native(`add(3800, 1200)`, \[3800, 1200\]))

- md:is(5000, md:native(`add(3800, 1200)`, \[3800, 1200\]))

### md:eval(md:native(`add(3800, 1200)`, \[3800, 1200\]), ?D21)

- md:eval(md:native(`add(3800, 1200)`, \[3800, 1200\]), 5000)

### md:all\_native(\[3800, 1200\])

Yes.

### md:number(0.018)

Yes.

### md:is(?J1, md:native(`add(decimal(18, 3), decimal(6, 3))`, \[0.018, 0.006\]))

- md:is(0.024, md:native(`add(decimal(18, 3), decimal(6, 3))`, \[0.018, 0.006\]))

### md:eval(md:native(`add(decimal(18, 3), decimal(6, 3))`, \[0.018, 0.006\]), ?E21)

- md:eval(md:native(`add(decimal(18, 3), decimal(6, 3))`, \[0.018, 0.006\]), 0.024)

### md:all\_native(\[0.018, 0.006\])

No.

### md:eval(`add(decimal(18, 3), decimal(6, 3))`, ?F21)

- md:eval(`add(decimal(18, 3), decimal(6, 3))`, 0.024)

### md:eval\_args(\[0.018, 0.006\], ?G21)

- md:eval\_args(\[0.018, 0.006\], \[0.018, 0.006\])

### md:apply(add, \[0.018, 0.006\], ?H21)

- md:apply(add, \[0.018, 0.006\], 0.024)

### md:calculate(add, \[0.018, 0.006\], ?I21)

- md:calculate(add, \[0.018, 0.006\], 0.024)

### md:shortest(24, 3, ?J21)

- md:shortest(24, 3, 0.024)

### md:number(0.9791199)

Yes.

### md:is(?Q1, md:native(`mul(decimal(9791199, 7), decimal(975, 3))`, \[0.9791199, 0.975\]))

- md:is(0.9546419025, md:native(`mul(decimal(9791199, 7), decimal(975, 3))`, \[0.9791199, 0.975\]))

### md:eval(md:native(`mul(decimal(9791199, 7), decimal(975, 3))`, \[0.9791199, 0.975\]), ?K21)

- md:eval(md:native(`mul(decimal(9791199, 7), decimal(975, 3))`, \[0.9791199, 0.975\]), 0.9546419025)

### md:all\_native(\[0.9791199, 0.975\])

No.

### md:eval(`mul(decimal(9791199, 7), decimal(975, 3))`, ?L21)

- md:eval(`mul(decimal(9791199, 7), decimal(975, 3))`, 0.9546419025)

### md:eval\_args(\[0.9791199, 0.975\], ?M21)

- md:eval\_args(\[0.9791199, 0.975\], \[0.9791199, 0.975\])

### md:apply(mul, \[0.9791199, 0.975\], ?N21)

- md:apply(mul, \[0.9791199, 0.975\], 0.9546419025)

### md:calculate(mul, \[0.9791199, 0.975\], ?O21)

- md:calculate(mul, \[0.9791199, 0.975\], 0.9546419025)

### md:shortest(9546419025, 10, ?P21)

- md:shortest(9546419025, 10, 0.9546419025)

### md:compare(gt, 0.9546419025, 0.94)

Yes.

### md:order(0.9546419025, 0.94, ?Q21)

- md:order(0.9546419025, 0.94, "\>")

### md:srl\_compare(9546419025, 9400000000, ?R21)

- md:srl\_compare(9546419025, 9400000000, "\>")

### md:compare(lt, 0.024, 0.03)

Yes.

### md:order(0.024, 0.03, ?S21)

- md:order(0.024, 0.03, "\<")

### md:srl\_compare(24, 30, ?T21)

- md:srl\_compare(24, 30, "\<")

### md:number(0.950697)

Yes.

### md:is(?W2, md:native(`mul(decimal(950697, 6), decimal(96, 2))`, \[0.950697, 0.96\]))

- md:is(0.91266912, md:native(`mul(decimal(950697, 6), decimal(96, 2))`, \[0.950697, 0.96\]))

### md:eval(md:native(`mul(decimal(950697, 6), decimal(96, 2))`, \[0.950697, 0.96\]), ?U21)

- md:eval(md:native(`mul(decimal(950697, 6), decimal(96, 2))`, \[0.950697, 0.96\]), 0.91266912)

### md:all\_native(\[0.950697, 0.96\])

No.

### md:eval(`mul(decimal(950697, 6), decimal(96, 2))`, ?V21)

- md:eval(`mul(decimal(950697, 6), decimal(96, 2))`, 0.91266912)

### md:eval\_args(\[0.950697, 0.96\], ?W21)

- md:eval\_args(\[0.950697, 0.96\], \[0.950697, 0.96\])

### md:apply(mul, \[0.950697, 0.96\], ?X21)

- md:apply(mul, \[0.950697, 0.96\], 0.91266912)

### md:calculate(mul, \[0.950697, 0.96\], ?Y21)

- md:calculate(mul, \[0.950697, 0.96\], 0.91266912)

### md:shortest(91266912, 8, ?Z21)

- md:shortest(91266912, 8, 0.91266912)

### md:join(\[`all(['fly Gent Kortrijk', 'fly Kortrijk Brugge', 'quick charge'])`, `one('public coastline')`\], ?B2)

- md:join(\[`all(['fly Gent Kortrijk', 'fly Kortrijk Brugge', 'quick charge'])`, `one('public coastline')`\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\])

### md:list(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge\])

Yes.

### md:append(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge\], \[public coastline\], ?A22)

- md:append(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge\], \[public coastline\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\])

### md:append(\[fly Kortrijk Brugge, quick charge\], \[public coastline\], ?B22)

- md:append(\[fly Kortrijk Brugge, quick charge\], \[public coastline\], \[fly Kortrijk Brugge, quick charge, public coastline\])

### md:append(\[quick charge\], \[public coastline\], ?C22)

- md:append(\[quick charge\], \[public coastline\], \[quick charge, public coastline\])

### md:is(?H1, md:native(`add(3800, 450)`, \[3800, 450\]))

- md:is(4250, md:native(`add(3800, 450)`, \[3800, 450\]))

### md:eval(md:native(`add(3800, 450)`, \[3800, 450\]), ?D22)

- md:eval(md:native(`add(3800, 450)`, \[3800, 450\]), 4250)

### md:all\_native(\[3800, 450\])

Yes.

### md:is(?J1, md:native(`add(decimal(18, 3), decimal(2, 3))`, \[0.018, 0.002\]))

- md:is(0.02, md:native(`add(decimal(18, 3), decimal(2, 3))`, \[0.018, 0.002\]))

### md:eval(md:native(`add(decimal(18, 3), decimal(2, 3))`, \[0.018, 0.002\]), ?E22)

- md:eval(md:native(`add(decimal(18, 3), decimal(2, 3))`, \[0.018, 0.002\]), 0.02)

### md:all\_native(\[0.018, 0.002\])

No.

### md:eval(`add(decimal(18, 3), decimal(2, 3))`, ?F22)

- md:eval(`add(decimal(18, 3), decimal(2, 3))`, 0.02)

### md:eval\_args(\[0.018, 0.002\], ?G22)

- md:eval\_args(\[0.018, 0.002\], \[0.018, 0.002\])

### md:apply(add, \[0.018, 0.002\], ?H22)

- md:apply(add, \[0.018, 0.002\], 0.02)

### md:calculate(add, \[0.018, 0.002\], ?I22)

- md:calculate(add, \[0.018, 0.002\], 0.02)

### md:is(?Q1, md:native(`mul(decimal(9791199, 7), decimal(98, 2))`, \[0.9791199, 0.98\]))

- md:is(0.959537502, md:native(`mul(decimal(9791199, 7), decimal(98, 2))`, \[0.9791199, 0.98\]))

### md:eval(md:native(`mul(decimal(9791199, 7), decimal(98, 2))`, \[0.9791199, 0.98\]), ?J22)

- md:eval(md:native(`mul(decimal(9791199, 7), decimal(98, 2))`, \[0.9791199, 0.98\]), 0.959537502)

### md:all\_native(\[0.9791199, 0.98\])

No.

### md:eval(`mul(decimal(9791199, 7), decimal(98, 2))`, ?K22)

- md:eval(`mul(decimal(9791199, 7), decimal(98, 2))`, 0.959537502)

### md:eval\_args(\[0.9791199, 0.98\], ?L22)

- md:eval\_args(\[0.9791199, 0.98\], \[0.9791199, 0.98\])

### md:apply(mul, \[0.9791199, 0.98\], ?M22)

- md:apply(mul, \[0.9791199, 0.98\], 0.959537502)

### md:calculate(mul, \[0.9791199, 0.98\], ?N22)

- md:calculate(mul, \[0.9791199, 0.98\], 0.959537502)

### md:shortest(959537502, 9, ?O22)

- md:shortest(959537502, 9, 0.959537502)

### md:compare(gt, 0.959537502, 0.94)

Yes.

### md:order(0.959537502, 0.94, ?P22)

- md:order(0.959537502, 0.94, "\>")

### md:srl\_compare(959537502, 940000000, ?Q22)

- md:srl\_compare(959537502, 940000000, "\>")

### md:is(?W2, md:native(`mul(decimal(950697, 6), 1)`, \[0.950697, 1\]))

- md:is(0.950697, md:native(`mul(decimal(950697, 6), 1)`, \[0.950697, 1\]))

### md:eval(md:native(`mul(decimal(950697, 6), 1)`, \[0.950697, 1\]), ?R22)

- md:eval(md:native(`mul(decimal(950697, 6), 1)`, \[0.950697, 1\]), 0.950697)

### md:all\_native(\[0.950697, 1\])

No.

### md:eval(`mul(decimal(950697, 6), 1)`, ?S22)

- md:eval(`mul(decimal(950697, 6), 1)`, 0.950697)

### md:eval\_args(\[0.950697, 1\], ?T22)

- md:eval\_args(\[0.950697, 1\], \[0.950697, 1\])

### md:apply(mul, \[0.950697, 1\], ?U22)

- md:apply(mul, \[0.950697, 1\], 0.950697)

### md:calculate(mul, \[0.950697, 1\], ?V22)

- md:calculate(mul, \[0.950697, 1\], 0.950697)

### md:join(\[`all(['fly Gent Kortrijk', 'fly Kortrijk Brugge', 'quick charge'])`, `one('buy permit')`\], ?B2)

- md:join(\[`all(['fly Gent Kortrijk', 'fly Kortrijk Brugge', 'quick charge'])`, `one('buy permit')`\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit\])

### md:append(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge\], \[buy permit\], ?W22)

- md:append(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge\], \[buy permit\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit\])

### md:append(\[fly Kortrijk Brugge, quick charge\], \[buy permit\], ?X22)

- md:append(\[fly Kortrijk Brugge, quick charge\], \[buy permit\], \[fly Kortrijk Brugge, quick charge, buy permit\])

### md:append(\[quick charge\], \[buy permit\], ?Y22)

- md:append(\[quick charge\], \[buy permit\], \[quick charge, buy permit\])

### act(\[Brugge, low, yes\], ?X, ?Y, ?Z, ?A1, ?B1, ?C1)

- act(\[Brugge, low, yes\], \[Brugge, full, yes\], quick charge, 600, 0.004, 0.999, 0.97)

### md:number(3650)

Yes.

### md:is(?H1, md:native(`add(3650, 600)`, \[3650, 600\]))

- md:is(4250, md:native(`add(3650, 600)`, \[3650, 600\]))

### md:eval(md:native(`add(3650, 600)`, \[3650, 600\]), ?Z22)

- md:eval(md:native(`add(3650, 600)`, \[3650, 600\]), 4250)

### md:all\_native(\[3650, 600\])

Yes.

### md:number(0.016)

Yes.

### md:is(?J1, md:native(`add(decimal(16, 3), decimal(4, 3))`, \[0.016, 0.004\]))

- md:is(0.02, md:native(`add(decimal(16, 3), decimal(4, 3))`, \[0.016, 0.004\]))

### md:eval(md:native(`add(decimal(16, 3), decimal(4, 3))`, \[0.016, 0.004\]), ?A23)

- md:eval(md:native(`add(decimal(16, 3), decimal(4, 3))`, \[0.016, 0.004\]), 0.02)

### md:all\_native(\[0.016, 0.004\])

No.

### md:eval(`add(decimal(16, 3), decimal(4, 3))`, ?B23)

- md:eval(`add(decimal(16, 3), decimal(4, 3))`, 0.02)

### md:eval\_args(\[0.016, 0.004\], ?C23)

- md:eval\_args(\[0.016, 0.004\], \[0.016, 0.004\])

### md:apply(add, \[0.016, 0.004\], ?D23)

- md:apply(add, \[0.016, 0.004\], 0.02)

### md:calculate(add, \[0.016, 0.004\], ?E23)

- md:calculate(add, \[0.016, 0.004\], 0.02)

### md:number(0.960498)

Yes.

### md:is(?Q1, md:native(`mul(decimal(960498, 6), decimal(999, 3))`, \[0.960498, 0.999\]))

- md:is(0.959537502, md:native(`mul(decimal(960498, 6), decimal(999, 3))`, \[0.960498, 0.999\]))

### md:eval(md:native(`mul(decimal(960498, 6), decimal(999, 3))`, \[0.960498, 0.999\]), ?F23)

- md:eval(md:native(`mul(decimal(960498, 6), decimal(999, 3))`, \[0.960498, 0.999\]), 0.959537502)

### md:all\_native(\[0.960498, 0.999\])

No.

### md:eval(`mul(decimal(960498, 6), decimal(999, 3))`, ?G23)

- md:eval(`mul(decimal(960498, 6), decimal(999, 3))`, 0.959537502)

### md:eval\_args(\[0.960498, 0.999\], ?H23)

- md:eval\_args(\[0.960498, 0.999\], \[0.960498, 0.999\])

### md:apply(mul, \[0.960498, 0.999\], ?I23)

- md:apply(mul, \[0.960498, 0.999\], 0.959537502)

### md:calculate(mul, \[0.960498, 0.999\], ?J23)

- md:calculate(mul, \[0.960498, 0.999\], 0.959537502)

### md:join(\[`all(['fly Gent Kortrijk', 'fly Kortrijk Brugge', 'buy permit'])`, `one('quick charge')`\], ?B2)

- md:join(\[`all(['fly Gent Kortrijk', 'fly Kortrijk Brugge', 'buy permit'])`, `one('quick charge')`\], \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge\])

### md:list(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit\])

Yes.

### md:append(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit\], \[quick charge\], ?K23)

- md:append(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit\], \[quick charge\], \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge\])

### md:append(\[fly Kortrijk Brugge, buy permit\], \[quick charge\], ?L23)

- md:append(\[fly Kortrijk Brugge, buy permit\], \[quick charge\], \[fly Kortrijk Brugge, buy permit, quick charge\])

### md:append(\[buy permit\], \[quick charge\], ?M23)

- md:append(\[buy permit\], \[quick charge\], \[buy permit, quick charge\])

### act(\[Kortrijk, full, yes\], ?X, ?Y, ?Z, ?A1, ?B1, ?C1)

- act(\[Kortrijk, full, yes\], \[Oostende, mid, yes\], direct corridor, 1100, 0.009, 0.955, 0.92)

### md:number(2400)

Yes.

### md:number(1100)

Yes.

### md:is(?H1, md:native(`add(2400, 1100)`, \[2400, 1100\]))

- md:is(3500, md:native(`add(2400, 1100)`, \[2400, 1100\]))

### md:eval(md:native(`add(2400, 1100)`, \[2400, 1100\]), ?N23)

- md:eval(md:native(`add(2400, 1100)`, \[2400, 1100\]), 3500)

### md:all\_native(\[2400, 1100\])

Yes.

### md:is(?J1, md:native(`add(decimal(11, 3), decimal(9, 3))`, \[0.011, 0.009\]))

- md:is(0.02, md:native(`add(decimal(11, 3), decimal(9, 3))`, \[0.011, 0.009\]))

### md:eval(md:native(`add(decimal(11, 3), decimal(9, 3))`, \[0.011, 0.009\]), ?O23)

- md:eval(md:native(`add(decimal(11, 3), decimal(9, 3))`, \[0.011, 0.009\]), 0.02)

### md:all\_native(\[0.011, 0.009\])

No.

### md:eval(`add(decimal(11, 3), decimal(9, 3))`, ?P23)

- md:eval(`add(decimal(11, 3), decimal(9, 3))`, 0.02)

### md:eval\_args(\[0.011, 0.009\], ?Q23)

- md:eval\_args(\[0.011, 0.009\], \[0.011, 0.009\])

### md:apply(add, \[0.011, 0.009\], ?R23)

- md:apply(add, \[0.011, 0.009\], 0.02)

### md:calculate(add, \[0.011, 0.009\], ?S23)

- md:calculate(add, \[0.011, 0.009\], 0.02)

### md:number(0.98802099)

Yes.

### md:number(0.955)

Yes.

### md:is(?Q1, md:native(`mul(decimal(98802099, 8), decimal(955, 3))`, \[0.98802099, 0.955\]))

- md:is(0.94356004545, md:native(`mul(decimal(98802099, 8), decimal(955, 3))`, \[0.98802099, 0.955\]))

### md:eval(md:native(`mul(decimal(98802099, 8), decimal(955, 3))`, \[0.98802099, 0.955\]), ?T23)

- md:eval(md:native(`mul(decimal(98802099, 8), decimal(955, 3))`, \[0.98802099, 0.955\]), 0.94356004545)

### md:all\_native(\[0.98802099, 0.955\])

No.

### md:eval(`mul(decimal(98802099, 8), decimal(955, 3))`, ?U23)

- md:eval(`mul(decimal(98802099, 8), decimal(955, 3))`, 0.94356004545)

### md:eval\_args(\[0.98802099, 0.955\], ?V23)

- md:eval\_args(\[0.98802099, 0.955\], \[0.98802099, 0.955\])

### md:apply(mul, \[0.98802099, 0.955\], ?W23)

- md:apply(mul, \[0.98802099, 0.955\], 0.94356004545)

### md:calculate(mul, \[0.98802099, 0.955\], ?X23)

- md:calculate(mul, \[0.98802099, 0.955\], 0.94356004545)

### md:shortest(94356004545, 11, ?Y23)

- md:shortest(94356004545, 11, 0.94356004545)

### md:compare(gt, 0.94356004545, 0.94)

Yes.

### md:order(0.94356004545, 0.94, ?Z23)

- md:order(0.94356004545, 0.94, "\>")

### md:srl\_compare(94356004545, 94000000000, ?A24)

- md:srl\_compare(94356004545, 94000000000, "\>")

### md:number(0.92)

Yes.

### md:is(?W2, md:native(`mul(decimal(9405, 4), decimal(92, 2))`, \[0.9405, 0.92\]))

- md:is(0.86526, md:native(`mul(decimal(9405, 4), decimal(92, 2))`, \[0.9405, 0.92\]))

### md:eval(md:native(`mul(decimal(9405, 4), decimal(92, 2))`, \[0.9405, 0.92\]), ?B24)

- md:eval(md:native(`mul(decimal(9405, 4), decimal(92, 2))`, \[0.9405, 0.92\]), 0.86526)

### md:all\_native(\[0.9405, 0.92\])

No.

### md:eval(`mul(decimal(9405, 4), decimal(92, 2))`, ?C24)

- md:eval(`mul(decimal(9405, 4), decimal(92, 2))`, 0.86526)

### md:eval\_args(\[0.9405, 0.92\], ?D24)

- md:eval\_args(\[0.9405, 0.92\], \[0.9405, 0.92\])

### md:apply(mul, \[0.9405, 0.92\], ?E24)

- md:apply(mul, \[0.9405, 0.92\], 0.86526)

### md:calculate(mul, \[0.9405, 0.92\], ?F24)

- md:calculate(mul, \[0.9405, 0.92\], 0.86526)

### md:shortest(865260, 6, ?G24)

- md:shortest(865260, 6, 0.86526)

### md:shortest(86526, 5, ?H24)

- md:shortest(86526, 5, 0.86526)

### md:join(\[`all(['fly Gent Kortrijk', 'emergency charge', 'get zone permit'])`, `one('direct corridor')`\], ?B2)

- md:join(\[`all(['fly Gent Kortrijk', 'emergency charge', 'get zone permit'])`, `one('direct corridor')`\], \[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\])

### md:list(\[fly Gent Kortrijk, emergency charge, get zone permit\])

Yes.

### md:join(\[`one('direct corridor')`\], ?I24)

- md:join(\[`one('direct corridor')`\], \[direct corridor\])

### md:append(\[fly Gent Kortrijk, emergency charge, get zone permit\], \[direct corridor\], ?J24)

- md:append(\[fly Gent Kortrijk, emergency charge, get zone permit\], \[direct corridor\], \[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\])

### md:append(\[emergency charge, get zone permit\], \[direct corridor\], ?K24)

- md:append(\[emergency charge, get zone permit\], \[direct corridor\], \[emergency charge, get zone permit, direct corridor\])

### md:append(\[get zone permit\], \[direct corridor\], ?L24)

- md:append(\[get zone permit\], \[direct corridor\], \[get zone permit, direct corridor\])

### md:append("\[\]", \[direct corridor\], ?M24)

- md:append("\[\]", \[direct corridor\], \[direct corridor\])

### md:number(3500)

Yes.

### md:is(?H1, md:native(`add(3500, 600)`, \[3500, 600\]))

- md:is(4100, md:native(`add(3500, 600)`, \[3500, 600\]))

### md:eval(md:native(`add(3500, 600)`, \[3500, 600\]), ?N24)

- md:eval(md:native(`add(3500, 600)`, \[3500, 600\]), 4100)

### md:all\_native(\[3500, 600\])

Yes.

### md:number(0.015)

Yes.

### md:is(?J1, md:native(`add(decimal(15, 3), decimal(4, 3))`, \[0.015, 0.004\]))

- md:is(0.019, md:native(`add(decimal(15, 3), decimal(4, 3))`, \[0.015, 0.004\]))

### md:eval(md:native(`add(decimal(15, 3), decimal(4, 3))`, \[0.015, 0.004\]), ?O24)

- md:eval(md:native(`add(decimal(15, 3), decimal(4, 3))`, \[0.015, 0.004\]), 0.019)

### md:all\_native(\[0.015, 0.004\])

No.

### md:eval(`add(decimal(15, 3), decimal(4, 3))`, ?P24)

- md:eval(`add(decimal(15, 3), decimal(4, 3))`, 0.019)

### md:eval\_args(\[0.015, 0.004\], ?Q24)

- md:eval\_args(\[0.015, 0.004\], \[0.015, 0.004\])

### md:apply(add, \[0.015, 0.004\], ?R24)

- md:apply(add, \[0.015, 0.004\], 0.019)

### md:calculate(add, \[0.015, 0.004\], ?S24)

- md:calculate(add, \[0.015, 0.004\], 0.019)

### md:shortest(19, 3, ?T24)

- md:shortest(19, 3, 0.019)

### md:is(?Q1, md:native(`mul(decimal(9791199, 7), decimal(999, 3))`, \[0.9791199, 0.999\]))

- md:is(0.9781407801, md:native(`mul(decimal(9791199, 7), decimal(999, 3))`, \[0.9791199, 0.999\]))

### md:eval(md:native(`mul(decimal(9791199, 7), decimal(999, 3))`, \[0.9791199, 0.999\]), ?U24)

- md:eval(md:native(`mul(decimal(9791199, 7), decimal(999, 3))`, \[0.9791199, 0.999\]), 0.9781407801)

### md:all\_native(\[0.9791199, 0.999\])

No.

### md:eval(`mul(decimal(9791199, 7), decimal(999, 3))`, ?V24)

- md:eval(`mul(decimal(9791199, 7), decimal(999, 3))`, 0.9781407801)

### md:eval\_args(\[0.9791199, 0.999\], ?W24)

- md:eval\_args(\[0.9791199, 0.999\], \[0.9791199, 0.999\])

### md:apply(mul, \[0.9791199, 0.999\], ?X24)

- md:apply(mul, \[0.9791199, 0.999\], 0.9781407801)

### md:calculate(mul, \[0.9791199, 0.999\], ?Y24)

- md:calculate(mul, \[0.9791199, 0.999\], 0.9781407801)

### md:shortest(9781407801, 10, ?Z24)

- md:shortest(9781407801, 10, 0.9781407801)

### md:compare(gt, 0.9781407801, 0.94)

Yes.

### md:order(0.9781407801, 0.94, ?A25)

- md:order(0.9781407801, 0.94, "\>")

### md:srl\_compare(9781407801, 9400000000, ?B25)

- md:srl\_compare(9781407801, 9400000000, "\>")

### md:compare(lt, 0.019, 0.03)

Yes.

### md:order(0.019, 0.03, ?C25)

- md:order(0.019, 0.03, "\<")

### md:srl\_compare(19, 30, ?D25)

- md:srl\_compare(19, 30, "\<")

### md:join(\[`all(['fly Gent Kortrijk', 'get zone permit', 'fly Kortrijk Brugge'])`, `one('quick charge')`\], ?B2)

- md:join(\[`all(['fly Gent Kortrijk', 'get zone permit', 'fly Kortrijk Brugge'])`, `one('quick charge')`\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge\])

### md:list(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge\])

Yes.

### md:append(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge\], \[quick charge\], ?E25)

- md:append(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge\], \[quick charge\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge\])

### md:append(\[get zone permit, fly Kortrijk Brugge\], \[quick charge\], ?F25)

- md:append(\[get zone permit, fly Kortrijk Brugge\], \[quick charge\], \[get zone permit, fly Kortrijk Brugge, quick charge\])

### md:join(\[`all(['fly Gent Kortrijk', 'get zone permit', 'emergency charge'])`, `one('direct corridor')`\], ?B2)

- md:join(\[`all(['fly Gent Kortrijk', 'get zone permit', 'emergency charge'])`, `one('direct corridor')`\], \[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\])

### md:list(\[fly Gent Kortrijk, get zone permit, emergency charge\])

Yes.

### md:append(\[fly Gent Kortrijk, get zone permit, emergency charge\], \[direct corridor\], ?G25)

- md:append(\[fly Gent Kortrijk, get zone permit, emergency charge\], \[direct corridor\], \[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\])

### md:append(\[get zone permit, emergency charge\], \[direct corridor\], ?H25)

- md:append(\[get zone permit, emergency charge\], \[direct corridor\], \[get zone permit, emergency charge, direct corridor\])

### md:append(\[emergency charge\], \[direct corridor\], ?I25)

- md:append(\[emergency charge\], \[direct corridor\], \[emergency charge, direct corridor\])

### md:number(4)

Yes.

### md:is(?D1, md:native(`add(4, 1)`, \[4\]))

- md:is(5, md:native(`add(4, 1)`, \[4\]))

### md:eval(md:native(`add(4, 1)`, \[4\]), ?J25)

- md:eval(md:native(`add(4, 1)`, \[4\]), 5)

### md:all\_native(\[4\])

Yes.

### md:compare(le, 5, 7)

Yes.

### md:order(5, 7, ?K25)

- md:order(5, 7, "\<")

### md:srl\_compare(5, 7, ?L25)

- md:srl\_compare(5, 7, "\<")

### md:number(4250)

Yes.

### md:is(?H1, md:native(`add(4250, 1200)`, \[4250, 1200\]))

- md:is(5450, md:native(`add(4250, 1200)`, \[4250, 1200\]))

### md:eval(md:native(`add(4250, 1200)`, \[4250, 1200\]), ?M25)

- md:eval(md:native(`add(4250, 1200)`, \[4250, 1200\]), 5450)

### md:all\_native(\[4250, 1200\])

Yes.

### md:number(0.02)

Yes.

### md:is(?J1, md:native(`add(decimal(2, 2), decimal(6, 3))`, \[0.02, 0.006\]))

- md:is(0.026, md:native(`add(decimal(2, 2), decimal(6, 3))`, \[0.02, 0.006\]))

### md:eval(md:native(`add(decimal(2, 2), decimal(6, 3))`, \[0.02, 0.006\]), ?N25)

- md:eval(md:native(`add(decimal(2, 2), decimal(6, 3))`, \[0.02, 0.006\]), 0.026)

### md:all\_native(\[0.02, 0.006\])

No.

### md:eval(`add(decimal(2, 2), decimal(6, 3))`, ?O25)

- md:eval(`add(decimal(2, 2), decimal(6, 3))`, 0.026)

### md:eval\_args(\[0.02, 0.006\], ?P25)

- md:eval\_args(\[0.02, 0.006\], \[0.02, 0.006\])

### md:apply(add, \[0.02, 0.006\], ?Q25)

- md:apply(add, \[0.02, 0.006\], 0.026)

### md:calculate(add, \[0.02, 0.006\], ?R25)

- md:calculate(add, \[0.02, 0.006\], 0.026)

### md:shortest(26, 3, ?S25)

- md:shortest(26, 3, 0.026)

### md:number(0.959537502)

Yes.

### md:is(?Q1, md:native(`mul(decimal(959537502, 9), decimal(975, 3))`, \[0.959537502, 0.975\]))

- md:is(0.93554906445, md:native(`mul(decimal(959537502, 9), decimal(975, 3))`, \[0.959537502, 0.975\]))

### md:eval(md:native(`mul(decimal(959537502, 9), decimal(975, 3))`, \[0.959537502, 0.975\]), ?T25)

- md:eval(md:native(`mul(decimal(959537502, 9), decimal(975, 3))`, \[0.959537502, 0.975\]), 0.93554906445)

### md:all\_native(\[0.959537502, 0.975\])

No.

### md:eval(`mul(decimal(959537502, 9), decimal(975, 3))`, ?U25)

- md:eval(`mul(decimal(959537502, 9), decimal(975, 3))`, 0.93554906445)

### md:eval\_args(\[0.959537502, 0.975\], ?V25)

- md:eval\_args(\[0.959537502, 0.975\], \[0.959537502, 0.975\])

### md:apply(mul, \[0.959537502, 0.975\], ?W25)

- md:apply(mul, \[0.959537502, 0.975\], 0.93554906445)

### md:calculate(mul, \[0.959537502, 0.975\], ?X25)

- md:calculate(mul, \[0.959537502, 0.975\], 0.93554906445)

### md:shortest(935549064450, 12, ?Y25)

- md:shortest(935549064450, 12, 0.93554906445)

### md:shortest(93554906445, 11, ?Z25)

- md:shortest(93554906445, 11, 0.93554906445)

### md:compare(gt, 0.93554906445, 0.94)

No.

### md:order(0.93554906445, 0.94, ?A26)

- md:order(0.93554906445, 0.94, "\<")

### md:srl\_compare(93554906445, 94000000000, ?B26)

- md:srl\_compare(93554906445, 94000000000, "\<")

### md:is(?H1, md:native(`add(4250, 900)`, \[4250, 900\]))

- md:is(5150, md:native(`add(4250, 900)`, \[4250, 900\]))

### md:eval(md:native(`add(4250, 900)`, \[4250, 900\]), ?C26)

- md:eval(md:native(`add(4250, 900)`, \[4250, 900\]), 5150)

### md:all\_native(\[4250, 900\])

Yes.

### md:is(?J1, md:native(`add(decimal(2, 2), decimal(4, 3))`, \[0.02, 0.004\]))

- md:is(0.024, md:native(`add(decimal(2, 2), decimal(4, 3))`, \[0.02, 0.004\]))

### md:eval(md:native(`add(decimal(2, 2), decimal(4, 3))`, \[0.02, 0.004\]), ?D26)

- md:eval(md:native(`add(decimal(2, 2), decimal(4, 3))`, \[0.02, 0.004\]), 0.024)

### md:all\_native(\[0.02, 0.004\])

No.

### md:eval(`add(decimal(2, 2), decimal(4, 3))`, ?E26)

- md:eval(`add(decimal(2, 2), decimal(4, 3))`, 0.024)

### md:eval\_args(\[0.02, 0.004\], ?F26)

- md:eval\_args(\[0.02, 0.004\], \[0.02, 0.004\])

### md:apply(add, \[0.02, 0.004\], ?G26)

- md:apply(add, \[0.02, 0.004\], 0.024)

### md:calculate(add, \[0.02, 0.004\], ?H26)

- md:calculate(add, \[0.02, 0.004\], 0.024)

### md:is(?Q1, md:native(`mul(decimal(959537502, 9), decimal(98, 2))`, \[0.959537502, 0.98\]))

- md:is(0.94034675196, md:native(`mul(decimal(959537502, 9), decimal(98, 2))`, \[0.959537502, 0.98\]))

### md:eval(md:native(`mul(decimal(959537502, 9), decimal(98, 2))`, \[0.959537502, 0.98\]), ?I26)

- md:eval(md:native(`mul(decimal(959537502, 9), decimal(98, 2))`, \[0.959537502, 0.98\]), 0.94034675196)

### md:all\_native(\[0.959537502, 0.98\])

No.

### md:eval(`mul(decimal(959537502, 9), decimal(98, 2))`, ?J26)

- md:eval(`mul(decimal(959537502, 9), decimal(98, 2))`, 0.94034675196)

### md:eval\_args(\[0.959537502, 0.98\], ?K26)

- md:eval\_args(\[0.959537502, 0.98\], \[0.959537502, 0.98\])

### md:apply(mul, \[0.959537502, 0.98\], ?L26)

- md:apply(mul, \[0.959537502, 0.98\], 0.94034675196)

### md:calculate(mul, \[0.959537502, 0.98\], ?M26)

- md:calculate(mul, \[0.959537502, 0.98\], 0.94034675196)

### md:shortest(94034675196, 11, ?N26)

- md:shortest(94034675196, 11, 0.94034675196)

### md:compare(gt, 0.94034675196, 0.94)

Yes.

### md:order(0.94034675196, 0.94, ?O26)

- md:order(0.94034675196, 0.94, "\>")

### md:srl\_compare(94034675196, 94000000000, ?P26)

- md:srl\_compare(94034675196, 94000000000, "\>")

### md:join(\[`all(['fly Gent Kortrijk', 'fly Kortrijk Brugge', 'quick charge', 'buy permit'])`, `one('cross corridor')`\], ?B2)

- md:join(\[`all(['fly Gent Kortrijk', 'fly Kortrijk Brugge', 'quick charge', 'buy permit'])`, `one('cross corridor')`\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\])

### md:list(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit\])

Yes.

### md:append(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit\], \[cross corridor\], ?Q26)

- md:append(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit\], \[cross corridor\], \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\])

### md:append(\[fly Kortrijk Brugge, quick charge, buy permit\], \[cross corridor\], ?R26)

- md:append(\[fly Kortrijk Brugge, quick charge, buy permit\], \[cross corridor\], \[fly Kortrijk Brugge, quick charge, buy permit, cross corridor\])

### md:append(\[quick charge, buy permit\], \[cross corridor\], ?S26)

- md:append(\[quick charge, buy permit\], \[cross corridor\], \[quick charge, buy permit, cross corridor\])

### md:join(\[`all(['fly Gent Kortrijk', 'fly Kortrijk Brugge', 'buy permit', 'quick charge'])`, `one('cross corridor')`\], ?B2)

- md:join(\[`all(['fly Gent Kortrijk', 'fly Kortrijk Brugge', 'buy permit', 'quick charge'])`, `one('cross corridor')`\], \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\])

### md:list(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge\])

Yes.

### md:append(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge\], \[cross corridor\], ?T26)

- md:append(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge\], \[cross corridor\], \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\])

### md:append(\[fly Kortrijk Brugge, buy permit, quick charge\], \[cross corridor\], ?U26)

- md:append(\[fly Kortrijk Brugge, buy permit, quick charge\], \[cross corridor\], \[fly Kortrijk Brugge, buy permit, quick charge, cross corridor\])

### md:append(\[buy permit, quick charge\], \[cross corridor\], ?V26)

- md:append(\[buy permit, quick charge\], \[cross corridor\], \[buy permit, quick charge, cross corridor\])

### md:append(\[quick charge\], \[cross corridor\], ?W26)

- md:append(\[quick charge\], \[cross corridor\], \[quick charge, cross corridor\])

### md:number(4100)

Yes.

### md:is(?H1, md:native(`add(4100, 1200)`, \[4100, 1200\]))

- md:is(5300, md:native(`add(4100, 1200)`, \[4100, 1200\]))

### md:eval(md:native(`add(4100, 1200)`, \[4100, 1200\]), ?X26)

- md:eval(md:native(`add(4100, 1200)`, \[4100, 1200\]), 5300)

### md:all\_native(\[4100, 1200\])

Yes.

### md:number(0.019)

Yes.

### md:is(?J1, md:native(`add(decimal(19, 3), decimal(6, 3))`, \[0.019, 0.006\]))

- md:is(0.025, md:native(`add(decimal(19, 3), decimal(6, 3))`, \[0.019, 0.006\]))

### md:eval(md:native(`add(decimal(19, 3), decimal(6, 3))`, \[0.019, 0.006\]), ?Y26)

- md:eval(md:native(`add(decimal(19, 3), decimal(6, 3))`, \[0.019, 0.006\]), 0.025)

### md:all\_native(\[0.019, 0.006\])

No.

### md:eval(`add(decimal(19, 3), decimal(6, 3))`, ?Z26)

- md:eval(`add(decimal(19, 3), decimal(6, 3))`, 0.025)

### md:eval\_args(\[0.019, 0.006\], ?A27)

- md:eval\_args(\[0.019, 0.006\], \[0.019, 0.006\])

### md:apply(add, \[0.019, 0.006\], ?B27)

- md:apply(add, \[0.019, 0.006\], 0.025)

### md:calculate(add, \[0.019, 0.006\], ?C27)

- md:calculate(add, \[0.019, 0.006\], 0.025)

### md:shortest(25, 3, ?D27)

- md:shortest(25, 3, 0.025)

### md:number(0.9781407801)

Yes.

### md:is(?Q1, md:native(`mul(decimal(9781407801, 10), decimal(975, 3))`, \[0.9781407801, 0.975\]))

- md:is(0.9536872605975, md:native(`mul(decimal(9781407801, 10), decimal(975, 3))`, \[0.9781407801, 0.975\]))

### md:eval(md:native(`mul(decimal(9781407801, 10), decimal(975, 3))`, \[0.9781407801, 0.975\]), ?E27)

- md:eval(md:native(`mul(decimal(9781407801, 10), decimal(975, 3))`, \[0.9781407801, 0.975\]), 0.9536872605975)

### md:all\_native(\[0.9781407801, 0.975\])

No.

### md:eval(`mul(decimal(9781407801, 10), decimal(975, 3))`, ?F27)

- md:eval(`mul(decimal(9781407801, 10), decimal(975, 3))`, 0.9536872605975)

### md:eval\_args(\[0.9781407801, 0.975\], ?G27)

- md:eval\_args(\[0.9781407801, 0.975\], \[0.9781407801, 0.975\])

### md:apply(mul, \[0.9781407801, 0.975\], ?H27)

- md:apply(mul, \[0.9781407801, 0.975\], 0.9536872605975)

### md:calculate(mul, \[0.9781407801, 0.975\], ?I27)

- md:calculate(mul, \[0.9781407801, 0.975\], 0.9536872605975)

### md:shortest(9536872605975, 13, ?J27)

- md:shortest(9536872605975, 13, 0.9536872605975)

### md:compare(gt, 0.9536872605975, 0.94)

Yes.

### md:order(0.9536872605975, 0.94, ?K27)

- md:order(0.9536872605975, 0.94, "\>")

### md:srl\_compare(9536872605975, 9400000000000, ?L27)

- md:srl\_compare(9536872605975, 9400000000000, "\>")

### md:compare(lt, 0.025, 0.03)

Yes.

### md:order(0.025, 0.03, ?M27)

- md:order(0.025, 0.03, "\<")

### md:srl\_compare(25, 30, ?N27)

- md:srl\_compare(25, 30, "\<")

### md:join(\[`all(['fly Gent Kortrijk', 'get zone permit', 'fly Kortrijk Brugge', 'quick charge'])`, `one('public coastline')`\], ?B2)

- md:join(\[`all(['fly Gent Kortrijk', 'get zone permit', 'fly Kortrijk Brugge', 'quick charge'])`, `one('public coastline')`\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\])

### md:list(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge\])

Yes.

### md:append(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge\], \[public coastline\], ?O27)

- md:append(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge\], \[public coastline\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\])

### md:append(\[get zone permit, fly Kortrijk Brugge, quick charge\], \[public coastline\], ?P27)

- md:append(\[get zone permit, fly Kortrijk Brugge, quick charge\], \[public coastline\], \[get zone permit, fly Kortrijk Brugge, quick charge, public coastline\])

### md:is(?H1, md:native(`add(4100, 900)`, \[4100, 900\]))

- md:is(5000, md:native(`add(4100, 900)`, \[4100, 900\]))

### md:eval(md:native(`add(4100, 900)`, \[4100, 900\]), ?Q27)

- md:eval(md:native(`add(4100, 900)`, \[4100, 900\]), 5000)

### md:all\_native(\[4100, 900\])

Yes.

### md:is(?J1, md:native(`add(decimal(19, 3), decimal(4, 3))`, \[0.019, 0.004\]))

- md:is(0.023, md:native(`add(decimal(19, 3), decimal(4, 3))`, \[0.019, 0.004\]))

### md:eval(md:native(`add(decimal(19, 3), decimal(4, 3))`, \[0.019, 0.004\]), ?R27)

- md:eval(md:native(`add(decimal(19, 3), decimal(4, 3))`, \[0.019, 0.004\]), 0.023)

### md:all\_native(\[0.019, 0.004\])

No.

### md:eval(`add(decimal(19, 3), decimal(4, 3))`, ?S27)

- md:eval(`add(decimal(19, 3), decimal(4, 3))`, 0.023)

### md:eval\_args(\[0.019, 0.004\], ?T27)

- md:eval\_args(\[0.019, 0.004\], \[0.019, 0.004\])

### md:apply(add, \[0.019, 0.004\], ?U27)

- md:apply(add, \[0.019, 0.004\], 0.023)

### md:calculate(add, \[0.019, 0.004\], ?V27)

- md:calculate(add, \[0.019, 0.004\], 0.023)

### md:shortest(23, 3, ?W27)

- md:shortest(23, 3, 0.023)

### md:is(?Q1, md:native(`mul(decimal(9781407801, 10), decimal(98, 2))`, \[0.9781407801, 0.98\]))

- md:is(0.958577964498, md:native(`mul(decimal(9781407801, 10), decimal(98, 2))`, \[0.9781407801, 0.98\]))

### md:eval(md:native(`mul(decimal(9781407801, 10), decimal(98, 2))`, \[0.9781407801, 0.98\]), ?X27)

- md:eval(md:native(`mul(decimal(9781407801, 10), decimal(98, 2))`, \[0.9781407801, 0.98\]), 0.958577964498)

### md:all\_native(\[0.9781407801, 0.98\])

No.

### md:eval(`mul(decimal(9781407801, 10), decimal(98, 2))`, ?Y27)

- md:eval(`mul(decimal(9781407801, 10), decimal(98, 2))`, 0.958577964498)

### md:eval\_args(\[0.9781407801, 0.98\], ?Z27)

- md:eval\_args(\[0.9781407801, 0.98\], \[0.9781407801, 0.98\])

### md:apply(mul, \[0.9781407801, 0.98\], ?A28)

- md:apply(mul, \[0.9781407801, 0.98\], 0.958577964498)

### md:calculate(mul, \[0.9781407801, 0.98\], ?B28)

- md:calculate(mul, \[0.9781407801, 0.98\], 0.958577964498)

### md:shortest(958577964498, 12, ?C28)

- md:shortest(958577964498, 12, 0.958577964498)

### md:compare(gt, 0.958577964498, 0.94)

Yes.

### md:order(0.958577964498, 0.94, ?D28)

- md:order(0.958577964498, 0.94, "\>")

### md:srl\_compare(958577964498, 940000000000, ?E28)

- md:srl\_compare(958577964498, 940000000000, "\>")

### md:compare(lt, 0.023, 0.03)

Yes.

### md:order(0.023, 0.03, ?F28)

- md:order(0.023, 0.03, "\<")

### md:srl\_compare(23, 30, ?G28)

- md:srl\_compare(23, 30, "\<")

### md:join(\[`all(['fly Gent Kortrijk', 'get zone permit', 'fly Kortrijk Brugge', 'quick charge'])`, `one('cross corridor')`\], ?B2)

- md:join(\[`all(['fly Gent Kortrijk', 'get zone permit', 'fly Kortrijk Brugge', 'quick charge'])`, `one('cross corridor')`\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\])

### md:append(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge\], \[cross corridor\], ?H28)

- md:append(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge\], \[cross corridor\], \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\])

### md:append(\[get zone permit, fly Kortrijk Brugge, quick charge\], \[cross corridor\], ?I28)

- md:append(\[get zone permit, fly Kortrijk Brugge, quick charge\], \[cross corridor\], \[get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\])

### md:append(\[fly Kortrijk Brugge, quick charge\], \[cross corridor\], ?J28)

- md:append(\[fly Kortrijk Brugge, quick charge\], \[cross corridor\], \[fly Kortrijk Brugge, quick charge, cross corridor\])

### question 2(?K28)

- question 2(17)

### plans(?L28)

- plans(17)

### md:count(\[\[\[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094\], \[\[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204\], \[\[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055\], \[\[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603\], \[\[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204\], \[\[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055\], \[\[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475\], \[\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545\], \[\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196\], \[\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196\], \[\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025\], \[\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545\], \[\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498\], \[\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975\], \[\[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396\], \[\[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445\], \[\[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025\]\], ?M28)

- md:count(\[\[\[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094\], \[\[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204\], \[\[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055\], \[\[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603\], \[\[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204\], \[\[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055\], \[\[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475\], \[\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545\], \[\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196\], \[\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196\], \[\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025\], \[\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545\], \[\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498\], \[\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975\], \[\[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396\], \[\[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445\], \[\[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025\]\], 17)

### check 1 holds(?N28, ?O28, ?P28, ?Q28)

- check 1 holds(\[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603)
- check 1 holds(\[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025)
- check 1 holds(\[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475)
- check 1 holds(\[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094)
- check 1 holds(\[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445)
- check 1 holds(\[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396)
- check 1 holds(\[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055)
- check 1 holds(\[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204)
- check 1 holds(\[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055)
- check 1 holds(\[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204)
- check 1 holds(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025)
- check 1 holds(\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545)
- check 1 holds(\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545)
- check 1 holds(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196)
- check 1 holds(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196)
- check 1 holds(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975)
- check 1 holds(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498)

### md:ordered(0.9603)

Yes.

### md:number(0.9603)

Yes.

### md:ordered(0.012)

Yes.

### illegal(\[fly Gent Brugge, public coastline\])

No.

### md:count("\[\]", ?R28)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?S28)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?T28)

- md:srl\_compare(0, 0, "=")

### md:ordered(0.974025)

Yes.

### md:number(0.974025)

Yes.

### md:ordered(0.018)

Yes.

### illegal(\[train Gent Brugge, public coastline\])

No.

### md:ordered(0.96428475)

Yes.

### md:number(0.96428475)

Yes.

### md:ordered(0.015)

Yes.

### illegal(\[fly Gent Brugge, top up, public coastline\])

No.

### md:ordered(0.941094)

Yes.

### md:number(0.941094)

Yes.

### md:ordered(0.014)

Yes.

### illegal(\[fly Gent Brugge, buy permit, public coastline\])

No.

### md:ordered(0.9545445)

Yes.

### md:number(0.9545445)

Yes.

### md:ordered(0.02)

Yes.

### illegal(\[train Gent Brugge, buy permit, public coastline\])

No.

### md:ordered(0.9594396)

Yes.

### md:number(0.9594396)

Yes.

### illegal(\[train Gent Brugge, buy permit, cross corridor\])

No.

### md:ordered(0.944999055)

Yes.

### md:number(0.944999055)

Yes.

### md:ordered(0.017)

Yes.

### md:number(0.017)

Yes.

### illegal(\[fly Gent Brugge, top up, buy permit, public coastline\])

No.

### md:ordered(0.949845204)

Yes.

### md:number(0.949845204)

Yes.

### illegal(\[fly Gent Brugge, top up, buy permit, cross corridor\])

No.

### illegal(\[fly Gent Brugge, buy permit, top up, public coastline\])

No.

### illegal(\[fly Gent Brugge, buy permit, top up, cross corridor\])

No.

### md:ordered(0.9546419025)

Yes.

### md:number(0.9546419025)

Yes.

### md:ordered(0.024)

Yes.

### md:number(0.024)

Yes.

### illegal(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\])

No.

### md:ordered(0.94356004545)

Yes.

### md:number(0.94356004545)

Yes.

### illegal(\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\])

No.

### illegal(\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\])

No.

### md:ordered(0.94034675196)

Yes.

### md:number(0.94034675196)

Yes.

### illegal(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\])

No.

### illegal(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\])

No.

### md:ordered(0.9536872605975)

Yes.

### md:number(0.9536872605975)

Yes.

### md:ordered(0.025)

Yes.

### md:number(0.025)

Yes.

### illegal(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\])

No.

### md:ordered(0.958577964498)

Yes.

### md:number(0.958577964498)

Yes.

### md:ordered(0.023)

Yes.

### md:number(0.023)

Yes.

### illegal(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\])

No.

### md:in(cross corridor, \[fly Gent Brugge, public coastline\])

No.

### md:list(\[fly Gent Brugge, public coastline\])

Yes.

### md:member(cross corridor, \[fly Gent Brugge, public coastline\])

No.

### md:member(cross corridor, \[public coastline\])

No.

### md:member(cross corridor, "\[\]")

No.

### md:in(direct corridor, \[fly Gent Brugge, public coastline\])

No.

### md:member(direct corridor, \[fly Gent Brugge, public coastline\])

No.

### md:member(direct corridor, \[public coastline\])

No.

### md:member(direct corridor, "\[\]")

No.

### md:in(cross corridor, \[train Gent Brugge, public coastline\])

No.

### md:list(\[train Gent Brugge, public coastline\])

Yes.

### md:member(cross corridor, \[train Gent Brugge, public coastline\])

No.

### md:in(direct corridor, \[train Gent Brugge, public coastline\])

No.

### md:member(direct corridor, \[train Gent Brugge, public coastline\])

No.

### md:in(cross corridor, \[fly Gent Brugge, top up, public coastline\])

No.

### md:list(\[fly Gent Brugge, top up, public coastline\])

Yes.

### md:member(cross corridor, \[fly Gent Brugge, top up, public coastline\])

No.

### md:member(cross corridor, \[top up, public coastline\])

No.

### md:in(direct corridor, \[fly Gent Brugge, top up, public coastline\])

No.

### md:member(direct corridor, \[fly Gent Brugge, top up, public coastline\])

No.

### md:member(direct corridor, \[top up, public coastline\])

No.

### md:in(cross corridor, \[fly Gent Brugge, buy permit, public coastline\])

No.

### md:list(\[fly Gent Brugge, buy permit, public coastline\])

Yes.

### md:member(cross corridor, \[fly Gent Brugge, buy permit, public coastline\])

No.

### md:member(cross corridor, \[buy permit, public coastline\])

No.

### md:in(direct corridor, \[fly Gent Brugge, buy permit, public coastline\])

No.

### md:member(direct corridor, \[fly Gent Brugge, buy permit, public coastline\])

No.

### md:member(direct corridor, \[buy permit, public coastline\])

No.

### md:in(cross corridor, \[train Gent Brugge, buy permit, public coastline\])

No.

### md:list(\[train Gent Brugge, buy permit, public coastline\])

Yes.

### md:member(cross corridor, \[train Gent Brugge, buy permit, public coastline\])

No.

### md:in(direct corridor, \[train Gent Brugge, buy permit, public coastline\])

No.

### md:member(direct corridor, \[train Gent Brugge, buy permit, public coastline\])

No.

### md:in(cross corridor, \[train Gent Brugge, buy permit, cross corridor\])

Yes.

### md:list(\[train Gent Brugge, buy permit, cross corridor\])

Yes.

### md:member(cross corridor, \[train Gent Brugge, buy permit, cross corridor\])

Yes.

### md:member(cross corridor, \[buy permit, cross corridor\])

Yes.

### md:member(cross corridor, \[cross corridor\])

Yes.

### md:in(buy permit, \[train Gent Brugge, buy permit, cross corridor\])

Yes.

### md:member(buy permit, \[train Gent Brugge, buy permit, cross corridor\])

Yes.

### md:member(buy permit, \[buy permit, cross corridor\])

Yes.

### md:member(buy permit, \[cross corridor\])

No.

### md:member(buy permit, "\[\]")

No.

### md:in(direct corridor, \[train Gent Brugge, buy permit, cross corridor\])

No.

### md:member(direct corridor, \[train Gent Brugge, buy permit, cross corridor\])

No.

### md:member(direct corridor, \[buy permit, cross corridor\])

No.

### md:member(direct corridor, \[cross corridor\])

No.

### md:in(cross corridor, \[fly Gent Brugge, top up, buy permit, public coastline\])

No.

### md:list(\[fly Gent Brugge, top up, buy permit, public coastline\])

Yes.

### md:member(cross corridor, \[fly Gent Brugge, top up, buy permit, public coastline\])

No.

### md:member(cross corridor, \[top up, buy permit, public coastline\])

No.

### md:in(direct corridor, \[fly Gent Brugge, top up, buy permit, public coastline\])

No.

### md:member(direct corridor, \[fly Gent Brugge, top up, buy permit, public coastline\])

No.

### md:member(direct corridor, \[top up, buy permit, public coastline\])

No.

### md:in(cross corridor, \[fly Gent Brugge, top up, buy permit, cross corridor\])

Yes.

### md:list(\[fly Gent Brugge, top up, buy permit, cross corridor\])

Yes.

### md:member(cross corridor, \[fly Gent Brugge, top up, buy permit, cross corridor\])

Yes.

### md:member(cross corridor, \[top up, buy permit, cross corridor\])

Yes.

### md:in(buy permit, \[fly Gent Brugge, top up, buy permit, cross corridor\])

Yes.

### md:member(buy permit, \[fly Gent Brugge, top up, buy permit, cross corridor\])

Yes.

### md:member(buy permit, \[top up, buy permit, cross corridor\])

Yes.

### md:in(direct corridor, \[fly Gent Brugge, top up, buy permit, cross corridor\])

No.

### md:member(direct corridor, \[fly Gent Brugge, top up, buy permit, cross corridor\])

No.

### md:member(direct corridor, \[top up, buy permit, cross corridor\])

No.

### md:in(cross corridor, \[fly Gent Brugge, buy permit, top up, public coastline\])

No.

### md:list(\[fly Gent Brugge, buy permit, top up, public coastline\])

Yes.

### md:member(cross corridor, \[fly Gent Brugge, buy permit, top up, public coastline\])

No.

### md:member(cross corridor, \[buy permit, top up, public coastline\])

No.

### md:in(direct corridor, \[fly Gent Brugge, buy permit, top up, public coastline\])

No.

### md:member(direct corridor, \[fly Gent Brugge, buy permit, top up, public coastline\])

No.

### md:member(direct corridor, \[buy permit, top up, public coastline\])

No.

### md:in(cross corridor, \[fly Gent Brugge, buy permit, top up, cross corridor\])

Yes.

### md:list(\[fly Gent Brugge, buy permit, top up, cross corridor\])

Yes.

### md:member(cross corridor, \[fly Gent Brugge, buy permit, top up, cross corridor\])

Yes.

### md:member(cross corridor, \[buy permit, top up, cross corridor\])

Yes.

### md:member(cross corridor, \[top up, cross corridor\])

Yes.

### md:in(buy permit, \[fly Gent Brugge, buy permit, top up, cross corridor\])

Yes.

### md:member(buy permit, \[fly Gent Brugge, buy permit, top up, cross corridor\])

Yes.

### md:member(buy permit, \[buy permit, top up, cross corridor\])

Yes.

### md:member(buy permit, \[top up, cross corridor\])

No.

### md:in(direct corridor, \[fly Gent Brugge, buy permit, top up, cross corridor\])

No.

### md:member(direct corridor, \[fly Gent Brugge, buy permit, top up, cross corridor\])

No.

### md:member(direct corridor, \[buy permit, top up, cross corridor\])

No.

### md:member(direct corridor, \[top up, cross corridor\])

No.

### md:in(cross corridor, \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\])

No.

### md:list(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\])

Yes.

### md:member(cross corridor, \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\])

No.

### md:member(cross corridor, \[fly Kortrijk Brugge, quick charge, public coastline\])

No.

### md:member(cross corridor, \[quick charge, public coastline\])

No.

### md:in(direct corridor, \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\])

No.

### md:member(direct corridor, \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\])

No.

### md:member(direct corridor, \[fly Kortrijk Brugge, quick charge, public coastline\])

No.

### md:member(direct corridor, \[quick charge, public coastline\])

No.

### md:in(cross corridor, \[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\])

No.

### md:list(\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\])

Yes.

### md:member(cross corridor, \[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\])

No.

### md:member(cross corridor, \[emergency charge, get zone permit, direct corridor\])

No.

### md:member(cross corridor, \[get zone permit, direct corridor\])

No.

### md:member(cross corridor, \[direct corridor\])

No.

### md:in(direct corridor, \[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\])

Yes.

### md:member(direct corridor, \[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\])

Yes.

### md:member(direct corridor, \[emergency charge, get zone permit, direct corridor\])

Yes.

### md:member(direct corridor, \[get zone permit, direct corridor\])

Yes.

### md:member(direct corridor, \[direct corridor\])

Yes.

### md:in(buy permit, \[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\])

No.

### md:member(buy permit, \[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\])

No.

### md:member(buy permit, \[emergency charge, get zone permit, direct corridor\])

No.

### md:member(buy permit, \[get zone permit, direct corridor\])

No.

### md:member(buy permit, \[direct corridor\])

No.

### md:in(get zone permit, \[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\])

Yes.

### md:member(get zone permit, \[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\])

Yes.

### md:member(get zone permit, \[emergency charge, get zone permit, direct corridor\])

Yes.

### md:member(get zone permit, \[get zone permit, direct corridor\])

Yes.

### md:member(get zone permit, \[direct corridor\])

No.

### md:member(get zone permit, "\[\]")

No.

### md:in(cross corridor, \[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\])

No.

### md:list(\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\])

Yes.

### md:member(cross corridor, \[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\])

No.

### md:member(cross corridor, \[get zone permit, emergency charge, direct corridor\])

No.

### md:member(cross corridor, \[emergency charge, direct corridor\])

No.

### md:in(direct corridor, \[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\])

Yes.

### md:member(direct corridor, \[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\])

Yes.

### md:member(direct corridor, \[get zone permit, emergency charge, direct corridor\])

Yes.

### md:member(direct corridor, \[emergency charge, direct corridor\])

Yes.

### md:in(buy permit, \[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\])

No.

### md:member(buy permit, \[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\])

No.

### md:member(buy permit, \[get zone permit, emergency charge, direct corridor\])

No.

### md:member(buy permit, \[emergency charge, direct corridor\])

No.

### md:in(get zone permit, \[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\])

Yes.

### md:member(get zone permit, \[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\])

Yes.

### md:member(get zone permit, \[get zone permit, emergency charge, direct corridor\])

Yes.

### md:member(get zone permit, \[emergency charge, direct corridor\])

No.

### md:in(cross corridor, \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\])

Yes.

### md:list(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\])

Yes.

### md:member(cross corridor, \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\])

Yes.

### md:member(cross corridor, \[fly Kortrijk Brugge, quick charge, buy permit, cross corridor\])

Yes.

### md:member(cross corridor, \[quick charge, buy permit, cross corridor\])

Yes.

### md:in(buy permit, \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\])

Yes.

### md:member(buy permit, \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\])

Yes.

### md:member(buy permit, \[fly Kortrijk Brugge, quick charge, buy permit, cross corridor\])

Yes.

### md:member(buy permit, \[quick charge, buy permit, cross corridor\])

Yes.

### md:in(direct corridor, \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\])

No.

### md:member(direct corridor, \[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\])

No.

### md:member(direct corridor, \[fly Kortrijk Brugge, quick charge, buy permit, cross corridor\])

No.

### md:member(direct corridor, \[quick charge, buy permit, cross corridor\])

No.

### md:in(cross corridor, \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\])

Yes.

### md:list(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\])

Yes.

### md:member(cross corridor, \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\])

Yes.

### md:member(cross corridor, \[fly Kortrijk Brugge, buy permit, quick charge, cross corridor\])

Yes.

### md:member(cross corridor, \[buy permit, quick charge, cross corridor\])

Yes.

### md:member(cross corridor, \[quick charge, cross corridor\])

Yes.

### md:in(buy permit, \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\])

Yes.

### md:member(buy permit, \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\])

Yes.

### md:member(buy permit, \[fly Kortrijk Brugge, buy permit, quick charge, cross corridor\])

Yes.

### md:member(buy permit, \[buy permit, quick charge, cross corridor\])

Yes.

### md:member(buy permit, \[quick charge, cross corridor\])

No.

### md:in(direct corridor, \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\])

No.

### md:member(direct corridor, \[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\])

No.

### md:member(direct corridor, \[fly Kortrijk Brugge, buy permit, quick charge, cross corridor\])

No.

### md:member(direct corridor, \[buy permit, quick charge, cross corridor\])

No.

### md:member(direct corridor, \[quick charge, cross corridor\])

No.

### md:in(cross corridor, \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\])

No.

### md:list(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\])

Yes.

### md:member(cross corridor, \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\])

No.

### md:member(cross corridor, \[get zone permit, fly Kortrijk Brugge, quick charge, public coastline\])

No.

### md:in(direct corridor, \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\])

No.

### md:member(direct corridor, \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\])

No.

### md:member(direct corridor, \[get zone permit, fly Kortrijk Brugge, quick charge, public coastline\])

No.

### md:in(cross corridor, \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\])

Yes.

### md:list(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\])

Yes.

### md:member(cross corridor, \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\])

Yes.

### md:member(cross corridor, \[get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\])

Yes.

### md:member(cross corridor, \[fly Kortrijk Brugge, quick charge, cross corridor\])

Yes.

### md:in(buy permit, \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\])

No.

### md:member(buy permit, \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\])

No.

### md:member(buy permit, \[get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\])

No.

### md:member(buy permit, \[fly Kortrijk Brugge, quick charge, cross corridor\])

No.

### md:in(get zone permit, \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\])

Yes.

### md:member(get zone permit, \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\])

Yes.

### md:member(get zone permit, \[get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\])

Yes.

### md:member(get zone permit, \[fly Kortrijk Brugge, quick charge, cross corridor\])

No.

### md:member(get zone permit, \[quick charge, cross corridor\])

No.

### md:member(get zone permit, \[cross corridor\])

No.

### md:in(direct corridor, \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\])

No.

### md:member(direct corridor, \[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\])

No.

### md:member(direct corridor, \[get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\])

No.

### md:member(direct corridor, \[fly Kortrijk Brugge, quick charge, cross corridor\])

No.

### check 1 fails(?U28, ?V28, ?W28, ?X28)

No answers.

### check 1 holds(\[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603)

Yes.

### check 1 holds(\[train Gent Brugge, public coastline\], 2900, 0.018, 0.974025)

Yes.

### check 1 holds(\[fly Gent Brugge, top up, public coastline\], 3100, 0.015, 0.96428475)

Yes.

### check 1 holds(\[fly Gent Brugge, buy permit, public coastline\], 3250, 0.014, 0.941094)

Yes.

### check 1 holds(\[train Gent Brugge, buy permit, public coastline\], 3350, 0.02, 0.9545445)

Yes.

### check 1 holds(\[train Gent Brugge, buy permit, cross corridor\], 3050, 0.018, 0.9594396)

Yes.

### check 1 holds(\[fly Gent Brugge, top up, buy permit, public coastline\], 3550, 0.017, 0.944999055)

Yes.

### check 1 holds(\[fly Gent Brugge, top up, buy permit, cross corridor\], 3250, 0.015, 0.949845204)

Yes.

### check 1 holds(\[fly Gent Brugge, buy permit, top up, public coastline\], 3550, 0.017, 0.944999055)

Yes.

### check 1 holds(\[fly Gent Brugge, buy permit, top up, cross corridor\], 3250, 0.015, 0.949845204)

Yes.

### check 1 holds(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline\], 5000, 0.024, 0.9546419025)

Yes.

### check 1 holds(\[fly Gent Kortrijk, emergency charge, get zone permit, direct corridor\], 3500, 0.02, 0.94356004545)

Yes.

### check 1 holds(\[fly Gent Kortrijk, get zone permit, emergency charge, direct corridor\], 3500, 0.02, 0.94356004545)

Yes.

### check 1 holds(\[fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor\], 5150, 0.024, 0.94034675196)

Yes.

### check 1 holds(\[fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor\], 5150, 0.024, 0.94034675196)

Yes.

### check 1 holds(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline\], 5300, 0.025, 0.9536872605975)

Yes.

### check 1 holds(\[fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor\], 5000, 0.023, 0.958577964498)

Yes.

### plans(17)

Yes.

### arrives(\[fly Gent Brugge, public coastline\], 2800, 0.012, 0.9603)

Yes.
