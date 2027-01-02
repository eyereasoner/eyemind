# Proof in Logic Markdown

## Answers

### bread(?where, ?steps, ?left)

- bread(kitchen, \[mill, mix, bake\], 0)

### buys(?steps)

- buys(\[buy flour\])
- buys(\[buy yeast\])

## Check results

### bread(?where, ?steps, ?left)

- [x] bread(kitchen, \[mill, mix, bake\], 0)

### buys(?steps)

- [x] buys(\[buy flour\])
- [x] buys(\[buy yeast\])

## Steps

### question 1(kitchen, \[mill, mix, bake\], 0)

Clause 12, line 64:

?where = kitchen, ?steps = \[mill, mix, bake\], ?left = 0

- bread(kitchen, \[mill, mix, bake\], 0)

### bread(kitchen, \[mill, mix, bake\], 0)

Clause 10, line 52:

?where = kitchen, ?n = 3, ?a = 0, ?b = 0, ?c = 0, ?d = 0, ?e = 0, ?g = 0, ?steps = \[mill, mix, bake\], ?left = 0

- stock(kitchen, 3, \[0, 0, 0, 0, 0, 1, 0\], \[mill, mix, bake\])
- ?a must be a number
- ?b must be a number
- ?c must be a number
- ?d must be a number
- ?e must be a number
- ?g must be a number
- 0 = 0 + 0 + 0 + 0 + 0 + 0

### stock(kitchen, 3, \[0, 0, 0, 0, 0, 1, 0\], \[mill, mix, bake\])

Clause 9, line 30:

?where = kitchen, ?n = 2, ?p = 0, ?q = 0, ?r = 0, ?s = 1, ?t = 1, ?u = 0, ?v = 0, ?done = \[mill, mix\], ?step = bake, ?i = 0, ?j = 0, ?k = 0, ?l = -1, ?m = -1, ?x = 1, ?y = 0, ?most = 5, ?next = 3, ?a = 0, ?b = 0, ?c = 0, ?d = 0, ?e = 0, ?f = 1, ?g = 0, `Joined0` = \[mill, mix, bake\]

- stock(kitchen, 2, \[0, 0, 0, 1, 1, 0, 0\], \[mill, mix\])
- recipe(bake, \[0, 0, 0, -1, -1, 1, 0\])
- limit(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 5
- ?p must be a number
- ?i must be a number
- 0 = 0 + 0
- ?q must be a number
- ?j must be a number
- 0 = 0 + 0
- ?r must be a number
- ?k must be a number
- 0 = 0 + 0
- ?s must be a number
- ?l must be a number
- 0 = 1 + -1
- ?t must be a number
- ?m must be a number
- 0 = 1 + -1
- ?u must be a number
- ?x must be a number
- 1 = 0 + 1
- ?v must be a number
- ?y must be a number
- 0 = 0 + 0
- 0 \>= 0
- 0 \>= 0
- 0 \>= 0
- 0 \>= 0
- 0 \>= 0
- 1 \>= 0
- 0 \>= 0
- \[mill, mix, bake\] = (...\[mill, mix\], bake)

### stock(kitchen, 2, \[0, 0, 0, 1, 1, 0, 0\], \[mill, mix\])

Clause 9, line 30:

?where = kitchen, ?n = 1, ?p = 0, ?q = 1, ?r = 1, ?s = 0, ?t = 1, ?u = 0, ?v = 0, ?done = \[mill\], ?step = mix, ?i = 0, ?j = -1, ?k = -1, ?l = 1, ?m = 0, ?x = 0, ?y = 0, ?most = 5, ?next = 2, ?a = 0, ?b = 0, ?c = 0, ?d = 1, ?e = 1, ?f = 0, ?g = 0, `Joined0` = \[mill, mix\]

- stock(kitchen, 1, \[0, 1, 1, 0, 1, 0, 0\], \[mill\])
- recipe(mix, \[0, -1, -1, 1, 0, 0, 0\])
- limit(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 5
- ?p must be a number
- ?i must be a number
- 0 = 0 + 0
- ?q must be a number
- ?j must be a number
- 0 = 1 + -1
- ?r must be a number
- ?k must be a number
- 0 = 1 + -1
- ?s must be a number
- ?l must be a number
- 1 = 0 + 1
- ?t must be a number
- ?m must be a number
- 1 = 1 + 0
- ?u must be a number
- ?x must be a number
- 0 = 0 + 0
- ?v must be a number
- ?y must be a number
- 0 = 0 + 0
- 0 \>= 0
- 0 \>= 0
- 0 \>= 0
- 1 \>= 0
- 1 \>= 0
- 0 \>= 0
- 0 \>= 0
- \[mill, mix\] = (...\[mill\], mix)

### stock(kitchen, 1, \[0, 1, 1, 0, 1, 0, 0\], \[mill\])

Clause 9, line 30:

?where = kitchen, ?n = 0, ?p = 1, ?q = 0, ?r = 1, ?s = 0, ?t = 1, ?u = 0, ?v = 0, ?done = "\[\]", ?step = mill, ?i = -1, ?j = 1, ?k = 0, ?l = 0, ?m = 0, ?x = 0, ?y = 0, ?most = 5, ?next = 1, ?a = 0, ?b = 1, ?c = 1, ?d = 0, ?e = 1, ?f = 0, ?g = 0, `Joined0` = \[mill\]

- stock(kitchen, 0, \[1, 0, 1, 0, 1, 0, 0\], "\[\]")
- recipe(mill, \[-1, 1, 0, 0, 0, 0, 0\])
- limit(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 5
- ?p must be a number
- ?i must be a number
- 0 = 1 + -1
- ?q must be a number
- ?j must be a number
- 1 = 0 + 1
- ?r must be a number
- ?k must be a number
- 1 = 1 + 0
- ?s must be a number
- ?l must be a number
- 0 = 0 + 0
- ?t must be a number
- ?m must be a number
- 1 = 1 + 0
- ?u must be a number
- ?x must be a number
- 0 = 0 + 0
- ?v must be a number
- ?y must be a number
- 0 = 0 + 0
- 0 \>= 0
- 1 \>= 0
- 1 \>= 0
- 0 \>= 0
- 1 \>= 0
- 0 \>= 0
- 0 \>= 0
- \[mill\] = (..."\[\]", mill)

### stock(kitchen, 0, \[1, 0, 1, 0, 1, 0, 0\], "\[\]")

Clause 1, line 13.

### stock(wallet, 1, \[0, 1, 0, 0, 0, 0, 0\], \[buy flour\])

Clause 9, line 30:

?where = wallet, ?n = 0, ?p = 0, ?q = 0, ?r = 0, ?s = 0, ?t = 0, ?u = 0, ?v = 1, ?done = "\[\]", ?step = buy flour, ?i = 0, ?j = 1, ?k = 0, ?l = 0, ?m = 0, ?x = 0, ?y = -1, ?most = 5, ?next = 1, ?a = 0, ?b = 1, ?c = 0, ?d = 0, ?e = 0, ?f = 0, ?g = 0, `Joined0` = \[buy flour\]

- stock(wallet, 0, \[0, 0, 0, 0, 0, 0, 1\], "\[\]")
- recipe(buy flour, \[0, 1, 0, 0, 0, 0, -1\])
- limit(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 5
- ?p must be a number
- ?i must be a number
- 0 = 0 + 0
- ?q must be a number
- ?j must be a number
- 1 = 0 + 1
- ?r must be a number
- ?k must be a number
- 0 = 0 + 0
- ?s must be a number
- ?l must be a number
- 0 = 0 + 0
- ?t must be a number
- ?m must be a number
- 0 = 0 + 0
- ?u must be a number
- ?x must be a number
- 0 = 0 + 0
- ?v must be a number
- ?y must be a number
- 0 = 1 + -1
- 0 \>= 0
- 1 \>= 0
- 0 \>= 0
- 0 \>= 0
- 0 \>= 0
- 0 \>= 0
- 0 \>= 0
- \[buy flour\] = (..."\[\]", buy flour)

### stock(wallet, 0, \[0, 0, 0, 0, 0, 0, 1\], "\[\]")

Clause 2, line 14.

### stock(wallet, 1, \[0, 0, 1, 0, 0, 0, 0\], \[buy yeast\])

Clause 9, line 30:

?where = wallet, ?n = 0, ?p = 0, ?q = 0, ?r = 0, ?s = 0, ?t = 0, ?u = 0, ?v = 1, ?done = "\[\]", ?step = buy yeast, ?i = 0, ?j = 0, ?k = 1, ?l = 0, ?m = 0, ?x = 0, ?y = -1, ?most = 5, ?next = 1, ?a = 0, ?b = 0, ?c = 1, ?d = 0, ?e = 0, ?f = 0, ?g = 0, `Joined0` = \[buy yeast\]

- stock(wallet, 0, \[0, 0, 0, 0, 0, 0, 1\], "\[\]")
- recipe(buy yeast, \[0, 0, 1, 0, 0, 0, -1\])
- limit(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 5
- ?p must be a number
- ?i must be a number
- 0 = 0 + 0
- ?q must be a number
- ?j must be a number
- 0 = 0 + 0
- ?r must be a number
- ?k must be a number
- 1 = 0 + 1
- ?s must be a number
- ?l must be a number
- 0 = 0 + 0
- ?t must be a number
- ?m must be a number
- 0 = 0 + 0
- ?u must be a number
- ?x must be a number
- 0 = 0 + 0
- ?v must be a number
- ?y must be a number
- 0 = 1 + -1
- 0 \>= 0
- 0 \>= 0
- 1 \>= 0
- 0 \>= 0
- 0 \>= 0
- 0 \>= 0
- 0 \>= 0
- \[buy yeast\] = (..."\[\]", buy yeast)

### question 2(\[buy flour\])

Clause 14, line 65:

?steps = \[buy flour\]

- buys(\[buy flour\])

### buys(\[buy flour\])

Clause 11, line 57:

?n = 1, ?things = \[0, 1, 0, 0, 0, 0, 0\], ?steps = \[buy flour\]

- stock(wallet, 1, \[0, 1, 0, 0, 0, 0, 0\], \[buy flour\])
- ?n must be a number or a date
- 1 \> 0

### question 2(\[buy yeast\])

Clause 14, line 65:

?steps = \[buy yeast\]

- buys(\[buy yeast\])

### buys(\[buy yeast\])

Clause 11, line 57:

?n = 1, ?things = \[0, 0, 1, 0, 0, 0, 0\], ?steps = \[buy yeast\]

- stock(wallet, 1, \[0, 0, 1, 0, 0, 0, 0\], \[buy yeast\])
- ?n must be a number or a date
- 1 \> 0

### check 1 holds(kitchen, \[mill, mix, bake\], 0)

Clause 16, line 71:

?where = kitchen, ?steps = \[mill, mix, bake\], ?left = 0, ?things = \[1, 0, 1, 0, 1, 0, 0\], `Length0` = 3

- bread(kitchen, \[mill, mix, bake\], 0)
- stock(kitchen, 0, \[1, 0, 1, 0, 1, 0, 0\], "\[\]")
- 0 = 0
- 3 = length(\[mill, mix, bake\])
- 3 = 3

### check 2 holds(\[buy flour\])

Clause 20, line 79:

?steps = \[buy flour\], ?things = \[0, 1, 0, 0, 0, 0, 0\], `Length0` = 1

- buys(\[buy flour\])
- stock(wallet, 1, \[0, 1, 0, 0, 0, 0, 0\], \[buy flour\])
- 1 = length(\[buy flour\])
- 1 = 1

### check 2 holds(\[buy yeast\])

Clause 20, line 79:

?steps = \[buy yeast\], ?things = \[0, 0, 1, 0, 0, 0, 0\], `Length0` = 1

- buys(\[buy yeast\])
- stock(wallet, 1, \[0, 0, 1, 0, 0, 0, 0\], \[buy yeast\])
- 1 = length(\[buy yeast\])
- 1 = 1

## Derived facts

### question 1(?A, ?B, ?C)

- question 1(kitchen, \[mill, mix, bake\], 0)

### bread(?A, ?B, ?C)

- bread(kitchen, \[mill, mix, bake\], 0)

### stock(?A, ?B, ?C, ?D)

- stock(kitchen, 1, \[0, 1, 1, 0, 1, 0, 0\], \[mill\])
- stock(wallet, 1, \[0, 1, 0, 0, 0, 0, 0\], \[buy flour\])
- stock(wallet, 1, \[0, 0, 1, 0, 0, 0, 0\], \[buy yeast\])
- stock(kitchen, 2, \[0, 0, 0, 1, 1, 0, 0\], \[mill, mix\])
- stock(kitchen, 3, \[0, 0, 0, 0, 0, 1, 0\], \[mill, mix, bake\])

### question 2(?A)

- question 2(\[buy flour\])
- question 2(\[buy yeast\])

### buys(?A)

- buys(\[buy flour\])
- buys(\[buy yeast\])

### check 1 holds(?A, ?B, ?C)

- check 1 holds(kitchen, \[mill, mix, bake\], 0)

### check 1 fails(?A, ?B, ?C)

No answers.

### check 2 holds(?A)

- check 2 holds(\[buy flour\])
- check 2 holds(\[buy yeast\])

### check 2 fails(?A)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(kitchen, \[mill, mix, bake\], 0)

### bread(?D, ?E, ?F)

- bread(kitchen, \[mill, mix, bake\], 0)

### stock(?G, ?H, \[?I, ?J, ?K, ?L, ?M, 1, ?N\], ?O)

- stock(kitchen, 3, \[0, 0, 0, 0, 0, 1, 0\], \[mill, mix, bake\])

### stock(?P, ?Q, \[?R, ?S, ?T, ?U, ?V, ?W, ?X\], ?Y)

- stock(kitchen, 1, \[0, 1, 1, 0, 1, 0, 0\], \[mill\])
- stock(wallet, 1, \[0, 1, 0, 0, 0, 0, 0\], \[buy flour\])
- stock(wallet, 1, \[0, 0, 1, 0, 0, 0, 0\], \[buy yeast\])
- stock(kitchen, 2, \[0, 0, 0, 1, 1, 0, 0\], \[mill, mix\])
- stock(kitchen, 3, \[0, 0, 0, 0, 0, 1, 0\], \[mill, mix, bake\])
- stock(kitchen, 0, \[1, 0, 1, 0, 1, 0, 0\], "\[\]")
- stock(wallet, 0, \[0, 0, 0, 0, 0, 0, 1\], "\[\]")

### md:join(\[`all(['mill'])`, `one('mix')`\], ?Z)

- md:join(\[`all(['mill'])`, `one('mix')`\], \[mill, mix\])

### md:list(\[mill\])

Yes.

### md:join(\[`one('mix')`\], ?A1)

- md:join(\[`one('mix')`\], \[mix\])

### md:join("\[\]", ?B1)

- md:join("\[\]", "\[\]")

### md:append(\[mill\], \[mix\], ?C1)

- md:append(\[mill\], \[mix\], \[mill, mix\])

### md:append("\[\]", \[mix\], ?D1)

- md:append("\[\]", \[mix\], \[mix\])

### md:join(\[`all(['mill', 'mix'])`, `one('bake')`\], ?Z)

- md:join(\[`all(['mill', 'mix'])`, `one('bake')`\], \[mill, mix, bake\])

### md:list(\[mill, mix\])

Yes.

### md:join(\[`one('bake')`\], ?E1)

- md:join(\[`one('bake')`\], \[bake\])

### md:append(\[mill, mix\], \[bake\], ?F1)

- md:append(\[mill, mix\], \[bake\], \[mill, mix, bake\])

### md:append(\[mix\], \[bake\], ?G1)

- md:append(\[mix\], \[bake\], \[mix, bake\])

### md:append("\[\]", \[bake\], ?H1)

- md:append("\[\]", \[bake\], \[bake\])

### md:join(\[`all([])`, `one('mill')`\], ?Z)

- md:join(\[`all([])`, `one('mill')`\], \[mill\])

### md:list("\[\]")

Yes.

### md:join(\[`one('mill')`\], ?I1)

- md:join(\[`one('mill')`\], \[mill\])

### md:append("\[\]", \[mill\], ?J1)

- md:append("\[\]", \[mill\], \[mill\])

### md:join(\[`all([])`, `one('buy flour')`\], ?Z)

- md:join(\[`all([])`, `one('buy flour')`\], \[buy flour\])

### md:join(\[`one('buy flour')`\], ?K1)

- md:join(\[`one('buy flour')`\], \[buy flour\])

### md:append("\[\]", \[buy flour\], ?L1)

- md:append("\[\]", \[buy flour\], \[buy flour\])

### md:join(\[`all([])`, `one('buy yeast')`\], ?Z)

- md:join(\[`all([])`, `one('buy yeast')`\], \[buy yeast\])

### md:join(\[`one('buy yeast')`\], ?M1)

- md:join(\[`one('buy yeast')`\], \[buy yeast\])

### md:append("\[\]", \[buy yeast\], ?N1)

- md:append("\[\]", \[buy yeast\], \[buy yeast\])

### question 2(?O1)

- question 2(\[buy flour\])
- question 2(\[buy yeast\])

### buys(?P1)

- buys(\[buy flour\])
- buys(\[buy yeast\])

### stock(wallet, ?Q1, ?R1, ?S1)

- stock(wallet, 1, \[0, 1, 0, 0, 0, 0, 0\], \[buy flour\])
- stock(wallet, 1, \[0, 0, 1, 0, 0, 0, 0\], \[buy yeast\])
- stock(wallet, 0, \[0, 0, 0, 0, 0, 0, 1\], "\[\]")

### check 1 holds(?T1, ?U1, ?V1)

- check 1 holds(kitchen, \[mill, mix, bake\], 0)

### stock(kitchen, 0, ?W1, "\[\]")

- stock(kitchen, 0, \[1, 0, 1, 0, 1, 0, 0\], "\[\]")

### md:length(\[mill, mix, bake\], ?X1)

- md:length(\[mill, mix, bake\], 3)

### md:list(\[mill, mix, bake\])

Yes.

### check 1 fails(?Y1, ?Z1, ?A2)

No answers.

### check 1 holds(kitchen, \[mill, mix, bake\], 0)

Yes.

### check 2 holds(?B2)

- check 2 holds(\[buy flour\])
- check 2 holds(\[buy yeast\])

### stock(wallet, 1, ?C2, \[buy flour\])

- stock(wallet, 1, \[0, 1, 0, 0, 0, 0, 0\], \[buy flour\])

### md:length(\[buy flour\], ?D2)

- md:length(\[buy flour\], 1)

### md:list(\[buy flour\])

Yes.

### stock(wallet, 1, ?C2, \[buy yeast\])

- stock(wallet, 1, \[0, 0, 1, 0, 0, 0, 0\], \[buy yeast\])

### md:length(\[buy yeast\], ?D2)

- md:length(\[buy yeast\], 1)

### md:list(\[buy yeast\])

Yes.

### check 2 fails(?E2)

No answers.

### check 2 holds(\[buy flour\])

Yes.

### check 2 holds(\[buy yeast\])

Yes.

### bread(kitchen, \[mill, mix, bake\], 0)

Yes.

### buys(\[buy flour\])

Yes.

### buys(\[buy flour, buy yeast\])

No.

### stock(kitchen, 2, \[1, 0, 0, 1, 1, 0, 0\], \[mill, mix\])

No.
