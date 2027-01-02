# Proof in Logic Markdown

## Answers

### leaves(?tree, ?fruit)

- leaves(repeated, \[plum, plum\])
- leaves(mixed, \[pear, quince, plum\])

## Check results

### walk(?tree, ?steps, (), ?fruit)

- [x] walk(repeated, 5, "\[\]", \[plum, plum\])
- [x] walk(mixed, 5, "\[\]", \[pear, quince, plum\])

## Steps

### question 1(repeated, \[plum, plum\])

Clause 8, line 45:

?tree = repeated, ?fruit = \[plum, plum\]

- leaves(repeated, \[plum, plum\])

### leaves(repeated, \[plum, plum\])

Clause 7, line 39:

?tree = repeated, ?n = 5, ?fruit = \[plum, plum\]

- walk(repeated, 5, "\[\]", \[plum, plum\])

### walk(repeated, 5, "\[\]", \[plum, plum\])

Clause 5, line 27:

?tree = repeated, ?n = 4, ?one = plum, ?later = "\[\]", ?fruit = \[plum\], ?next = 5, `Joined0` = \[plum, plum\]

- walk(repeated, 4, \[\[leaf, plum\]\], \[plum\])
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 100
- \[plum, plum\] = (...\[plum\], plum)

### walk(repeated, 4, \[\[leaf, plum\]\], \[plum\])

Clause 5, line 27:

?tree = repeated, ?n = 3, ?one = plum, ?later = \[\[leaf, plum\]\], ?fruit = "\[\]", ?next = 4, `Joined0` = \[plum\]

- walk(repeated, 3, \[\[leaf, plum\], \[leaf, plum\]\], "\[\]")
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 100
- \[plum\] = (..."\[\]", plum)

### walk(repeated, 3, \[\[leaf, plum\], \[leaf, plum\]\], "\[\]")

Clause 4, line 21:

?tree = repeated, ?n = 2, ?left = \[leaf, plum\], ?right = \[leaf, plum\], ?later = "\[\]", ?fruit = "\[\]", ?next = 3

- walk(repeated, 2, \[\[fork, \[leaf, plum\], \[leaf, plum\]\]\], "\[\]")
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 100

### walk(repeated, 2, \[\[fork, \[leaf, plum\], \[leaf, plum\]\]\], "\[\]")

Clause 6, line 33:

?tree = repeated, ?n = 1, ?later = \[\[fork, \[leaf, plum\], \[leaf, plum\]\]\], ?fruit = "\[\]", ?next = 2

- walk(repeated, 1, \[\[empty\], \[fork, \[leaf, plum\], \[leaf, plum\]\]\], "\[\]")
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 100

### walk(repeated, 1, \[\[empty\], \[fork, \[leaf, plum\], \[leaf, plum\]\]\], "\[\]")

Clause 4, line 21:

?tree = repeated, ?n = 0, ?left = \[empty\], ?right = \[fork, \[leaf, plum\], \[leaf, plum\]\], ?later = "\[\]", ?fruit = "\[\]", ?next = 1

- walk(repeated, 0, \[\[fork, \[empty\], \[fork, \[leaf, plum\], \[leaf, plum\]\]\]\], "\[\]")
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 100

### walk(repeated, 0, \[\[fork, \[empty\], \[fork, \[leaf, plum\], \[leaf, plum\]\]\]\], "\[\]")

Clause 3, line 17:

?tree = repeated, ?whole = \[fork, \[empty\], \[fork, \[leaf, plum\], \[leaf, plum\]\]\]

- tree(repeated, \[fork, \[empty\], \[fork, \[leaf, plum\], \[leaf, plum\]\]\])

### question 1(mixed, \[pear, quince, plum\])

Clause 8, line 45:

?tree = mixed, ?fruit = \[pear, quince, plum\]

- leaves(mixed, \[pear, quince, plum\])

### leaves(mixed, \[pear, quince, plum\])

Clause 7, line 39:

?tree = mixed, ?n = 5, ?fruit = \[pear, quince, plum\]

- walk(mixed, 5, "\[\]", \[pear, quince, plum\])

### walk(mixed, 5, "\[\]", \[pear, quince, plum\])

Clause 5, line 27:

?tree = mixed, ?n = 4, ?one = plum, ?later = "\[\]", ?fruit = \[pear, quince\], ?next = 5, `Joined0` = \[pear, quince, plum\]

- walk(mixed, 4, \[\[leaf, plum\]\], \[pear, quince\])
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 100
- \[pear, quince, plum\] = (...\[pear, quince\], plum)

### walk(mixed, 4, \[\[leaf, plum\]\], \[pear, quince\])

Clause 5, line 27:

?tree = mixed, ?n = 3, ?one = quince, ?later = \[\[leaf, plum\]\], ?fruit = \[pear\], ?next = 4, `Joined0` = \[pear, quince\]

- walk(mixed, 3, \[\[leaf, quince\], \[leaf, plum\]\], \[pear\])
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 100
- \[pear, quince\] = (...\[pear\], quince)

### walk(mixed, 3, \[\[leaf, quince\], \[leaf, plum\]\], \[pear\])

Clause 5, line 27:

?tree = mixed, ?n = 2, ?one = pear, ?later = \[\[leaf, quince\], \[leaf, plum\]\], ?fruit = "\[\]", ?next = 3, `Joined0` = \[pear\]

- walk(mixed, 2, \[\[leaf, pear\], \[leaf, quince\], \[leaf, plum\]\], "\[\]")
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 100
- \[pear\] = (..."\[\]", pear)

### walk(mixed, 2, \[\[leaf, pear\], \[leaf, quince\], \[leaf, plum\]\], "\[\]")

Clause 4, line 21:

?tree = mixed, ?n = 1, ?left = \[leaf, pear\], ?right = \[leaf, quince\], ?later = \[\[leaf, plum\]\], ?fruit = "\[\]", ?next = 2

- walk(mixed, 1, \[\[fork, \[leaf, pear\], \[leaf, quince\]\], \[leaf, plum\]\], "\[\]")
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 100

### walk(mixed, 1, \[\[fork, \[leaf, pear\], \[leaf, quince\]\], \[leaf, plum\]\], "\[\]")

Clause 4, line 21:

?tree = mixed, ?n = 0, ?left = \[fork, \[leaf, pear\], \[leaf, quince\]\], ?right = \[leaf, plum\], ?later = "\[\]", ?fruit = "\[\]", ?next = 1

- walk(mixed, 0, \[\[fork, \[fork, \[leaf, pear\], \[leaf, quince\]\], \[leaf, plum\]\]\], "\[\]")
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 100

### walk(mixed, 0, \[\[fork, \[fork, \[leaf, pear\], \[leaf, quince\]\], \[leaf, plum\]\]\], "\[\]")

Clause 3, line 17:

?tree = mixed, ?whole = \[fork, \[fork, \[leaf, pear\], \[leaf, quince\]\], \[leaf, plum\]\]

- tree(mixed, \[fork, \[fork, \[leaf, pear\], \[leaf, quince\]\], \[leaf, plum\]\])

### check 1 holds(repeated, 5, \[plum, plum\])

Clause 10, line 51:

?tree = repeated, ?steps = 5, ?fruit = \[plum, plum\], `Length0` = 2

- walk(repeated, 5, "\[\]", \[plum, plum\])
- leaves(repeated, \[plum, plum\])
- ?steps must be a number
- mod(5, 2) = 1
- 2 = length(\[plum, plum\])
- 2 \<= (5 + 1) / 2

### check 1 holds(mixed, 5, \[pear, quince, plum\])

Clause 10, line 51:

?tree = mixed, ?steps = 5, ?fruit = \[pear, quince, plum\], `Length0` = 3

- walk(mixed, 5, "\[\]", \[pear, quince, plum\])
- leaves(mixed, \[pear, quince, plum\])
- ?steps must be a number
- mod(5, 2) = 1
- 3 = length(\[pear, quince, plum\])
- 3 \<= (5 + 1) / 2

## Derived facts

### question 1(?A, ?B)

- question 1(repeated, \[plum, plum\])
- question 1(mixed, \[pear, quince, plum\])

### leaves(?A, ?B)

- leaves(repeated, \[plum, plum\])
- leaves(mixed, \[pear, quince, plum\])

### walk(?A, ?B, ?C, ?D)

- walk(mixed, 0, \[\[fork, \[fork, \[leaf, pear\], \[leaf, quince\]\], \[leaf, plum\]\]\], "\[\]")
- walk(repeated, 0, \[\[fork, \[empty\], \[fork, \[leaf, plum\], \[leaf, plum\]\]\]\], "\[\]")
- walk(mixed, 1, \[\[fork, \[leaf, pear\], \[leaf, quince\]\], \[leaf, plum\]\], "\[\]")
- walk(repeated, 1, \[\[empty\], \[fork, \[leaf, plum\], \[leaf, plum\]\]\], "\[\]")
- walk(repeated, 2, \[\[fork, \[leaf, plum\], \[leaf, plum\]\]\], "\[\]")
- walk(mixed, 2, \[\[leaf, pear\], \[leaf, quince\], \[leaf, plum\]\], "\[\]")
- walk(repeated, 3, \[\[leaf, plum\], \[leaf, plum\]\], "\[\]")
- walk(mixed, 3, \[\[leaf, quince\], \[leaf, plum\]\], \[pear\])
- walk(repeated, 4, \[\[leaf, plum\]\], \[plum\])
- walk(mixed, 4, \[\[leaf, plum\]\], \[pear, quince\])
- walk(repeated, 5, "\[\]", \[plum, plum\])
- walk(mixed, 5, "\[\]", \[pear, quince, plum\])

### check 1 holds(?A, ?B, ?C)

- check 1 holds(repeated, 5, \[plum, plum\])
- check 1 holds(mixed, 5, \[pear, quince, plum\])

### check 1 fails(?A, ?B, ?C)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(repeated, \[plum, plum\])
- question 1(mixed, \[pear, quince, plum\])

### leaves(?C, ?D)

- leaves(repeated, \[plum, plum\])
- leaves(mixed, \[pear, quince, plum\])

### walk(?E, ?F, "\[\]", ?G)

- walk(repeated, 5, "\[\]", \[plum, plum\])
- walk(mixed, 5, "\[\]", \[pear, quince, plum\])

### walk(?H, ?I, `[['fork', J, K], ...L]`, ?M)

- walk(mixed, 0, \[\[fork, \[fork, \[leaf, pear\], \[leaf, quince\]\], \[leaf, plum\]\]\], "\[\]")
- walk(repeated, 0, \[\[fork, \[empty\], \[fork, \[leaf, plum\], \[leaf, plum\]\]\]\], "\[\]")
- walk(mixed, 1, \[\[fork, \[leaf, pear\], \[leaf, quince\]\], \[leaf, plum\]\], "\[\]")
- walk(repeated, 2, \[\[fork, \[leaf, plum\], \[leaf, plum\]\]\], "\[\]")

### md:number(0)

Yes.

### md:is(?N, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?O)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:compare(le, 1, 100)

Yes.

### md:order(1, 100, ?P)

- md:order(1, 100, "\<")

### md:srl\_compare(1, 100, ?Q)

- md:srl\_compare(1, 100, "\<")

### md:number(1)

Yes.

### md:is(?N, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?R)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 100)

Yes.

### md:order(2, 100, ?S)

- md:order(2, 100, "\<")

### md:srl\_compare(2, 100, ?T)

- md:srl\_compare(2, 100, "\<")

### md:number(2)

Yes.

### md:is(?N, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?U)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 100)

Yes.

### md:order(3, 100, ?V)

- md:order(3, 100, "\<")

### md:srl\_compare(3, 100, ?W)

- md:srl\_compare(3, 100, "\<")

### walk(?X, ?Y, `[['leaf', Z], ...A1]`, ?B1)

- walk(mixed, 2, \[\[leaf, pear\], \[leaf, quince\], \[leaf, plum\]\], "\[\]")
- walk(repeated, 3, \[\[leaf, plum\], \[leaf, plum\]\], "\[\]")
- walk(mixed, 3, \[\[leaf, quince\], \[leaf, plum\]\], \[pear\])
- walk(repeated, 4, \[\[leaf, plum\]\], \[plum\])
- walk(mixed, 4, \[\[leaf, plum\]\], \[pear, quince\])

### md:join(\[`all([])`, `one('pear')`\], ?C1)

- md:join(\[`all([])`, `one('pear')`\], \[pear\])

### md:list("\[\]")

Yes.

### md:join(\[`one('pear')`\], ?D1)

- md:join(\[`one('pear')`\], \[pear\])

### md:join("\[\]", ?E1)

- md:join("\[\]", "\[\]")

### md:append("\[\]", \[pear\], ?F1)

- md:append("\[\]", \[pear\], \[pear\])

### md:number(3)

Yes.

### md:is(?G1, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?H1)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### md:compare(le, 4, 100)

Yes.

### md:order(4, 100, ?I1)

- md:order(4, 100, "\<")

### md:srl\_compare(4, 100, ?J1)

- md:srl\_compare(4, 100, "\<")

### md:join(\[`all([])`, `one('plum')`\], ?C1)

- md:join(\[`all([])`, `one('plum')`\], \[plum\])

### md:join(\[`one('plum')`\], ?K1)

- md:join(\[`one('plum')`\], \[plum\])

### md:append("\[\]", \[plum\], ?L1)

- md:append("\[\]", \[plum\], \[plum\])

### md:join(\[`all(['pear'])`, `one('quince')`\], ?C1)

- md:join(\[`all(['pear'])`, `one('quince')`\], \[pear, quince\])

### md:list(\[pear\])

Yes.

### md:join(\[`one('quince')`\], ?M1)

- md:join(\[`one('quince')`\], \[quince\])

### md:append(\[pear\], \[quince\], ?N1)

- md:append(\[pear\], \[quince\], \[pear, quince\])

### md:append("\[\]", \[quince\], ?O1)

- md:append("\[\]", \[quince\], \[quince\])

### md:number(4)

Yes.

### md:is(?G1, md:native(`add(4, 1)`, \[4\]))

- md:is(5, md:native(`add(4, 1)`, \[4\]))

### md:eval(md:native(`add(4, 1)`, \[4\]), ?P1)

- md:eval(md:native(`add(4, 1)`, \[4\]), 5)

### md:all\_native(\[4\])

Yes.

### md:compare(le, 5, 100)

Yes.

### md:order(5, 100, ?Q1)

- md:order(5, 100, "\<")

### md:srl\_compare(5, 100, ?R1)

- md:srl\_compare(5, 100, "\<")

### md:join(\[`all(['plum'])`, `one('plum')`\], ?C1)

- md:join(\[`all(['plum'])`, `one('plum')`\], \[plum, plum\])

### md:list(\[plum\])

Yes.

### md:append(\[plum\], \[plum\], ?S1)

- md:append(\[plum\], \[plum\], \[plum, plum\])

### md:join(\[`all(['pear', 'quince'])`, `one('plum')`\], ?C1)

- md:join(\[`all(['pear', 'quince'])`, `one('plum')`\], \[pear, quince, plum\])

### md:list(\[pear, quince\])

Yes.

### md:append(\[pear, quince\], \[plum\], ?T1)

- md:append(\[pear, quince\], \[plum\], \[pear, quince, plum\])

### md:append(\[quince\], \[plum\], ?U1)

- md:append(\[quince\], \[plum\], \[quince, plum\])

### walk(?V1, ?W1, `[['empty'], ...X1]`, ?Y1)

- walk(repeated, 1, \[\[empty\], \[fork, \[leaf, plum\], \[leaf, plum\]\]\], "\[\]")

### check 1 holds(?Z1, ?A2, ?B2)

- check 1 holds(repeated, 5, \[plum, plum\])
- check 1 holds(mixed, 5, \[pear, quince, plum\])

### leaves(repeated, \[plum, plum\])

Yes.

### md:number(5)

Yes.

### md:compare(eq, md:native(`mod(5, 2)`, \[5\]), 1)

Yes.

### md:eval(md:native(`mod(5, 2)`, \[5\]), ?C2)

- md:eval(md:native(`mod(5, 2)`, \[5\]), 1)

### md:all\_native(\[5\])

Yes.

### md:order(1, 1, ?D2)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?E2)

- md:srl\_compare(1, 1, "=")

### md:length(\[plum, plum\], ?F2)

- md:length(\[plum, plum\], 2)

### md:list(\[plum, plum\])

Yes.

### md:compare(le, 2, `div(struct('md:native', add(5, 1), [5]), 2)`)

Yes.

### md:eval(`div(struct('md:native', add(5, 1), [5]), 2)`, ?G2)

- md:eval(`div(struct('md:native', add(5, 1), [5]), 2)`, 3)

### md:eval\_args(\[md:native(`add(5, 1)`, \[5\]), 2\], ?H2)

- md:eval\_args(\[md:native(`add(5, 1)`, \[5\]), 2\], \[6, 2\])

### md:eval(md:native(`add(5, 1)`, \[5\]), ?I2)

- md:eval(md:native(`add(5, 1)`, \[5\]), 6)

### md:apply(div, \[6, 2\], ?J2)

- md:apply(div, \[6, 2\], 3)

### md:calculate(div, \[6, 2\], ?K2)

- md:calculate(div, \[6, 2\], 3)

### md:srl\_calculate(div, `decimal(6, 0)`, `decimal(2, 0)`, `decimal(L2, M2)`)

- md:srl\_calculate(div, `decimal(6, 0)`, `decimal(2, 0)`, `decimal(3, 0)`)

### md:srl\_decimal\_places(1, 3, ?N2)

- md:srl\_decimal\_places(1, 3, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?O2, ?P2)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?Q2, ?R2)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?S2, ?T2)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?U2, ?V2)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 3, 1, 0, 0, ?W2)

- md:srl\_decimal\_precision(1, 3, 1, 0, 0, 0)

### md:srl\_decimal\_round(3, 0, 1, ?X2)

- md:srl\_decimal\_round(3, 0, 1, 3)

### md:srl\_decimal\_round\_(-1, 3, ?Y2)

- md:srl\_decimal\_round\_(-1, 3, 3)

### md:srl\_decimal\_quotient\_sign(6, 2, 3, ?Z2)

- md:srl\_decimal\_quotient\_sign(6, 2, 3, 3)

### md:srl\_float\_operand(`decimal(6, 0)`)

No.

### md:shortest(3, 0, ?A3)

- md:shortest(3, 0, 3)

### md:order(2, 3, ?B3)

- md:order(2, 3, "\<")

### md:srl\_compare(2, 3, ?C3)

- md:srl\_compare(2, 3, "\<")

### leaves(mixed, \[pear, quince, plum\])

Yes.

### md:length(\[pear, quince, plum\], ?F2)

- md:length(\[pear, quince, plum\], 3)

### md:list(\[pear, quince, plum\])

Yes.

### md:compare(le, 3, `div(struct('md:native', add(5, 1), [5]), 2)`)

Yes.

### md:order(3, 3, ?D3)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?E3)

- md:srl\_compare(3, 3, "=")

### check 1 fails(?F3, ?G3, ?H3)

No answers.

### check 1 holds(repeated, 5, \[plum, plum\])

Yes.

### check 1 holds(mixed, 5, \[pear, quince, plum\])

Yes.
