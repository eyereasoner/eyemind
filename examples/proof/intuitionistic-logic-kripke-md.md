# Proof in Logic Markdown

## Answers

### decided(?name, ?root, ?end)

- decided(p implies p or q, 1, 1)
- decided(not not (p or q), 1, 1)
- decided(p or q, 0, 1)
- decided(p or not p, 0, 1)
- decided(p at the end, 0, 1)

## Check results

### truth(?n, ?formula, (?r, ?s, ?t, ?u))

- [x] truth(0, p, \[0, 1, 0, 1\])
- [x] truth(0, q, \[0, 0, 1, 1\])
- [x] truth(0, never, \[0, 0, 0, 0\])
- [x] truth(1, p, \[0, 1, 0, 1\])
- [x] truth(1, q, \[0, 0, 1, 1\])
- [x] truth(1, never, \[0, 0, 0, 0\])
- [x] truth(1, \[or, p, q\], \[0, 1, 1, 1\])
- [x] truth(2, \[or, p, q\], \[0, 1, 1, 1\])
- [x] truth(2, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])
- [x] truth(2, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])
- [x] truth(1, \[implies, p, never\], \[0, 0, 0, 0\])
- [x] truth(2, \[implies, p, never\], \[0, 0, 0, 0\])
- [x] truth(2, p, \[0, 1, 0, 1\])
- [x] truth(2, q, \[0, 0, 1, 1\])
- [x] truth(2, never, \[0, 0, 0, 0\])
- [x] truth(3, \[or, p, q\], \[0, 1, 1, 1\])
- [x] truth(3, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])
- [x] truth(3, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])
- [x] truth(3, \[implies, p, never\], \[0, 0, 0, 0\])
- [x] truth(2, \[or, p, \[implies, p, never\]\], \[0, 1, 0, 1\])
- [x] truth(3, \[or, p, \[implies, p, never\]\], \[0, 1, 0, 1\])
- [x] truth(3, \[implies, \[implies, \[or, p, q\], never\], never\], \[1, 1, 1, 1\])
- [x] truth(3, p, \[0, 1, 0, 1\])
- [x] truth(3, q, \[0, 0, 1, 1\])
- [x] truth(3, never, \[0, 0, 0, 0\])
- [x] truth(4, \[or, p, q\], \[0, 1, 1, 1\])
- [x] truth(4, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])
- [x] truth(4, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])
- [x] truth(4, \[implies, p, never\], \[0, 0, 0, 0\])
- [x] truth(4, \[or, p, \[implies, p, never\]\], \[0, 1, 0, 1\])
- [x] truth(4, \[implies, \[implies, \[or, p, q\], never\], never\], \[1, 1, 1, 1\])
- [x] truth(4, p, \[0, 1, 0, 1\])
- [x] truth(4, q, \[0, 0, 1, 1\])
- [x] truth(4, never, \[0, 0, 0, 0\])

### decided(?name, ?root, ?end)

- [x] decided(p implies p or q, 1, 1)
- [x] decided(not not (p or q), 1, 1)
- [x] decided(p or q, 0, 1)
- [x] decided(p or not p, 0, 1)
- [x] decided(p at the end, 0, 1)

## Steps

### question 1(p implies p or q, 1, 1)

Clause 18, line 89:

?name = p implies p or q, ?root = 1, ?end = 1

- decided(p implies p or q, 1, 1)

### decided(p implies p or q, 1, 1)

Clause 17, line 81:

?name = p implies p or q, ?formula = \[implies, p, \[or, p, q\]\], ?most = 4, ?root = 1, ?left = 1, ?right = 1, ?end = 1

- asked(p implies p or q, \[implies, p, \[or, p, q\]\])
- levels(4)
- truth(4, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])

### truth(4, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])

Clause 14, line 44:

?n = 3, ?formula = \[implies, p, \[or, p, q\]\], ?values = \[1, 1, 1, 1\], ?most = 4, ?next = 4

- truth(3, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 4

### truth(3, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])

Clause 14, line 44:

?n = 2, ?formula = \[implies, p, \[or, p, q\]\], ?values = \[1, 1, 1, 1\], ?most = 4, ?next = 3

- truth(2, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 4

### truth(2, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])

Clause 16, line 68:

?a = p, ?b = \[or, p, q\], ?n = 1, ?a1 = 0, ?a2 = 1, ?a3 = 0, ?a4 = 1, ?b1 = 0, ?b2 = 1, ?b3 = 1, ?b4 = 1, ?most = 4, ?next = 2, ?u = 1, ?t = 1, ?s = 1, ?r = 1

- part(\[implies, p, \[or, p, q\]\])
- truth(1, p, \[0, 1, 0, 1\])
- truth(1, \[or, p, q\], \[0, 1, 1, 1\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 4
- ?a4 must be a number
- ?b4 must be a number
- 1 = 1 - 1 + 1 \* 1
- ?a3 must be a number
- ?b3 must be a number
- 1 = (1 - 0 + 0 \* 1) \* 1
- ?a2 must be a number
- ?b2 must be a number
- 1 = (1 - 1 + 1 \* 1) \* 1
- ?a1 must be a number
- ?b1 must be a number
- 1 = (1 - 0 + 0 \* 0) \* 1 \* 1

### part(\[implies, p, \[or, p, q\]\])

Clause 10, line 26:

?name = p implies p or q, ?formula = \[implies, p, \[or, p, q\]\]

- asked(p implies p or q, \[implies, p, \[or, p, q\]\])

### truth(1, p, \[0, 1, 0, 1\])

Clause 14, line 44:

?n = 0, ?formula = p, ?values = \[0, 1, 0, 1\], ?most = 4, ?next = 1

- truth(0, p, \[0, 1, 0, 1\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 4

### truth(0, p, \[0, 1, 0, 1\])

Clause 13, line 38:

?atom = p, ?values = \[0, 1, 0, 1\]

- known(p, \[0, 1, 0, 1\])

### truth(1, \[or, p, q\], \[0, 1, 1, 1\])

Clause 15, line 53:

?a = p, ?b = q, ?n = 0, ?a1 = 0, ?a2 = 1, ?a3 = 0, ?a4 = 1, ?b1 = 0, ?b2 = 0, ?b3 = 1, ?b4 = 1, ?most = 4, ?next = 1, ?r = 0, ?s = 1, ?t = 1, ?u = 1

- part(\[or, p, q\])
- truth(0, p, \[0, 1, 0, 1\])
- truth(0, q, \[0, 0, 1, 1\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 4
- ?a1 must be a number
- ?b1 must be a number
- 0 = 0 + 0 - 0 \* 0
- ?a2 must be a number
- ?b2 must be a number
- 1 = 1 + 0 - 1 \* 0
- ?a3 must be a number
- ?b3 must be a number
- 1 = 0 + 1 - 0 \* 1
- ?a4 must be a number
- ?b4 must be a number
- 1 = 1 + 1 - 1 \* 1

### part(\[or, p, q\])

Clause 10, line 26:

?name = p or q, ?formula = \[or, p, q\]

- asked(p or q, \[or, p, q\])

### truth(0, q, \[0, 0, 1, 1\])

Clause 13, line 38:

?atom = q, ?values = \[0, 0, 1, 1\]

- known(q, \[0, 0, 1, 1\])

### question 1(not not (p or q), 1, 1)

Clause 18, line 89:

?name = not not (p or q), ?root = 1, ?end = 1

- decided(not not (p or q), 1, 1)

### decided(not not (p or q), 1, 1)

Clause 17, line 81:

?name = not not (p or q), ?formula = \[implies, \[implies, \[or, p, q\], never\], never\], ?most = 4, ?root = 1, ?left = 1, ?right = 1, ?end = 1

- asked(not not (p or q), \[implies, \[implies, \[or, p, q\], never\], never\])
- levels(4)
- truth(4, \[implies, \[implies, \[or, p, q\], never\], never\], \[1, 1, 1, 1\])

### truth(4, \[implies, \[implies, \[or, p, q\], never\], never\], \[1, 1, 1, 1\])

Clause 14, line 44:

?n = 3, ?formula = \[implies, \[implies, \[or, p, q\], never\], never\], ?values = \[1, 1, 1, 1\], ?most = 4, ?next = 4

- truth(3, \[implies, \[implies, \[or, p, q\], never\], never\], \[1, 1, 1, 1\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 4

### truth(3, \[implies, \[implies, \[or, p, q\], never\], never\], \[1, 1, 1, 1\])

Clause 16, line 68:

?a = \[implies, \[or, p, q\], never\], ?b = never, ?n = 2, ?a1 = 0, ?a2 = 0, ?a3 = 0, ?a4 = 0, ?b1 = 0, ?b2 = 0, ?b3 = 0, ?b4 = 0, ?most = 4, ?next = 3, ?u = 1, ?t = 1, ?s = 1, ?r = 1

- part(\[implies, \[implies, \[or, p, q\], never\], never\])
- truth(2, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])
- truth(2, never, \[0, 0, 0, 0\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 4
- ?a4 must be a number
- ?b4 must be a number
- 1 = 1 - 0 + 0 \* 0
- ?a3 must be a number
- ?b3 must be a number
- 1 = (1 - 0 + 0 \* 0) \* 1
- ?a2 must be a number
- ?b2 must be a number
- 1 = (1 - 0 + 0 \* 0) \* 1
- ?a1 must be a number
- ?b1 must be a number
- 1 = (1 - 0 + 0 \* 0) \* 1 \* 1

### part(\[implies, \[implies, \[or, p, q\], never\], never\])

Clause 10, line 26:

?name = not not (p or q), ?formula = \[implies, \[implies, \[or, p, q\], never\], never\]

- asked(not not (p or q), \[implies, \[implies, \[or, p, q\], never\], never\])

### truth(2, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])

Clause 16, line 68:

?a = \[or, p, q\], ?b = never, ?n = 1, ?a1 = 0, ?a2 = 1, ?a3 = 1, ?a4 = 1, ?b1 = 0, ?b2 = 0, ?b3 = 0, ?b4 = 0, ?most = 4, ?next = 2, ?u = 0, ?t = 0, ?s = 0, ?r = 0

- part(\[implies, \[or, p, q\], never\])
- truth(1, \[or, p, q\], \[0, 1, 1, 1\])
- truth(1, never, \[0, 0, 0, 0\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 4
- ?a4 must be a number
- ?b4 must be a number
- 0 = 1 - 1 + 1 \* 0
- ?a3 must be a number
- ?b3 must be a number
- 0 = (1 - 1 + 1 \* 0) \* 0
- ?a2 must be a number
- ?b2 must be a number
- 0 = (1 - 1 + 1 \* 0) \* 0
- ?a1 must be a number
- ?b1 must be a number
- 0 = (1 - 0 + 0 \* 0) \* 0 \* 0

### part(\[implies, \[or, p, q\], never\])

Clause 11, line 30:

?what = implies, ?a = \[implies, \[or, p, q\], never\], ?b = never

- part(\[implies, \[implies, \[or, p, q\], never\], never\])

### truth(1, never, \[0, 0, 0, 0\])

Clause 14, line 44:

?n = 0, ?formula = never, ?values = \[0, 0, 0, 0\], ?most = 4, ?next = 1

- truth(0, never, \[0, 0, 0, 0\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 4

### truth(0, never, \[0, 0, 0, 0\])

Clause 13, line 38:

?atom = never, ?values = \[0, 0, 0, 0\]

- known(never, \[0, 0, 0, 0\])

### truth(2, never, \[0, 0, 0, 0\])

Clause 14, line 44:

?n = 1, ?formula = never, ?values = \[0, 0, 0, 0\], ?most = 4, ?next = 2

- truth(1, never, \[0, 0, 0, 0\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 4

### question 1(p or q, 0, 1)

Clause 18, line 89:

?name = p or q, ?root = 0, ?end = 1

- decided(p or q, 0, 1)

### decided(p or q, 0, 1)

Clause 17, line 81:

?name = p or q, ?formula = \[or, p, q\], ?most = 4, ?root = 0, ?left = 1, ?right = 1, ?end = 1

- asked(p or q, \[or, p, q\])
- levels(4)
- truth(4, \[or, p, q\], \[0, 1, 1, 1\])

### truth(4, \[or, p, q\], \[0, 1, 1, 1\])

Clause 14, line 44:

?n = 3, ?formula = \[or, p, q\], ?values = \[0, 1, 1, 1\], ?most = 4, ?next = 4

- truth(3, \[or, p, q\], \[0, 1, 1, 1\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 4

### truth(3, \[or, p, q\], \[0, 1, 1, 1\])

Clause 14, line 44:

?n = 2, ?formula = \[or, p, q\], ?values = \[0, 1, 1, 1\], ?most = 4, ?next = 3

- truth(2, \[or, p, q\], \[0, 1, 1, 1\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 4

### truth(2, \[or, p, q\], \[0, 1, 1, 1\])

Clause 15, line 53:

?a = p, ?b = q, ?n = 1, ?a1 = 0, ?a2 = 1, ?a3 = 0, ?a4 = 1, ?b1 = 0, ?b2 = 0, ?b3 = 1, ?b4 = 1, ?most = 4, ?next = 2, ?r = 0, ?s = 1, ?t = 1, ?u = 1

- part(\[or, p, q\])
- truth(1, p, \[0, 1, 0, 1\])
- truth(1, q, \[0, 0, 1, 1\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 4
- ?a1 must be a number
- ?b1 must be a number
- 0 = 0 + 0 - 0 \* 0
- ?a2 must be a number
- ?b2 must be a number
- 1 = 1 + 0 - 1 \* 0
- ?a3 must be a number
- ?b3 must be a number
- 1 = 0 + 1 - 0 \* 1
- ?a4 must be a number
- ?b4 must be a number
- 1 = 1 + 1 - 1 \* 1

### truth(1, q, \[0, 0, 1, 1\])

Clause 14, line 44:

?n = 0, ?formula = q, ?values = \[0, 0, 1, 1\], ?most = 4, ?next = 1

- truth(0, q, \[0, 0, 1, 1\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 4

### question 1(p or not p, 0, 1)

Clause 18, line 89:

?name = p or not p, ?root = 0, ?end = 1

- decided(p or not p, 0, 1)

### decided(p or not p, 0, 1)

Clause 17, line 81:

?name = p or not p, ?formula = \[or, p, \[implies, p, never\]\], ?most = 4, ?root = 0, ?left = 1, ?right = 0, ?end = 1

- asked(p or not p, \[or, p, \[implies, p, never\]\])
- levels(4)
- truth(4, \[or, p, \[implies, p, never\]\], \[0, 1, 0, 1\])

### truth(4, \[or, p, \[implies, p, never\]\], \[0, 1, 0, 1\])

Clause 14, line 44:

?n = 3, ?formula = \[or, p, \[implies, p, never\]\], ?values = \[0, 1, 0, 1\], ?most = 4, ?next = 4

- truth(3, \[or, p, \[implies, p, never\]\], \[0, 1, 0, 1\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 4

### truth(3, \[or, p, \[implies, p, never\]\], \[0, 1, 0, 1\])

Clause 15, line 53:

?a = p, ?b = \[implies, p, never\], ?n = 2, ?a1 = 0, ?a2 = 1, ?a3 = 0, ?a4 = 1, ?b1 = 0, ?b2 = 0, ?b3 = 0, ?b4 = 0, ?most = 4, ?next = 3, ?r = 0, ?s = 1, ?t = 0, ?u = 1

- part(\[or, p, \[implies, p, never\]\])
- truth(2, p, \[0, 1, 0, 1\])
- truth(2, \[implies, p, never\], \[0, 0, 0, 0\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 4
- ?a1 must be a number
- ?b1 must be a number
- 0 = 0 + 0 - 0 \* 0
- ?a2 must be a number
- ?b2 must be a number
- 1 = 1 + 0 - 1 \* 0
- ?a3 must be a number
- ?b3 must be a number
- 0 = 0 + 0 - 0 \* 0
- ?a4 must be a number
- ?b4 must be a number
- 1 = 1 + 0 - 1 \* 0

### part(\[or, p, \[implies, p, never\]\])

Clause 10, line 26:

?name = p or not p, ?formula = \[or, p, \[implies, p, never\]\]

- asked(p or not p, \[or, p, \[implies, p, never\]\])

### truth(2, p, \[0, 1, 0, 1\])

Clause 14, line 44:

?n = 1, ?formula = p, ?values = \[0, 1, 0, 1\], ?most = 4, ?next = 2

- truth(1, p, \[0, 1, 0, 1\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 4

### truth(2, \[implies, p, never\], \[0, 0, 0, 0\])

Clause 16, line 68:

?a = p, ?b = never, ?n = 1, ?a1 = 0, ?a2 = 1, ?a3 = 0, ?a4 = 1, ?b1 = 0, ?b2 = 0, ?b3 = 0, ?b4 = 0, ?most = 4, ?next = 2, ?u = 0, ?t = 0, ?s = 0, ?r = 0

- part(\[implies, p, never\])
- truth(1, p, \[0, 1, 0, 1\])
- truth(1, never, \[0, 0, 0, 0\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 4
- ?a4 must be a number
- ?b4 must be a number
- 0 = 1 - 1 + 1 \* 0
- ?a3 must be a number
- ?b3 must be a number
- 0 = (1 - 0 + 0 \* 0) \* 0
- ?a2 must be a number
- ?b2 must be a number
- 0 = (1 - 1 + 1 \* 0) \* 0
- ?a1 must be a number
- ?b1 must be a number
- 0 = (1 - 0 + 0 \* 0) \* 0 \* 0

### part(\[implies, p, never\])

Clause 12, line 34:

?what = or, ?a = p, ?b = \[implies, p, never\]

- part(\[or, p, \[implies, p, never\]\])

### question 1(p at the end, 0, 1)

Clause 18, line 89:

?name = p at the end, ?root = 0, ?end = 1

- decided(p at the end, 0, 1)

### decided(p at the end, 0, 1)

Clause 17, line 81:

?name = p at the end, ?formula = p, ?most = 4, ?root = 0, ?left = 1, ?right = 0, ?end = 1

- asked(p at the end, p)
- levels(4)
- truth(4, p, \[0, 1, 0, 1\])

### truth(4, p, \[0, 1, 0, 1\])

Clause 14, line 44:

?n = 3, ?formula = p, ?values = \[0, 1, 0, 1\], ?most = 4, ?next = 4

- truth(3, p, \[0, 1, 0, 1\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 4

### truth(3, p, \[0, 1, 0, 1\])

Clause 14, line 44:

?n = 2, ?formula = p, ?values = \[0, 1, 0, 1\], ?most = 4, ?next = 3

- truth(2, p, \[0, 1, 0, 1\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 4

### truth(1, \[implies, p, never\], \[0, 0, 0, 0\])

Clause 16, line 68:

?a = p, ?b = never, ?n = 0, ?a1 = 0, ?a2 = 1, ?a3 = 0, ?a4 = 1, ?b1 = 0, ?b2 = 0, ?b3 = 0, ?b4 = 0, ?most = 4, ?next = 1, ?u = 0, ?t = 0, ?s = 0, ?r = 0

- part(\[implies, p, never\])
- truth(0, p, \[0, 1, 0, 1\])
- truth(0, never, \[0, 0, 0, 0\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 4
- ?a4 must be a number
- ?b4 must be a number
- 0 = 1 - 1 + 1 \* 0
- ?a3 must be a number
- ?b3 must be a number
- 0 = (1 - 0 + 0 \* 0) \* 0
- ?a2 must be a number
- ?b2 must be a number
- 0 = (1 - 1 + 1 \* 0) \* 0
- ?a1 must be a number
- ?b1 must be a number
- 0 = (1 - 0 + 0 \* 0) \* 0 \* 0

### truth(2, q, \[0, 0, 1, 1\])

Clause 14, line 44:

?n = 1, ?formula = q, ?values = \[0, 0, 1, 1\], ?most = 4, ?next = 2

- truth(1, q, \[0, 0, 1, 1\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 4

### truth(3, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])

Clause 14, line 44:

?n = 2, ?formula = \[implies, \[or, p, q\], never\], ?values = \[0, 0, 0, 0\], ?most = 4, ?next = 3

- truth(2, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 4

### truth(3, \[implies, p, never\], \[0, 0, 0, 0\])

Clause 14, line 44:

?n = 2, ?formula = \[implies, p, never\], ?values = \[0, 0, 0, 0\], ?most = 4, ?next = 3

- truth(2, \[implies, p, never\], \[0, 0, 0, 0\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 4

### truth(2, \[or, p, \[implies, p, never\]\], \[0, 1, 0, 1\])

Clause 15, line 53:

?a = p, ?b = \[implies, p, never\], ?n = 1, ?a1 = 0, ?a2 = 1, ?a3 = 0, ?a4 = 1, ?b1 = 0, ?b2 = 0, ?b3 = 0, ?b4 = 0, ?most = 4, ?next = 2, ?r = 0, ?s = 1, ?t = 0, ?u = 1

- part(\[or, p, \[implies, p, never\]\])
- truth(1, p, \[0, 1, 0, 1\])
- truth(1, \[implies, p, never\], \[0, 0, 0, 0\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 4
- ?a1 must be a number
- ?b1 must be a number
- 0 = 0 + 0 - 0 \* 0
- ?a2 must be a number
- ?b2 must be a number
- 1 = 1 + 0 - 1 \* 0
- ?a3 must be a number
- ?b3 must be a number
- 0 = 0 + 0 - 0 \* 0
- ?a4 must be a number
- ?b4 must be a number
- 1 = 1 + 0 - 1 \* 0

### truth(3, q, \[0, 0, 1, 1\])

Clause 14, line 44:

?n = 2, ?formula = q, ?values = \[0, 0, 1, 1\], ?most = 4, ?next = 3

- truth(2, q, \[0, 0, 1, 1\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 4

### truth(3, never, \[0, 0, 0, 0\])

Clause 14, line 44:

?n = 2, ?formula = never, ?values = \[0, 0, 0, 0\], ?most = 4, ?next = 3

- truth(2, never, \[0, 0, 0, 0\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 4

### truth(4, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])

Clause 14, line 44:

?n = 3, ?formula = \[implies, \[or, p, q\], never\], ?values = \[0, 0, 0, 0\], ?most = 4, ?next = 4

- truth(3, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 4

### truth(4, \[implies, p, never\], \[0, 0, 0, 0\])

Clause 14, line 44:

?n = 3, ?formula = \[implies, p, never\], ?values = \[0, 0, 0, 0\], ?most = 4, ?next = 4

- truth(3, \[implies, p, never\], \[0, 0, 0, 0\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 4

### truth(4, q, \[0, 0, 1, 1\])

Clause 14, line 44:

?n = 3, ?formula = q, ?values = \[0, 0, 1, 1\], ?most = 4, ?next = 4

- truth(3, q, \[0, 0, 1, 1\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 4

### truth(4, never, \[0, 0, 0, 0\])

Clause 14, line 44:

?n = 3, ?formula = never, ?values = \[0, 0, 0, 0\], ?most = 4, ?next = 4

- truth(3, never, \[0, 0, 0, 0\])
- levels(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 4

### part(p)

Clause 10, line 26:

?name = p at the end, ?formula = p

- asked(p at the end, p)

### part(never)

Clause 12, line 34:

?what = implies, ?a = \[implies, \[or, p, q\], never\], ?b = never

- part(\[implies, \[implies, \[or, p, q\], never\], never\])

### part(q)

Clause 12, line 34:

?what = or, ?a = p, ?b = q

- part(\[or, p, q\])

### check 1 holds(0, p, 0, 1, 0, 1)

Clause 20, line 95:

?n = 0, ?formula = p, ?r = 0, ?s = 1, ?t = 0, ?u = 1, ?most = 4

- truth(0, p, \[0, 1, 0, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 0 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 1
- ?t must be a number or a date
- 0 \<= 0
- ?u must be a number or a date
- 1 \<= 1
- 0 \<= 1

### check 1 holds(0, q, 0, 0, 1, 1)

Clause 20, line 95:

?n = 0, ?formula = q, ?r = 0, ?s = 0, ?t = 1, ?u = 1, ?most = 4

- truth(0, q, \[0, 0, 1, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 0 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 0
- ?t must be a number or a date
- 0 \<= 1
- ?u must be a number or a date
- 0 \<= 1
- 1 \<= 1

### check 1 holds(0, never, 0, 0, 0, 0)

Clause 20, line 95:

?n = 0, ?formula = never, ?r = 0, ?s = 0, ?t = 0, ?u = 0, ?most = 4

- truth(0, never, \[0, 0, 0, 0\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 0 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 0
- ?t must be a number or a date
- 0 \<= 0
- ?u must be a number or a date
- 0 \<= 0
- 0 \<= 0

### check 1 holds(1, p, 0, 1, 0, 1)

Clause 20, line 95:

?n = 1, ?formula = p, ?r = 0, ?s = 1, ?t = 0, ?u = 1, ?most = 4

- truth(1, p, \[0, 1, 0, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 1 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 1
- ?t must be a number or a date
- 0 \<= 0
- ?u must be a number or a date
- 1 \<= 1
- 0 \<= 1

### check 1 holds(1, q, 0, 0, 1, 1)

Clause 20, line 95:

?n = 1, ?formula = q, ?r = 0, ?s = 0, ?t = 1, ?u = 1, ?most = 4

- truth(1, q, \[0, 0, 1, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 1 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 0
- ?t must be a number or a date
- 0 \<= 1
- ?u must be a number or a date
- 0 \<= 1
- 1 \<= 1

### check 1 holds(1, never, 0, 0, 0, 0)

Clause 20, line 95:

?n = 1, ?formula = never, ?r = 0, ?s = 0, ?t = 0, ?u = 0, ?most = 4

- truth(1, never, \[0, 0, 0, 0\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 1 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 0
- ?t must be a number or a date
- 0 \<= 0
- ?u must be a number or a date
- 0 \<= 0
- 0 \<= 0

### check 1 holds(1, \[or, p, q\], 0, 1, 1, 1)

Clause 20, line 95:

?n = 1, ?formula = \[or, p, q\], ?r = 0, ?s = 1, ?t = 1, ?u = 1, ?most = 4

- truth(1, \[or, p, q\], \[0, 1, 1, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 1 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 1
- ?t must be a number or a date
- 0 \<= 1
- ?u must be a number or a date
- 1 \<= 1
- 1 \<= 1

### check 1 holds(2, \[or, p, q\], 0, 1, 1, 1)

Clause 20, line 95:

?n = 2, ?formula = \[or, p, q\], ?r = 0, ?s = 1, ?t = 1, ?u = 1, ?most = 4

- truth(2, \[or, p, q\], \[0, 1, 1, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 2 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 1
- ?t must be a number or a date
- 0 \<= 1
- ?u must be a number or a date
- 1 \<= 1
- 1 \<= 1

### check 1 holds(2, \[implies, p, \[or, p, q\]\], 1, 1, 1, 1)

Clause 20, line 95:

?n = 2, ?formula = \[implies, p, \[or, p, q\]\], ?r = 1, ?s = 1, ?t = 1, ?u = 1, ?most = 4

- truth(2, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 2 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 1 \<= 1
- ?t must be a number or a date
- 1 \<= 1
- ?u must be a number or a date
- 1 \<= 1
- 1 \<= 1

### check 1 holds(2, \[implies, \[or, p, q\], never\], 0, 0, 0, 0)

Clause 20, line 95:

?n = 2, ?formula = \[implies, \[or, p, q\], never\], ?r = 0, ?s = 0, ?t = 0, ?u = 0, ?most = 4

- truth(2, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 2 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 0
- ?t must be a number or a date
- 0 \<= 0
- ?u must be a number or a date
- 0 \<= 0
- 0 \<= 0

### check 1 holds(1, \[implies, p, never\], 0, 0, 0, 0)

Clause 20, line 95:

?n = 1, ?formula = \[implies, p, never\], ?r = 0, ?s = 0, ?t = 0, ?u = 0, ?most = 4

- truth(1, \[implies, p, never\], \[0, 0, 0, 0\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 1 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 0
- ?t must be a number or a date
- 0 \<= 0
- ?u must be a number or a date
- 0 \<= 0
- 0 \<= 0

### check 1 holds(2, \[implies, p, never\], 0, 0, 0, 0)

Clause 20, line 95:

?n = 2, ?formula = \[implies, p, never\], ?r = 0, ?s = 0, ?t = 0, ?u = 0, ?most = 4

- truth(2, \[implies, p, never\], \[0, 0, 0, 0\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 2 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 0
- ?t must be a number or a date
- 0 \<= 0
- ?u must be a number or a date
- 0 \<= 0
- 0 \<= 0

### check 1 holds(2, p, 0, 1, 0, 1)

Clause 20, line 95:

?n = 2, ?formula = p, ?r = 0, ?s = 1, ?t = 0, ?u = 1, ?most = 4

- truth(2, p, \[0, 1, 0, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 2 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 1
- ?t must be a number or a date
- 0 \<= 0
- ?u must be a number or a date
- 1 \<= 1
- 0 \<= 1

### check 1 holds(2, q, 0, 0, 1, 1)

Clause 20, line 95:

?n = 2, ?formula = q, ?r = 0, ?s = 0, ?t = 1, ?u = 1, ?most = 4

- truth(2, q, \[0, 0, 1, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 2 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 0
- ?t must be a number or a date
- 0 \<= 1
- ?u must be a number or a date
- 0 \<= 1
- 1 \<= 1

### check 1 holds(2, never, 0, 0, 0, 0)

Clause 20, line 95:

?n = 2, ?formula = never, ?r = 0, ?s = 0, ?t = 0, ?u = 0, ?most = 4

- truth(2, never, \[0, 0, 0, 0\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 2 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 0
- ?t must be a number or a date
- 0 \<= 0
- ?u must be a number or a date
- 0 \<= 0
- 0 \<= 0

### check 1 holds(3, \[or, p, q\], 0, 1, 1, 1)

Clause 20, line 95:

?n = 3, ?formula = \[or, p, q\], ?r = 0, ?s = 1, ?t = 1, ?u = 1, ?most = 4

- truth(3, \[or, p, q\], \[0, 1, 1, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 3 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 1
- ?t must be a number or a date
- 0 \<= 1
- ?u must be a number or a date
- 1 \<= 1
- 1 \<= 1

### check 1 holds(3, \[implies, p, \[or, p, q\]\], 1, 1, 1, 1)

Clause 20, line 95:

?n = 3, ?formula = \[implies, p, \[or, p, q\]\], ?r = 1, ?s = 1, ?t = 1, ?u = 1, ?most = 4

- truth(3, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 3 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 1 \<= 1
- ?t must be a number or a date
- 1 \<= 1
- ?u must be a number or a date
- 1 \<= 1
- 1 \<= 1

### check 1 holds(3, \[implies, \[or, p, q\], never\], 0, 0, 0, 0)

Clause 20, line 95:

?n = 3, ?formula = \[implies, \[or, p, q\], never\], ?r = 0, ?s = 0, ?t = 0, ?u = 0, ?most = 4

- truth(3, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 3 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 0
- ?t must be a number or a date
- 0 \<= 0
- ?u must be a number or a date
- 0 \<= 0
- 0 \<= 0

### check 1 holds(3, \[implies, p, never\], 0, 0, 0, 0)

Clause 20, line 95:

?n = 3, ?formula = \[implies, p, never\], ?r = 0, ?s = 0, ?t = 0, ?u = 0, ?most = 4

- truth(3, \[implies, p, never\], \[0, 0, 0, 0\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 3 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 0
- ?t must be a number or a date
- 0 \<= 0
- ?u must be a number or a date
- 0 \<= 0
- 0 \<= 0

### check 1 holds(2, \[or, p, \[implies, p, never\]\], 0, 1, 0, 1)

Clause 20, line 95:

?n = 2, ?formula = \[or, p, \[implies, p, never\]\], ?r = 0, ?s = 1, ?t = 0, ?u = 1, ?most = 4

- truth(2, \[or, p, \[implies, p, never\]\], \[0, 1, 0, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 2 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 1
- ?t must be a number or a date
- 0 \<= 0
- ?u must be a number or a date
- 1 \<= 1
- 0 \<= 1

### check 1 holds(3, \[or, p, \[implies, p, never\]\], 0, 1, 0, 1)

Clause 20, line 95:

?n = 3, ?formula = \[or, p, \[implies, p, never\]\], ?r = 0, ?s = 1, ?t = 0, ?u = 1, ?most = 4

- truth(3, \[or, p, \[implies, p, never\]\], \[0, 1, 0, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 3 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 1
- ?t must be a number or a date
- 0 \<= 0
- ?u must be a number or a date
- 1 \<= 1
- 0 \<= 1

### check 1 holds(3, \[implies, \[implies, \[or, p, q\], never\], never\], 1, 1, 1, 1)

Clause 20, line 95:

?n = 3, ?formula = \[implies, \[implies, \[or, p, q\], never\], never\], ?r = 1, ?s = 1, ?t = 1, ?u = 1, ?most = 4

- truth(3, \[implies, \[implies, \[or, p, q\], never\], never\], \[1, 1, 1, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 3 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 1 \<= 1
- ?t must be a number or a date
- 1 \<= 1
- ?u must be a number or a date
- 1 \<= 1
- 1 \<= 1

### check 1 holds(3, p, 0, 1, 0, 1)

Clause 20, line 95:

?n = 3, ?formula = p, ?r = 0, ?s = 1, ?t = 0, ?u = 1, ?most = 4

- truth(3, p, \[0, 1, 0, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 3 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 1
- ?t must be a number or a date
- 0 \<= 0
- ?u must be a number or a date
- 1 \<= 1
- 0 \<= 1

### check 1 holds(3, q, 0, 0, 1, 1)

Clause 20, line 95:

?n = 3, ?formula = q, ?r = 0, ?s = 0, ?t = 1, ?u = 1, ?most = 4

- truth(3, q, \[0, 0, 1, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 3 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 0
- ?t must be a number or a date
- 0 \<= 1
- ?u must be a number or a date
- 0 \<= 1
- 1 \<= 1

### check 1 holds(3, never, 0, 0, 0, 0)

Clause 20, line 95:

?n = 3, ?formula = never, ?r = 0, ?s = 0, ?t = 0, ?u = 0, ?most = 4

- truth(3, never, \[0, 0, 0, 0\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 3 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 0
- ?t must be a number or a date
- 0 \<= 0
- ?u must be a number or a date
- 0 \<= 0
- 0 \<= 0

### check 1 holds(4, \[or, p, q\], 0, 1, 1, 1)

Clause 20, line 95:

?n = 4, ?formula = \[or, p, q\], ?r = 0, ?s = 1, ?t = 1, ?u = 1, ?most = 4

- truth(4, \[or, p, q\], \[0, 1, 1, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 4 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 1
- ?t must be a number or a date
- 0 \<= 1
- ?u must be a number or a date
- 1 \<= 1
- 1 \<= 1

### check 1 holds(4, \[implies, p, \[or, p, q\]\], 1, 1, 1, 1)

Clause 20, line 95:

?n = 4, ?formula = \[implies, p, \[or, p, q\]\], ?r = 1, ?s = 1, ?t = 1, ?u = 1, ?most = 4

- truth(4, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 4 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 1 \<= 1
- ?t must be a number or a date
- 1 \<= 1
- ?u must be a number or a date
- 1 \<= 1
- 1 \<= 1

### check 1 holds(4, \[implies, \[or, p, q\], never\], 0, 0, 0, 0)

Clause 20, line 95:

?n = 4, ?formula = \[implies, \[or, p, q\], never\], ?r = 0, ?s = 0, ?t = 0, ?u = 0, ?most = 4

- truth(4, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 4 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 0
- ?t must be a number or a date
- 0 \<= 0
- ?u must be a number or a date
- 0 \<= 0
- 0 \<= 0

### check 1 holds(4, \[implies, p, never\], 0, 0, 0, 0)

Clause 20, line 95:

?n = 4, ?formula = \[implies, p, never\], ?r = 0, ?s = 0, ?t = 0, ?u = 0, ?most = 4

- truth(4, \[implies, p, never\], \[0, 0, 0, 0\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 4 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 0
- ?t must be a number or a date
- 0 \<= 0
- ?u must be a number or a date
- 0 \<= 0
- 0 \<= 0

### check 1 holds(4, \[or, p, \[implies, p, never\]\], 0, 1, 0, 1)

Clause 20, line 95:

?n = 4, ?formula = \[or, p, \[implies, p, never\]\], ?r = 0, ?s = 1, ?t = 0, ?u = 1, ?most = 4

- truth(4, \[or, p, \[implies, p, never\]\], \[0, 1, 0, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 4 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 1
- ?t must be a number or a date
- 0 \<= 0
- ?u must be a number or a date
- 1 \<= 1
- 0 \<= 1

### check 1 holds(4, \[implies, \[implies, \[or, p, q\], never\], never\], 1, 1, 1, 1)

Clause 20, line 95:

?n = 4, ?formula = \[implies, \[implies, \[or, p, q\], never\], never\], ?r = 1, ?s = 1, ?t = 1, ?u = 1, ?most = 4

- truth(4, \[implies, \[implies, \[or, p, q\], never\], never\], \[1, 1, 1, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 4 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 1 \<= 1
- ?t must be a number or a date
- 1 \<= 1
- ?u must be a number or a date
- 1 \<= 1
- 1 \<= 1

### check 1 holds(4, p, 0, 1, 0, 1)

Clause 20, line 95:

?n = 4, ?formula = p, ?r = 0, ?s = 1, ?t = 0, ?u = 1, ?most = 4

- truth(4, p, \[0, 1, 0, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 4 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 1
- ?t must be a number or a date
- 0 \<= 0
- ?u must be a number or a date
- 1 \<= 1
- 0 \<= 1

### check 1 holds(4, q, 0, 0, 1, 1)

Clause 20, line 95:

?n = 4, ?formula = q, ?r = 0, ?s = 0, ?t = 1, ?u = 1, ?most = 4

- truth(4, q, \[0, 0, 1, 1\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 4 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 0
- ?t must be a number or a date
- 0 \<= 1
- ?u must be a number or a date
- 0 \<= 1
- 1 \<= 1

### check 1 holds(4, never, 0, 0, 0, 0)

Clause 20, line 95:

?n = 4, ?formula = never, ?r = 0, ?s = 0, ?t = 0, ?u = 0, ?most = 4

- truth(4, never, \[0, 0, 0, 0\])
- levels(4)
- ?n must be a number or a date
- ?most must be a number or a date
- 4 \<= 4
- ?r must be a number or a date
- ?s must be a number or a date
- 0 \<= 0
- ?t must be a number or a date
- 0 \<= 0
- ?u must be a number or a date
- 0 \<= 0
- 0 \<= 0

### check 2 holds(p implies p or q, 1, 1)

Clause 24, line 106:

?name = p implies p or q, ?root = 1, ?end = 1, ?formula = \[implies, p, \[or, p, q\]\]

- decided(p implies p or q, 1, 1)
- asked(p implies p or q, \[implies, p, \[or, p, q\]\])
- 1 = 1

### check 2 holds(not not (p or q), 1, 1)

Clause 24, line 106:

?name = not not (p or q), ?root = 1, ?end = 1, ?formula = \[implies, \[implies, \[or, p, q\], never\], never\]

- decided(not not (p or q), 1, 1)
- asked(not not (p or q), \[implies, \[implies, \[or, p, q\], never\], never\])
- 1 = 1

### check 2 holds(p or q, 0, 1)

Clause 24, line 106:

?name = p or q, ?root = 0, ?end = 1, ?formula = \[or, p, q\]

- decided(p or q, 0, 1)
- asked(p or q, \[or, p, q\])
- 1 = 1

### check 2 holds(p or not p, 0, 1)

Clause 24, line 106:

?name = p or not p, ?root = 0, ?end = 1, ?formula = \[or, p, \[implies, p, never\]\]

- decided(p or not p, 0, 1)
- asked(p or not p, \[or, p, \[implies, p, never\]\])
- 1 = 1

### check 2 holds(p at the end, 0, 1)

Clause 24, line 106:

?name = p at the end, ?root = 0, ?end = 1, ?formula = p

- decided(p at the end, 0, 1)
- asked(p at the end, p)
- 1 = 1

## Derived facts

### question 1(?A, ?B, ?C)

- question 1(p implies p or q, 1, 1)
- question 1(not not (p or q), 1, 1)
- question 1(p or q, 0, 1)
- question 1(p or not p, 0, 1)
- question 1(p at the end, 0, 1)

### decided(?A, ?B, ?C)

- decided(p implies p or q, 1, 1)
- decided(not not (p or q), 1, 1)
- decided(p or q, 0, 1)
- decided(p or not p, 0, 1)
- decided(p at the end, 0, 1)

### truth(?A, ?B, ?C)

- truth(0, p, \[0, 1, 0, 1\])
- truth(0, q, \[0, 0, 1, 1\])
- truth(0, never, \[0, 0, 0, 0\])
- truth(1, p, \[0, 1, 0, 1\])
- truth(1, q, \[0, 0, 1, 1\])
- truth(1, never, \[0, 0, 0, 0\])
- truth(1, \[or, p, q\], \[0, 1, 1, 1\])
- truth(2, \[or, p, q\], \[0, 1, 1, 1\])
- truth(2, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])
- truth(2, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])
- truth(1, \[implies, p, never\], \[0, 0, 0, 0\])
- truth(2, \[implies, p, never\], \[0, 0, 0, 0\])
- truth(2, p, \[0, 1, 0, 1\])
- truth(2, q, \[0, 0, 1, 1\])
- truth(2, never, \[0, 0, 0, 0\])
- truth(3, \[or, p, q\], \[0, 1, 1, 1\])
- truth(3, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])
- truth(3, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])
- truth(3, \[implies, p, never\], \[0, 0, 0, 0\])
- truth(2, \[or, p, \[implies, p, never\]\], \[0, 1, 0, 1\])
- truth(3, \[or, p, \[implies, p, never\]\], \[0, 1, 0, 1\])
- truth(3, \[implies, \[implies, \[or, p, q\], never\], never\], \[1, 1, 1, 1\])
- truth(3, p, \[0, 1, 0, 1\])
- truth(3, q, \[0, 0, 1, 1\])
- truth(3, never, \[0, 0, 0, 0\])
- truth(4, \[or, p, q\], \[0, 1, 1, 1\])
- truth(4, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])
- truth(4, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])
- truth(4, \[implies, p, never\], \[0, 0, 0, 0\])
- truth(4, \[or, p, \[implies, p, never\]\], \[0, 1, 0, 1\])
- truth(4, \[implies, \[implies, \[or, p, q\], never\], never\], \[1, 1, 1, 1\])
- truth(4, p, \[0, 1, 0, 1\])
- truth(4, q, \[0, 0, 1, 1\])
- truth(4, never, \[0, 0, 0, 0\])

### part(?A)

- part(p)
- part(\[implies, p, \[or, p, q\]\])
- part(\[implies, \[implies, \[or, p, q\], never\], never\])
- part(\[or, p, q\])
- part(\[or, p, \[implies, p, never\]\])
- part(\[implies, \[or, p, q\], never\])
- part(never)
- part(q)
- part(\[implies, p, never\])

### check 1 holds(?A, ?B, ?C, ?D, ?E, ?F)

- check 1 holds(0, p, 0, 1, 0, 1)
- check 1 holds(0, q, 0, 0, 1, 1)
- check 1 holds(0, never, 0, 0, 0, 0)
- check 1 holds(1, p, 0, 1, 0, 1)
- check 1 holds(1, q, 0, 0, 1, 1)
- check 1 holds(1, never, 0, 0, 0, 0)
- check 1 holds(1, \[or, p, q\], 0, 1, 1, 1)
- check 1 holds(2, \[or, p, q\], 0, 1, 1, 1)
- check 1 holds(2, \[implies, p, \[or, p, q\]\], 1, 1, 1, 1)
- check 1 holds(2, \[implies, \[or, p, q\], never\], 0, 0, 0, 0)
- check 1 holds(1, \[implies, p, never\], 0, 0, 0, 0)
- check 1 holds(2, \[implies, p, never\], 0, 0, 0, 0)
- check 1 holds(2, p, 0, 1, 0, 1)
- check 1 holds(2, q, 0, 0, 1, 1)
- check 1 holds(2, never, 0, 0, 0, 0)
- check 1 holds(3, \[or, p, q\], 0, 1, 1, 1)
- check 1 holds(3, \[implies, p, \[or, p, q\]\], 1, 1, 1, 1)
- check 1 holds(3, \[implies, \[or, p, q\], never\], 0, 0, 0, 0)
- check 1 holds(3, \[implies, p, never\], 0, 0, 0, 0)
- check 1 holds(2, \[or, p, \[implies, p, never\]\], 0, 1, 0, 1)
- check 1 holds(3, \[or, p, \[implies, p, never\]\], 0, 1, 0, 1)
- check 1 holds(3, \[implies, \[implies, \[or, p, q\], never\], never\], 1, 1, 1, 1)
- check 1 holds(3, p, 0, 1, 0, 1)
- check 1 holds(3, q, 0, 0, 1, 1)
- check 1 holds(3, never, 0, 0, 0, 0)
- check 1 holds(4, \[or, p, q\], 0, 1, 1, 1)
- check 1 holds(4, \[implies, p, \[or, p, q\]\], 1, 1, 1, 1)
- check 1 holds(4, \[implies, \[or, p, q\], never\], 0, 0, 0, 0)
- check 1 holds(4, \[implies, p, never\], 0, 0, 0, 0)
- check 1 holds(4, \[or, p, \[implies, p, never\]\], 0, 1, 0, 1)
- check 1 holds(4, \[implies, \[implies, \[or, p, q\], never\], never\], 1, 1, 1, 1)
- check 1 holds(4, p, 0, 1, 0, 1)
- check 1 holds(4, q, 0, 0, 1, 1)
- check 1 holds(4, never, 0, 0, 0, 0)

### check 1 fails(?A, ?B, ?C, ?D, ?E, ?F)

No answers.

### check 2 holds(?A, ?B, ?C)

- check 2 holds(p implies p or q, 1, 1)
- check 2 holds(not not (p or q), 1, 1)
- check 2 holds(p or q, 0, 1)
- check 2 holds(p or not p, 0, 1)
- check 2 holds(p at the end, 0, 1)

### check 2 fails(?A, ?B, ?C)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(p implies p or q, 1, 1)
- question 1(not not (p or q), 1, 1)
- question 1(p or q, 0, 1)
- question 1(p or not p, 0, 1)
- question 1(p at the end, 0, 1)

### decided(?D, ?E, ?F)

- decided(p implies p or q, 1, 1)
- decided(not not (p or q), 1, 1)
- decided(p or q, 0, 1)
- decided(p or not p, 0, 1)
- decided(p at the end, 0, 1)

### truth(4, p, \[?G, ?H, ?I, ?J\])

- truth(4, p, \[0, 1, 0, 1\])

### truth(4, \[implies, p, \[or, p, q\]\], \[?G, ?H, ?I, ?J\])

- truth(4, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])

### truth(4, \[implies, \[implies, \[or, p, q\], never\], never\], \[?G, ?H, ?I, ?J\])

- truth(4, \[implies, \[implies, \[or, p, q\], never\], never\], \[1, 1, 1, 1\])

### truth(4, \[or, p, q\], \[?G, ?H, ?I, ?J\])

- truth(4, \[or, p, q\], \[0, 1, 1, 1\])

### truth(4, \[or, p, \[implies, p, never\]\], \[?G, ?H, ?I, ?J\])

- truth(4, \[or, p, \[implies, p, never\]\], \[0, 1, 0, 1\])

### truth(?K, ?L, ?M)

- truth(0, p, \[0, 1, 0, 1\])
- truth(0, q, \[0, 0, 1, 1\])
- truth(0, never, \[0, 0, 0, 0\])
- truth(1, p, \[0, 1, 0, 1\])
- truth(1, q, \[0, 0, 1, 1\])
- truth(1, never, \[0, 0, 0, 0\])
- truth(1, \[or, p, q\], \[0, 1, 1, 1\])
- truth(2, \[or, p, q\], \[0, 1, 1, 1\])
- truth(2, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])
- truth(2, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])
- truth(1, \[implies, p, never\], \[0, 0, 0, 0\])
- truth(2, \[implies, p, never\], \[0, 0, 0, 0\])
- truth(2, p, \[0, 1, 0, 1\])
- truth(2, q, \[0, 0, 1, 1\])
- truth(2, never, \[0, 0, 0, 0\])
- truth(3, \[or, p, q\], \[0, 1, 1, 1\])
- truth(3, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])
- truth(3, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])
- truth(3, \[implies, p, never\], \[0, 0, 0, 0\])
- truth(2, \[or, p, \[implies, p, never\]\], \[0, 1, 0, 1\])
- truth(3, \[or, p, \[implies, p, never\]\], \[0, 1, 0, 1\])
- truth(3, \[implies, \[implies, \[or, p, q\], never\], never\], \[1, 1, 1, 1\])
- truth(3, p, \[0, 1, 0, 1\])
- truth(3, q, \[0, 0, 1, 1\])
- truth(3, never, \[0, 0, 0, 0\])
- truth(4, \[or, p, q\], \[0, 1, 1, 1\])
- truth(4, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])
- truth(4, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])
- truth(4, \[implies, p, never\], \[0, 0, 0, 0\])
- truth(4, \[or, p, \[implies, p, never\]\], \[0, 1, 0, 1\])
- truth(4, \[implies, \[implies, \[or, p, q\], never\], never\], \[1, 1, 1, 1\])
- truth(4, p, \[0, 1, 0, 1\])
- truth(4, q, \[0, 0, 1, 1\])
- truth(4, never, \[0, 0, 0, 0\])

### part(\[or, ?N, ?O\])

- part(\[or, p, q\])
- part(\[or, p, \[implies, p, never\]\])

### truth(?P, p, \[?Q, ?R, ?S, ?T\])

- truth(0, p, \[0, 1, 0, 1\])
- truth(1, p, \[0, 1, 0, 1\])
- truth(2, p, \[0, 1, 0, 1\])
- truth(3, p, \[0, 1, 0, 1\])
- truth(4, p, \[0, 1, 0, 1\])

### truth(0, q, \[?U, ?V, ?W, ?X\])

- truth(0, q, \[0, 0, 1, 1\])

### truth(1, q, \[?U, ?V, ?W, ?X\])

- truth(1, q, \[0, 0, 1, 1\])

### truth(2, q, \[?U, ?V, ?W, ?X\])

- truth(2, q, \[0, 0, 1, 1\])

### truth(3, q, \[?U, ?V, ?W, ?X\])

- truth(3, q, \[0, 0, 1, 1\])

### truth(4, q, \[?U, ?V, ?W, ?X\])

- truth(4, q, \[0, 0, 1, 1\])

### truth(0, \[implies, p, never\], \[?U, ?V, ?W, ?X\])

No answers.

### truth(1, \[implies, p, never\], \[?U, ?V, ?W, ?X\])

- truth(1, \[implies, p, never\], \[0, 0, 0, 0\])

### truth(2, \[implies, p, never\], \[?U, ?V, ?W, ?X\])

- truth(2, \[implies, p, never\], \[0, 0, 0, 0\])

### truth(3, \[implies, p, never\], \[?U, ?V, ?W, ?X\])

- truth(3, \[implies, p, never\], \[0, 0, 0, 0\])

### truth(4, \[implies, p, never\], \[?U, ?V, ?W, ?X\])

- truth(4, \[implies, p, never\], \[0, 0, 0, 0\])

### part(\[implies, ?Y, ?Z\])

- part(\[implies, p, \[or, p, q\]\])
- part(\[implies, \[implies, \[or, p, q\], never\], never\])
- part(\[implies, \[or, p, q\], never\])
- part(\[implies, p, never\])

### truth(0, \[or, p, q\], \[?A1, ?B1, ?C1, ?D1\])

No answers.

### truth(1, \[or, p, q\], \[?A1, ?B1, ?C1, ?D1\])

- truth(1, \[or, p, q\], \[0, 1, 1, 1\])

### truth(2, \[or, p, q\], \[?A1, ?B1, ?C1, ?D1\])

- truth(2, \[or, p, q\], \[0, 1, 1, 1\])

### truth(3, \[or, p, q\], \[?A1, ?B1, ?C1, ?D1\])

- truth(3, \[or, p, q\], \[0, 1, 1, 1\])

### truth(?E1, \[implies, \[or, p, q\], never\], \[?F1, ?G1, ?H1, ?I1\])

- truth(2, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])
- truth(3, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])
- truth(4, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])

### truth(2, never, \[?A1, ?B1, ?C1, ?D1\])

- truth(2, never, \[0, 0, 0, 0\])

### truth(3, never, \[?A1, ?B1, ?C1, ?D1\])

- truth(3, never, \[0, 0, 0, 0\])

### truth(4, never, \[?A1, ?B1, ?C1, ?D1\])

- truth(4, never, \[0, 0, 0, 0\])

### truth(?E1, \[or, p, q\], \[?F1, ?G1, ?H1, ?I1\])

- truth(1, \[or, p, q\], \[0, 1, 1, 1\])
- truth(2, \[or, p, q\], \[0, 1, 1, 1\])
- truth(3, \[or, p, q\], \[0, 1, 1, 1\])
- truth(4, \[or, p, q\], \[0, 1, 1, 1\])

### truth(1, never, \[?A1, ?B1, ?C1, ?D1\])

- truth(1, never, \[0, 0, 0, 0\])

### truth(0, never, \[?A1, ?B1, ?C1, ?D1\])

- truth(0, never, \[0, 0, 0, 0\])

### part(\[?J1, ?K1, ?L1\])

- part(\[implies, p, \[or, p, q\]\])
- part(\[implies, \[implies, \[or, p, q\], never\], never\])
- part(\[or, p, q\])
- part(\[or, p, \[implies, p, never\]\])
- part(\[implies, \[or, p, q\], never\])
- part(\[implies, p, never\])

### check 1 holds(?M1, ?N1, ?O1, ?P1, ?Q1, ?R1)

- check 1 holds(0, p, 0, 1, 0, 1)
- check 1 holds(0, q, 0, 0, 1, 1)
- check 1 holds(0, never, 0, 0, 0, 0)
- check 1 holds(1, p, 0, 1, 0, 1)
- check 1 holds(1, q, 0, 0, 1, 1)
- check 1 holds(1, never, 0, 0, 0, 0)
- check 1 holds(1, \[or, p, q\], 0, 1, 1, 1)
- check 1 holds(2, \[or, p, q\], 0, 1, 1, 1)
- check 1 holds(2, \[implies, p, \[or, p, q\]\], 1, 1, 1, 1)
- check 1 holds(2, \[implies, \[or, p, q\], never\], 0, 0, 0, 0)
- check 1 holds(1, \[implies, p, never\], 0, 0, 0, 0)
- check 1 holds(2, \[implies, p, never\], 0, 0, 0, 0)
- check 1 holds(2, p, 0, 1, 0, 1)
- check 1 holds(2, q, 0, 0, 1, 1)
- check 1 holds(2, never, 0, 0, 0, 0)
- check 1 holds(3, \[or, p, q\], 0, 1, 1, 1)
- check 1 holds(3, \[implies, p, \[or, p, q\]\], 1, 1, 1, 1)
- check 1 holds(3, \[implies, \[or, p, q\], never\], 0, 0, 0, 0)
- check 1 holds(3, \[implies, p, never\], 0, 0, 0, 0)
- check 1 holds(2, \[or, p, \[implies, p, never\]\], 0, 1, 0, 1)
- check 1 holds(3, \[or, p, \[implies, p, never\]\], 0, 1, 0, 1)
- check 1 holds(3, \[implies, \[implies, \[or, p, q\], never\], never\], 1, 1, 1, 1)
- check 1 holds(3, p, 0, 1, 0, 1)
- check 1 holds(3, q, 0, 0, 1, 1)
- check 1 holds(3, never, 0, 0, 0, 0)
- check 1 holds(4, \[or, p, q\], 0, 1, 1, 1)
- check 1 holds(4, \[implies, p, \[or, p, q\]\], 1, 1, 1, 1)
- check 1 holds(4, \[implies, \[or, p, q\], never\], 0, 0, 0, 0)
- check 1 holds(4, \[implies, p, never\], 0, 0, 0, 0)
- check 1 holds(4, \[or, p, \[implies, p, never\]\], 0, 1, 0, 1)
- check 1 holds(4, \[implies, \[implies, \[or, p, q\], never\], never\], 1, 1, 1, 1)
- check 1 holds(4, p, 0, 1, 0, 1)
- check 1 holds(4, q, 0, 0, 1, 1)
- check 1 holds(4, never, 0, 0, 0, 0)

### truth(?S1, ?T1, \[?U1, ?V1, ?W1, ?X1\])

- truth(0, p, \[0, 1, 0, 1\])
- truth(0, q, \[0, 0, 1, 1\])
- truth(0, never, \[0, 0, 0, 0\])
- truth(1, p, \[0, 1, 0, 1\])
- truth(1, q, \[0, 0, 1, 1\])
- truth(1, never, \[0, 0, 0, 0\])
- truth(1, \[or, p, q\], \[0, 1, 1, 1\])
- truth(2, \[or, p, q\], \[0, 1, 1, 1\])
- truth(2, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])
- truth(2, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])
- truth(1, \[implies, p, never\], \[0, 0, 0, 0\])
- truth(2, \[implies, p, never\], \[0, 0, 0, 0\])
- truth(2, p, \[0, 1, 0, 1\])
- truth(2, q, \[0, 0, 1, 1\])
- truth(2, never, \[0, 0, 0, 0\])
- truth(3, \[or, p, q\], \[0, 1, 1, 1\])
- truth(3, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])
- truth(3, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])
- truth(3, \[implies, p, never\], \[0, 0, 0, 0\])
- truth(2, \[or, p, \[implies, p, never\]\], \[0, 1, 0, 1\])
- truth(3, \[or, p, \[implies, p, never\]\], \[0, 1, 0, 1\])
- truth(3, \[implies, \[implies, \[or, p, q\], never\], never\], \[1, 1, 1, 1\])
- truth(3, p, \[0, 1, 0, 1\])
- truth(3, q, \[0, 0, 1, 1\])
- truth(3, never, \[0, 0, 0, 0\])
- truth(4, \[or, p, q\], \[0, 1, 1, 1\])
- truth(4, \[implies, p, \[or, p, q\]\], \[1, 1, 1, 1\])
- truth(4, \[implies, \[or, p, q\], never\], \[0, 0, 0, 0\])
- truth(4, \[implies, p, never\], \[0, 0, 0, 0\])
- truth(4, \[or, p, \[implies, p, never\]\], \[0, 1, 0, 1\])
- truth(4, \[implies, \[implies, \[or, p, q\], never\], never\], \[1, 1, 1, 1\])
- truth(4, p, \[0, 1, 0, 1\])
- truth(4, q, \[0, 0, 1, 1\])
- truth(4, never, \[0, 0, 0, 0\])

### check 1 fails(?Y1, ?Z1, ?A2, ?B2, ?C2, ?D2)

No answers.

### check 1 holds(0, p, 0, 1, 0, 1)

Yes.

### check 1 holds(0, q, 0, 0, 1, 1)

Yes.

### check 1 holds(0, never, 0, 0, 0, 0)

Yes.

### check 1 holds(1, p, 0, 1, 0, 1)

Yes.

### check 1 holds(1, q, 0, 0, 1, 1)

Yes.

### check 1 holds(1, never, 0, 0, 0, 0)

Yes.

### check 1 holds(1, \[or, p, q\], 0, 1, 1, 1)

Yes.

### check 1 holds(2, \[or, p, q\], 0, 1, 1, 1)

Yes.

### check 1 holds(2, \[implies, p, \[or, p, q\]\], 1, 1, 1, 1)

Yes.

### check 1 holds(2, \[implies, \[or, p, q\], never\], 0, 0, 0, 0)

Yes.

### check 1 holds(1, \[implies, p, never\], 0, 0, 0, 0)

Yes.

### check 1 holds(2, \[implies, p, never\], 0, 0, 0, 0)

Yes.

### check 1 holds(2, p, 0, 1, 0, 1)

Yes.

### check 1 holds(2, q, 0, 0, 1, 1)

Yes.

### check 1 holds(2, never, 0, 0, 0, 0)

Yes.

### check 1 holds(3, \[or, p, q\], 0, 1, 1, 1)

Yes.

### check 1 holds(3, \[implies, p, \[or, p, q\]\], 1, 1, 1, 1)

Yes.

### check 1 holds(3, \[implies, \[or, p, q\], never\], 0, 0, 0, 0)

Yes.

### check 1 holds(3, \[implies, p, never\], 0, 0, 0, 0)

Yes.

### check 1 holds(2, \[or, p, \[implies, p, never\]\], 0, 1, 0, 1)

Yes.

### check 1 holds(3, \[or, p, \[implies, p, never\]\], 0, 1, 0, 1)

Yes.

### check 1 holds(3, \[implies, \[implies, \[or, p, q\], never\], never\], 1, 1, 1, 1)

Yes.

### check 1 holds(3, p, 0, 1, 0, 1)

Yes.

### check 1 holds(3, q, 0, 0, 1, 1)

Yes.

### check 1 holds(3, never, 0, 0, 0, 0)

Yes.

### check 1 holds(4, \[or, p, q\], 0, 1, 1, 1)

Yes.

### check 1 holds(4, \[implies, p, \[or, p, q\]\], 1, 1, 1, 1)

Yes.

### check 1 holds(4, \[implies, \[or, p, q\], never\], 0, 0, 0, 0)

Yes.

### check 1 holds(4, \[implies, p, never\], 0, 0, 0, 0)

Yes.

### check 1 holds(4, \[or, p, \[implies, p, never\]\], 0, 1, 0, 1)

Yes.

### check 1 holds(4, \[implies, \[implies, \[or, p, q\], never\], never\], 1, 1, 1, 1)

Yes.

### check 1 holds(4, p, 0, 1, 0, 1)

Yes.

### check 1 holds(4, q, 0, 0, 1, 1)

Yes.

### check 1 holds(4, never, 0, 0, 0, 0)

Yes.

### check 2 holds(?E2, ?F2, ?G2)

- check 2 holds(p implies p or q, 1, 1)
- check 2 holds(not not (p or q), 1, 1)
- check 2 holds(p or q, 0, 1)
- check 2 holds(p or not p, 0, 1)
- check 2 holds(p at the end, 0, 1)

### check 2 fails(?H2, ?I2, ?J2)

No answers.

### check 2 holds(p implies p or q, 1, 1)

Yes.

### check 2 holds(not not (p or q), 1, 1)

Yes.

### check 2 holds(p or q, 0, 1)

Yes.

### check 2 holds(p or not p, 0, 1)

Yes.

### check 2 holds(p at the end, 0, 1)

Yes.

### decided(p at the end, 0, 1)

Yes.

### decided(p implies p or q, 1, 1)

Yes.

### decided(not not (p or q), 1, 1)

Yes.

### decided(p or q, 0, 1)

Yes.

### decided(p or not p, 0, 1)

Yes.
