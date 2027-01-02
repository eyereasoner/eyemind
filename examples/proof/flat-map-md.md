# Proof in Logic Markdown

## Answers

### all\_values(?name, ?values)

- all\_values(nobody, "\[\]")
- all\_values(other property, "\[\]")
- all\_values(three, \[o1, o2, o3, o4\])

## Check results

### all\_values(?name, ?values)

- [x] all\_values(nobody, "\[\]")
- [x] all\_values(other property, "\[\]")
- [x] all\_values(three, \[o1, o2, o3, o4\])

## Steps

### question 1(nobody, "\[\]")

Clause 14, line 64:

?name = nobody, ?values = "\[\]"

- all\_values(nobody, "\[\]")

### all\_values(nobody, "\[\]")

Clause 12, line 50:

?n = 1, ?name = nobody, ?property = p1, ?values = "\[\]"

- basket(1, nobody, "\[\]", p1, "\[\]")

### basket(1, nobody, "\[\]", p1, "\[\]")

Clause 11, line 43:

?n = 0, ?name = nobody, ?subject = missing, ?rest = "\[\]", ?property = p1, ?values = "\[\]", ?more = "\[\]", ?next = 1, `Joined0` = "\[\]"

- basket(0, nobody, \[missing\], p1, "\[\]")
- drawer(missing, p1, "\[\]")
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 100
- "\[\]" = (..."\[\]", ..."\[\]")

### basket(0, nobody, \[missing\], p1, "\[\]")

Clause 10, line 39:

?name = nobody, ?subjects = \[missing\], ?property = p1

- asked(nobody, \[missing\], p1)

### drawer(missing, p1, "\[\]")

Clause 9, line 32:

?subject = missing, ?property = p1, ?value = ?A, `List0` = "\[\]", ?values = "\[\]"

- wanted(missing, p1)
- every ?A for has(missing, p1, ?A): \[\]
- "\[\]" = list(\[\])

### wanted(missing, p1)

Clause 8, line 25:

?name = nobody, ?subjects = \[missing\], ?property = p1, ?subject = missing

- asked(nobody, \[missing\], p1)
- missing in \[missing\]

### question 1(other property, "\[\]")

Clause 14, line 64:

?name = other property, ?values = "\[\]"

- all\_values(other property, "\[\]")

### all\_values(other property, "\[\]")

Clause 12, line 50:

?n = 1, ?name = other property, ?property = p2, ?values = "\[\]"

- basket(1, other property, "\[\]", p2, "\[\]")

### basket(1, other property, "\[\]", p2, "\[\]")

Clause 11, line 43:

?n = 0, ?name = other property, ?subject = s1, ?rest = "\[\]", ?property = p2, ?values = "\[\]", ?more = "\[\]", ?next = 1, `Joined0` = "\[\]"

- basket(0, other property, \[s1\], p2, "\[\]")
- drawer(s1, p2, "\[\]")
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 100
- "\[\]" = (..."\[\]", ..."\[\]")

### basket(0, other property, \[s1\], p2, "\[\]")

Clause 10, line 39:

?name = other property, ?subjects = \[s1\], ?property = p2

- asked(other property, \[s1\], p2)

### drawer(s1, p2, "\[\]")

Clause 9, line 32:

?subject = s1, ?property = p2, ?value = ?A, `List0` = "\[\]", ?values = "\[\]"

- wanted(s1, p2)
- every ?A for has(s1, p2, ?A): \[\]
- "\[\]" = list(\[\])

### wanted(s1, p2)

Clause 8, line 25:

?name = other property, ?subjects = \[s1\], ?property = p2, ?subject = s1

- asked(other property, \[s1\], p2)
- s1 in \[s1\]

### question 1(three, \[o1, o2, o3, o4\])

Clause 14, line 64:

?name = three, ?values = \[o1, o2, o3, o4\]

- all\_values(three, \[o1, o2, o3, o4\])

### all\_values(three, \[o1, o2, o3, o4\])

Clause 12, line 50:

?n = 3, ?name = three, ?property = p1, ?values = \[o1, o2, o3, o4\]

- basket(3, three, "\[\]", p1, \[o1, o2, o3, o4\])

### basket(3, three, "\[\]", p1, \[o1, o2, o3, o4\])

Clause 11, line 43:

?n = 2, ?name = three, ?subject = s3, ?rest = "\[\]", ?property = p1, ?values = \[o1, o2\], ?more = \[o3, o4\], ?next = 3, `Joined0` = \[o1, o2, o3, o4\]

- basket(2, three, \[s3\], p1, \[o1, o2\])
- drawer(s3, p1, \[o3, o4\])
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 100
- \[o1, o2, o3, o4\] = (...\[o1, o2\], ...\[o3, o4\])

### basket(2, three, \[s3\], p1, \[o1, o2\])

Clause 11, line 43:

?n = 1, ?name = three, ?subject = s2, ?rest = \[s3\], ?property = p1, ?values = \[o1\], ?more = \[o2\], ?next = 2, `Joined0` = \[o1, o2\]

- basket(1, three, \[s2, s3\], p1, \[o1\])
- drawer(s2, p1, \[o2\])
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 100
- \[o1, o2\] = (...\[o1\], ...\[o2\])

### basket(1, three, \[s2, s3\], p1, \[o1\])

Clause 11, line 43:

?n = 0, ?name = three, ?subject = s1, ?rest = \[s2, s3\], ?property = p1, ?values = "\[\]", ?more = \[o1\], ?next = 1, `Joined0` = \[o1\]

- basket(0, three, \[s1, s2, s3\], p1, "\[\]")
- drawer(s1, p1, \[o1\])
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 100
- \[o1\] = (..."\[\]", ...\[o1\])

### basket(0, three, \[s1, s2, s3\], p1, "\[\]")

Clause 10, line 39:

?name = three, ?subjects = \[s1, s2, s3\], ?property = p1

- asked(three, \[s1, s2, s3\], p1)

### drawer(s1, p1, \[o1\])

Clause 9, line 32:

?subject = s1, ?property = p1, ?value = ?A, `List0` = \[o1\], ?values = \[o1\]

- wanted(s1, p1)
- every ?A for has(s1, p1, ?A): \[o1\]
- \[o1\] = list(\[o1\])

### wanted(s1, p1)

Clause 8, line 25:

?name = three, ?subjects = \[s1, s2, s3\], ?property = p1, ?subject = s1

- asked(three, \[s1, s2, s3\], p1)
- s1 in \[s1, s2, s3\]

### drawer(s2, p1, \[o2\])

Clause 9, line 32:

?subject = s2, ?property = p1, ?value = ?A, `List0` = \[o2\], ?values = \[o2\]

- wanted(s2, p1)
- every ?A for has(s2, p1, ?A): \[o2\]
- \[o2\] = list(\[o2\])

### wanted(s2, p1)

Clause 8, line 25:

?name = three, ?subjects = \[s1, s2, s3\], ?property = p1, ?subject = s2

- asked(three, \[s1, s2, s3\], p1)
- s2 in \[s1, s2, s3\]

### drawer(s3, p1, \[o3, o4\])

Clause 9, line 32:

?subject = s3, ?property = p1, ?value = ?A, `List0` = \[o3, o4\], ?values = \[o3, o4\]

- wanted(s3, p1)
- every ?A for has(s3, p1, ?A): \[o3, o4\]
- \[o3, o4\] = list(\[o3, o4\])

### wanted(s3, p1)

Clause 8, line 25:

?name = three, ?subjects = \[s1, s2, s3\], ?property = p1, ?subject = s3

- asked(three, \[s1, s2, s3\], p1)
- s3 in \[s1, s2, s3\]

### check 1 holds(nobody, "\[\]")

Clause 16, line 70:

?name = nobody, ?values = "\[\]", ?subject = ?B, ?value = ?C, `List0` = "\[\]", `Length0` = 0

- all\_values(nobody, "\[\]")
- every \[?B, ?C\] for content(nobody, ?B, ?C): \[\]
- 0 = count(\[\])
- 0 = length("\[\]")

### check 1 holds(other property, "\[\]")

Clause 16, line 70:

?name = other property, ?values = "\[\]", ?subject = ?B, ?value = ?C, `List0` = "\[\]", `Length0` = 0

- all\_values(other property, "\[\]")
- every \[?B, ?C\] for content(other property, ?B, ?C): \[\]
- 0 = count(\[\])
- 0 = length("\[\]")

### check 1 holds(three, \[o1, o2, o3, o4\])

Clause 16, line 70:

?name = three, ?values = \[o1, o2, o3, o4\], ?subject = ?D, ?value = ?E, `List0` = \[\[s1, o1\], \[s2, o2\], \[s3, o3\], \[s3, o4\]\], `Length0` = 4

- all\_values(three, \[o1, o2, o3, o4\])
- every \[?D, ?E\] for content(three, ?D, ?E): \[\[s1, o1\], \[s2, o2\], \[s3, o3\], \[s3, o4\]\]
- 4 = count(\[\[s1, o1\], \[s2, o2\], \[s3, o3\], \[s3, o4\]\])
- 4 = length(\[o1, o2, o3, o4\])

### content(three, s1, o1)

Clause 13, line 56:

?name = three, ?subjects = \[s1, s2, s3\], ?property = p1, ?subject = s1, ?value = o1

- asked(three, \[s1, s2, s3\], p1)
- has(s1, p1, o1)
- s1 in \[s1, s2, s3\]

### content(three, s2, o2)

Clause 13, line 56:

?name = three, ?subjects = \[s1, s2, s3\], ?property = p1, ?subject = s2, ?value = o2

- asked(three, \[s1, s2, s3\], p1)
- has(s2, p1, o2)
- s2 in \[s1, s2, s3\]

### content(three, s3, o3)

Clause 13, line 56:

?name = three, ?subjects = \[s1, s2, s3\], ?property = p1, ?subject = s3, ?value = o3

- asked(three, \[s1, s2, s3\], p1)
- has(s3, p1, o3)
- s3 in \[s1, s2, s3\]

### content(three, s3, o4)

Clause 13, line 56:

?name = three, ?subjects = \[s1, s2, s3\], ?property = p1, ?subject = s3, ?value = o4

- asked(three, \[s1, s2, s3\], p1)
- has(s3, p1, o4)
- s3 in \[s1, s2, s3\]

## Derived facts

### question 1(?F, ?G)

- question 1(nobody, "\[\]")
- question 1(other property, "\[\]")
- question 1(three, \[o1, o2, o3, o4\])

### all\_values(?F, ?G)

- all\_values(nobody, "\[\]")
- all\_values(other property, "\[\]")
- all\_values(three, \[o1, o2, o3, o4\])

### basket(?F, ?G, ?H, ?I, ?J)

- basket(0, three, \[s1, s2, s3\], p1, "\[\]")
- basket(0, nobody, \[missing\], p1, "\[\]")
- basket(0, other property, \[s1\], p2, "\[\]")
- basket(1, three, \[s2, s3\], p1, \[o1\])
- basket(1, nobody, "\[\]", p1, "\[\]")
- basket(1, other property, "\[\]", p2, "\[\]")
- basket(2, three, \[s3\], p1, \[o1, o2\])
- basket(3, three, "\[\]", p1, \[o1, o2, o3, o4\])

### drawer(?F, ?G, ?H)

- drawer(s1, p1, \[o1\])
- drawer(s2, p1, \[o2\])
- drawer(s3, p1, \[o3, o4\])
- drawer(missing, p1, "\[\]")
- drawer(s1, p2, "\[\]")

### wanted(?F, ?G)

- wanted(s1, p1)
- wanted(s2, p1)
- wanted(s3, p1)
- wanted(missing, p1)
- wanted(s1, p2)

### check 1 holds(?F, ?G)

- check 1 holds(nobody, "\[\]")
- check 1 holds(other property, "\[\]")
- check 1 holds(three, \[o1, o2, o3, o4\])

### content(?F, ?G, ?H)

- content(three, s1, o1)
- content(three, s2, o2)
- content(three, s3, o3)
- content(three, s3, o4)

### check 1 fails(?F, ?G)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(nobody, "\[\]")
- question 1(other property, "\[\]")
- question 1(three, \[o1, o2, o3, o4\])

### all\_values(?C, ?D)

- all\_values(nobody, "\[\]")
- all\_values(other property, "\[\]")
- all\_values(three, \[o1, o2, o3, o4\])

### basket(?E, ?F, "\[\]", ?G, ?H)

- basket(1, nobody, "\[\]", p1, "\[\]")
- basket(1, other property, "\[\]", p2, "\[\]")
- basket(3, three, "\[\]", p1, \[o1, o2, o3, o4\])

### basket(?I, ?J, `[K, ...L]`, ?M, ?N)

- basket(0, three, \[s1, s2, s3\], p1, "\[\]")
- basket(0, nobody, \[missing\], p1, "\[\]")
- basket(0, other property, \[s1\], p2, "\[\]")
- basket(1, three, \[s2, s3\], p1, \[o1\])
- basket(2, three, \[s3\], p1, \[o1, o2\])

### drawer(s1, p1, ?O)

- drawer(s1, p1, \[o1\])

### md:join(\[`all([])`, `all(['o1'])`\], ?P)

- md:join(\[`all([])`, `all(['o1'])`\], \[o1\])

### md:list("\[\]")

Yes.

### md:join(\[`all(['o1'])`\], ?Q)

- md:join(\[`all(['o1'])`\], \[o1\])

### md:list(\[o1\])

Yes.

### md:join("\[\]", ?R)

- md:join("\[\]", "\[\]")

### md:append(\[o1\], "\[\]", ?S)

- md:append(\[o1\], "\[\]", \[o1\])

### md:append("\[\]", "\[\]", ?T)

- md:append("\[\]", "\[\]", "\[\]")

### md:append("\[\]", \[o1\], ?U)

- md:append("\[\]", \[o1\], \[o1\])

### drawer(missing, p1, ?O)

- drawer(missing, p1, "\[\]")

### md:join(\[`all([])`, `all([])`\], ?P)

- md:join(\[`all([])`, `all([])`\], "\[\]")

### md:join(\[`all([])`\], ?V)

- md:join(\[`all([])`\], "\[\]")

### drawer(s1, p2, ?O)

- drawer(s1, p2, "\[\]")

### drawer(s2, p1, ?O)

- drawer(s2, p1, \[o2\])

### md:join(\[`all(['o1'])`, `all(['o2'])`\], ?P)

- md:join(\[`all(['o1'])`, `all(['o2'])`\], \[o1, o2\])

### md:join(\[`all(['o2'])`\], ?W)

- md:join(\[`all(['o2'])`\], \[o2\])

### md:list(\[o2\])

Yes.

### md:append(\[o2\], "\[\]", ?X)

- md:append(\[o2\], "\[\]", \[o2\])

### md:append(\[o1\], \[o2\], ?Y)

- md:append(\[o1\], \[o2\], \[o1, o2\])

### md:append("\[\]", \[o2\], ?Z)

- md:append("\[\]", \[o2\], \[o2\])

### drawer(s3, p1, ?O)

- drawer(s3, p1, \[o3, o4\])

### md:join(\[`all(['o1', 'o2'])`, `all(['o3', 'o4'])`\], ?P)

- md:join(\[`all(['o1', 'o2'])`, `all(['o3', 'o4'])`\], \[o1, o2, o3, o4\])

### md:list(\[o1, o2\])

Yes.

### md:join(\[`all(['o3', 'o4'])`\], ?A1)

- md:join(\[`all(['o3', 'o4'])`\], \[o3, o4\])

### md:list(\[o3, o4\])

Yes.

### md:append(\[o3, o4\], "\[\]", ?B1)

- md:append(\[o3, o4\], "\[\]", \[o3, o4\])

### md:append(\[o4\], "\[\]", ?C1)

- md:append(\[o4\], "\[\]", \[o4\])

### md:append(\[o1, o2\], \[o3, o4\], ?D1)

- md:append(\[o1, o2\], \[o3, o4\], \[o1, o2, o3, o4\])

### md:append(\[o2\], \[o3, o4\], ?E1)

- md:append(\[o2\], \[o3, o4\], \[o2, o3, o4\])

### md:append("\[\]", \[o3, o4\], ?F1)

- md:append("\[\]", \[o3, o4\], \[o3, o4\])

### wanted(?G1, ?H1)

- wanted(s1, p1)
- wanted(s2, p1)
- wanted(s3, p1)
- wanted(missing, p1)
- wanted(s1, p2)

### md:list(\[o1\], ?I1)

- md:list(\[o1\], \[o1\])

### md:list(\[o2\], ?I1)

- md:list(\[o2\], \[o2\])

### md:list(\[o3, o4\], ?I1)

- md:list(\[o3, o4\], \[o3, o4\])

### md:list("\[\]", ?I1)

- md:list("\[\]", "\[\]")

### md:in(?J1, \[s1, s2, s3\])

- md:in(s1, \[s1, s2, s3\])
- md:in(s2, \[s1, s2, s3\])
- md:in(s3, \[s1, s2, s3\])

### md:list(\[s1, s2, s3\])

Yes.

### md:member(?K1, \[s1, s2, s3\])

- md:member(s1, \[s1, s2, s3\])
- md:member(s2, \[s1, s2, s3\])
- md:member(s3, \[s1, s2, s3\])

### md:member(?L1, \[s2, s3\])

- md:member(s2, \[s2, s3\])
- md:member(s3, \[s2, s3\])

### md:member(?M1, \[s3\])

- md:member(s3, \[s3\])

### md:member(?N1, "\[\]")

No answers.

### md:in(?J1, \[missing\])

- md:in(missing, \[missing\])

### md:list(\[missing\])

Yes.

### md:member(?O1, \[missing\])

- md:member(missing, \[missing\])

### md:in(?J1, \[s1\])

- md:in(s1, \[s1\])

### md:list(\[s1\])

Yes.

### md:member(?P1, \[s1\])

- md:member(s1, \[s1\])

### check 1 holds(?Q1, ?R1)

- check 1 holds(nobody, "\[\]")
- check 1 holds(other property, "\[\]")
- check 1 holds(three, \[o1, o2, o3, o4\])

### content(nobody, ?S1, ?T1)

No answers.

### md:count("\[\]", ?U1)

- md:count("\[\]", 0)

### md:length("\[\]", 0)

Yes.

### content(other property, ?S1, ?T1)

No answers.

### content(three, ?S1, ?T1)

- content(three, s1, o1)
- content(three, s2, o2)
- content(three, s3, o3)
- content(three, s3, o4)

### md:count(\[\[s1, o1\], \[s2, o2\], \[s3, o3\], \[s3, o4\]\], ?U1)

- md:count(\[\[s1, o1\], \[s2, o2\], \[s3, o3\], \[s3, o4\]\], 4)

### md:length(\[o1, o2, o3, o4\], 4)

Yes.

### md:list(\[o1, o2, o3, o4\])

Yes.

### md:in(s1, \[s1, s2, s3\])

Yes.

### md:member(s1, \[s1, s2, s3\])

Yes.

### md:member(s1, \[s2, s3\])

No.

### md:member(s1, \[s3\])

No.

### md:member(s1, "\[\]")

No.

### md:in(s2, \[s1, s2, s3\])

Yes.

### md:member(s2, \[s1, s2, s3\])

Yes.

### md:member(s2, \[s2, s3\])

Yes.

### md:member(s2, \[s3\])

No.

### md:member(s2, "\[\]")

No.

### md:in(s3, \[s1, s2, s3\])

Yes.

### md:member(s3, \[s1, s2, s3\])

Yes.

### md:member(s3, \[s2, s3\])

Yes.

### md:member(s3, \[s3\])

Yes.

### md:member(s3, "\[\]")

No.

### md:in(s1, \[missing\])

No.

### md:member(s1, \[missing\])

No.

### md:in(s2, \[missing\])

No.

### md:member(s2, \[missing\])

No.

### md:in(s3, \[missing\])

No.

### md:member(s3, \[missing\])

No.

### check 1 fails(?V1, ?W1)

No answers.

### check 1 holds(nobody, "\[\]")

Yes.

### check 1 holds(other property, "\[\]")

Yes.

### check 1 holds(three, \[o1, o2, o3, o4\])

Yes.

### all\_values(three, \[o1, o2, o3, o4\])

Yes.

### all\_values(nobody, "\[\]")

Yes.

### all\_values(other property, "\[\]")

Yes.
