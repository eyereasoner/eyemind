# Proof in Logic Markdown

## Answers

### cousins(?a, ?b)

- cousins(Dave, Frank)
- cousins(Dave, Grace)
- cousins(Eve, Frank)
- cousins(Eve, Grace)
- cousins(Frank, Dave)
- cousins(Frank, Eve)
- cousins(Grace, Dave)
- cousins(Grace, Eve)
- cousins(Heidi, Judy)
- cousins(Ivan, Judy)
- cousins(Judy, Heidi)
- cousins(Judy, Ivan)

## Check results

### cousins(?a, ?b)

- [x] cousins(Dave, Frank)
- [x] cousins(Dave, Grace)
- [x] cousins(Eve, Frank)
- [x] cousins(Eve, Grace)
- [x] cousins(Frank, Dave)
- [x] cousins(Frank, Eve)
- [x] cousins(Grace, Dave)
- [x] cousins(Grace, Eve)
- [x] cousins(Heidi, Judy)
- [x] cousins(Ivan, Judy)
- [x] cousins(Judy, Heidi)
- [x] cousins(Judy, Ivan)

## Steps

### question 1(Dave, Frank)

Clause 19, line 56:

?a = Dave, ?b = Frank

- cousins(Dave, Frank)

### cousins(Dave, Frank)

Clause 18, line 46:

?a = Dave, ?n = 2, ?b = Frank, ?x = b, ?y = c

- generation(Dave, 2)
- generation(Frank, 2)
- branch(Dave, b)
- branch(Frank, c)
- b \!= c

### generation(Dave, 2)

Clause 16, line 31:

?parent = Bob, ?n = 1, ?child = Dave, ?most = 10, ?next = 2

- generation(Bob, 1)
- parent(Bob, Dave)
- oldest(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 10

### generation(Bob, 1)

Clause 16, line 31:

?parent = Adam, ?n = 0, ?child = Bob, ?most = 10, ?next = 1

- generation(Adam, 0)
- parent(Adam, Bob)
- oldest(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 10

### generation(Adam, 0)

Clause 14, line 26.

### generation(Frank, 2)

Clause 16, line 31:

?parent = Carol, ?n = 1, ?child = Frank, ?most = 10, ?next = 2

- generation(Carol, 1)
- parent(Carol, Frank)
- oldest(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 10

### generation(Carol, 1)

Clause 16, line 31:

?parent = Adam, ?n = 0, ?child = Carol, ?most = 10, ?next = 1

- generation(Adam, 0)
- parent(Adam, Carol)
- oldest(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 10

### branch(Dave, b)

Clause 10, line 21.

### branch(Frank, c)

Clause 12, line 23.

### question 1(Dave, Grace)

Clause 19, line 56:

?a = Dave, ?b = Grace

- cousins(Dave, Grace)

### cousins(Dave, Grace)

Clause 18, line 46:

?a = Dave, ?n = 2, ?b = Grace, ?x = b, ?y = c

- generation(Dave, 2)
- generation(Grace, 2)
- branch(Dave, b)
- branch(Grace, c)
- b \!= c

### generation(Grace, 2)

Clause 16, line 31:

?parent = Carol, ?n = 1, ?child = Grace, ?most = 10, ?next = 2

- generation(Carol, 1)
- parent(Carol, Grace)
- oldest(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 10

### branch(Grace, c)

Clause 13, line 24.

### question 1(Eve, Frank)

Clause 19, line 56:

?a = Eve, ?b = Frank

- cousins(Eve, Frank)

### cousins(Eve, Frank)

Clause 18, line 46:

?a = Eve, ?n = 2, ?b = Frank, ?x = b, ?y = c

- generation(Eve, 2)
- generation(Frank, 2)
- branch(Eve, b)
- branch(Frank, c)
- b \!= c

### generation(Eve, 2)

Clause 16, line 31:

?parent = Bob, ?n = 1, ?child = Eve, ?most = 10, ?next = 2

- generation(Bob, 1)
- parent(Bob, Eve)
- oldest(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 10

### branch(Eve, b)

Clause 11, line 22.

### question 1(Eve, Grace)

Clause 19, line 56:

?a = Eve, ?b = Grace

- cousins(Eve, Grace)

### cousins(Eve, Grace)

Clause 18, line 46:

?a = Eve, ?n = 2, ?b = Grace, ?x = b, ?y = c

- generation(Eve, 2)
- generation(Grace, 2)
- branch(Eve, b)
- branch(Grace, c)
- b \!= c

### question 1(Frank, Dave)

Clause 19, line 56:

?a = Frank, ?b = Dave

- cousins(Frank, Dave)

### cousins(Frank, Dave)

Clause 18, line 46:

?a = Frank, ?n = 2, ?b = Dave, ?x = c, ?y = b

- generation(Frank, 2)
- generation(Dave, 2)
- branch(Frank, c)
- branch(Dave, b)
- c \!= b

### question 1(Frank, Eve)

Clause 19, line 56:

?a = Frank, ?b = Eve

- cousins(Frank, Eve)

### cousins(Frank, Eve)

Clause 18, line 46:

?a = Frank, ?n = 2, ?b = Eve, ?x = c, ?y = b

- generation(Frank, 2)
- generation(Eve, 2)
- branch(Frank, c)
- branch(Eve, b)
- c \!= b

### question 1(Grace, Dave)

Clause 19, line 56:

?a = Grace, ?b = Dave

- cousins(Grace, Dave)

### cousins(Grace, Dave)

Clause 18, line 46:

?a = Grace, ?n = 2, ?b = Dave, ?x = c, ?y = b

- generation(Grace, 2)
- generation(Dave, 2)
- branch(Grace, c)
- branch(Dave, b)
- c \!= b

### question 1(Grace, Eve)

Clause 19, line 56:

?a = Grace, ?b = Eve

- cousins(Grace, Eve)

### cousins(Grace, Eve)

Clause 18, line 46:

?a = Grace, ?n = 2, ?b = Eve, ?x = c, ?y = b

- generation(Grace, 2)
- generation(Eve, 2)
- branch(Grace, c)
- branch(Eve, b)
- c \!= b

### question 1(Heidi, Judy)

Clause 19, line 56:

?a = Heidi, ?b = Judy

- cousins(Heidi, Judy)

### cousins(Heidi, Judy)

Clause 18, line 46:

?a = Heidi, ?n = 3, ?b = Judy, ?x = b, ?y = c

- generation(Heidi, 3)
- generation(Judy, 3)
- branch(Heidi, b)
- branch(Judy, c)
- b \!= c

### generation(Heidi, 3)

Clause 16, line 31:

?parent = Dave, ?n = 2, ?child = Heidi, ?most = 10, ?next = 3

- generation(Dave, 2)
- parent(Dave, Heidi)
- oldest(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 10

### generation(Judy, 3)

Clause 16, line 31:

?parent = Frank, ?n = 2, ?child = Judy, ?most = 10, ?next = 3

- generation(Frank, 2)
- parent(Frank, Judy)
- oldest(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 10

### branch(Heidi, b)

Clause 17, line 41:

?parent = Dave, ?child = Heidi, ?branch = b

- parent(Dave, Heidi)
- branch(Dave, b)

### branch(Judy, c)

Clause 17, line 41:

?parent = Frank, ?child = Judy, ?branch = c

- parent(Frank, Judy)
- branch(Frank, c)

### question 1(Ivan, Judy)

Clause 19, line 56:

?a = Ivan, ?b = Judy

- cousins(Ivan, Judy)

### cousins(Ivan, Judy)

Clause 18, line 46:

?a = Ivan, ?n = 3, ?b = Judy, ?x = b, ?y = c

- generation(Ivan, 3)
- generation(Judy, 3)
- branch(Ivan, b)
- branch(Judy, c)
- b \!= c

### generation(Ivan, 3)

Clause 16, line 31:

?parent = Eve, ?n = 2, ?child = Ivan, ?most = 10, ?next = 3

- generation(Eve, 2)
- parent(Eve, Ivan)
- oldest(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 10

### branch(Ivan, b)

Clause 17, line 41:

?parent = Eve, ?child = Ivan, ?branch = b

- parent(Eve, Ivan)
- branch(Eve, b)

### question 1(Judy, Heidi)

Clause 19, line 56:

?a = Judy, ?b = Heidi

- cousins(Judy, Heidi)

### cousins(Judy, Heidi)

Clause 18, line 46:

?a = Judy, ?n = 3, ?b = Heidi, ?x = c, ?y = b

- generation(Judy, 3)
- generation(Heidi, 3)
- branch(Judy, c)
- branch(Heidi, b)
- c \!= b

### question 1(Judy, Ivan)

Clause 19, line 56:

?a = Judy, ?b = Ivan

- cousins(Judy, Ivan)

### cousins(Judy, Ivan)

Clause 18, line 46:

?a = Judy, ?n = 3, ?b = Ivan, ?x = c, ?y = b

- generation(Judy, 3)
- generation(Ivan, 3)
- branch(Judy, c)
- branch(Ivan, b)
- c \!= b

### check 1 holds(Dave, Frank)

Clause 21, line 62:

?a = Dave, ?b = Frank, ?n = 2, ?p = ?A, `List0` = "\[\]", `Total0` = 0

- cousins(Dave, Frank)
- cousins(Frank, Dave)
- generation(Dave, 2)
- generation(Frank, 2)
- every ?A for parent(?A, Dave), parent(?A, Frank): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Dave, Grace)

Clause 21, line 62:

?a = Dave, ?b = Grace, ?n = 2, ?p = ?A, `List0` = "\[\]", `Total0` = 0

- cousins(Dave, Grace)
- cousins(Grace, Dave)
- generation(Dave, 2)
- generation(Grace, 2)
- every ?A for parent(?A, Dave), parent(?A, Grace): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Eve, Frank)

Clause 21, line 62:

?a = Eve, ?b = Frank, ?n = 2, ?p = ?A, `List0` = "\[\]", `Total0` = 0

- cousins(Eve, Frank)
- cousins(Frank, Eve)
- generation(Eve, 2)
- generation(Frank, 2)
- every ?A for parent(?A, Eve), parent(?A, Frank): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Eve, Grace)

Clause 21, line 62:

?a = Eve, ?b = Grace, ?n = 2, ?p = ?A, `List0` = "\[\]", `Total0` = 0

- cousins(Eve, Grace)
- cousins(Grace, Eve)
- generation(Eve, 2)
- generation(Grace, 2)
- every ?A for parent(?A, Eve), parent(?A, Grace): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Frank, Dave)

Clause 21, line 62:

?a = Frank, ?b = Dave, ?n = 2, ?p = ?A, `List0` = "\[\]", `Total0` = 0

- cousins(Frank, Dave)
- cousins(Dave, Frank)
- generation(Frank, 2)
- generation(Dave, 2)
- every ?A for parent(?A, Frank), parent(?A, Dave): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Frank, Eve)

Clause 21, line 62:

?a = Frank, ?b = Eve, ?n = 2, ?p = ?A, `List0` = "\[\]", `Total0` = 0

- cousins(Frank, Eve)
- cousins(Eve, Frank)
- generation(Frank, 2)
- generation(Eve, 2)
- every ?A for parent(?A, Frank), parent(?A, Eve): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Grace, Dave)

Clause 21, line 62:

?a = Grace, ?b = Dave, ?n = 2, ?p = ?A, `List0` = "\[\]", `Total0` = 0

- cousins(Grace, Dave)
- cousins(Dave, Grace)
- generation(Grace, 2)
- generation(Dave, 2)
- every ?A for parent(?A, Grace), parent(?A, Dave): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Grace, Eve)

Clause 21, line 62:

?a = Grace, ?b = Eve, ?n = 2, ?p = ?A, `List0` = "\[\]", `Total0` = 0

- cousins(Grace, Eve)
- cousins(Eve, Grace)
- generation(Grace, 2)
- generation(Eve, 2)
- every ?A for parent(?A, Grace), parent(?A, Eve): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Heidi, Judy)

Clause 21, line 62:

?a = Heidi, ?b = Judy, ?n = 3, ?p = ?A, `List0` = "\[\]", `Total0` = 0

- cousins(Heidi, Judy)
- cousins(Judy, Heidi)
- generation(Heidi, 3)
- generation(Judy, 3)
- every ?A for parent(?A, Heidi), parent(?A, Judy): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Ivan, Judy)

Clause 21, line 62:

?a = Ivan, ?b = Judy, ?n = 3, ?p = ?A, `List0` = "\[\]", `Total0` = 0

- cousins(Ivan, Judy)
- cousins(Judy, Ivan)
- generation(Ivan, 3)
- generation(Judy, 3)
- every ?A for parent(?A, Ivan), parent(?A, Judy): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Judy, Heidi)

Clause 21, line 62:

?a = Judy, ?b = Heidi, ?n = 3, ?p = ?A, `List0` = "\[\]", `Total0` = 0

- cousins(Judy, Heidi)
- cousins(Heidi, Judy)
- generation(Judy, 3)
- generation(Heidi, 3)
- every ?A for parent(?A, Judy), parent(?A, Heidi): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Judy, Ivan)

Clause 21, line 62:

?a = Judy, ?b = Ivan, ?n = 3, ?p = ?A, `List0` = "\[\]", `Total0` = 0

- cousins(Judy, Ivan)
- cousins(Ivan, Judy)
- generation(Judy, 3)
- generation(Ivan, 3)
- every ?A for parent(?A, Judy), parent(?A, Ivan): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?B, ?C)

- question 1(Dave, Frank)
- question 1(Dave, Grace)
- question 1(Eve, Frank)
- question 1(Eve, Grace)
- question 1(Frank, Dave)
- question 1(Frank, Eve)
- question 1(Grace, Dave)
- question 1(Grace, Eve)
- question 1(Heidi, Judy)
- question 1(Ivan, Judy)
- question 1(Judy, Heidi)
- question 1(Judy, Ivan)

### cousins(?B, ?C)

- cousins(Dave, Frank)
- cousins(Dave, Grace)
- cousins(Eve, Frank)
- cousins(Eve, Grace)
- cousins(Frank, Dave)
- cousins(Frank, Eve)
- cousins(Grace, Dave)
- cousins(Grace, Eve)
- cousins(Heidi, Judy)
- cousins(Ivan, Judy)
- cousins(Judy, Heidi)
- cousins(Judy, Ivan)

### generation(?B, ?C)

- generation(Bob, 1)
- generation(Carol, 1)
- generation(Dave, 2)
- generation(Eve, 2)
- generation(Frank, 2)
- generation(Grace, 2)
- generation(Heidi, 3)
- generation(Ivan, 3)
- generation(Judy, 3)

### branch(?B, ?C)

- branch(Heidi, b)
- branch(Ivan, b)
- branch(Judy, c)

### check 1 holds(?B, ?C)

- check 1 holds(Dave, Frank)
- check 1 holds(Dave, Grace)
- check 1 holds(Eve, Frank)
- check 1 holds(Eve, Grace)
- check 1 holds(Frank, Dave)
- check 1 holds(Frank, Eve)
- check 1 holds(Grace, Dave)
- check 1 holds(Grace, Eve)
- check 1 holds(Heidi, Judy)
- check 1 holds(Ivan, Judy)
- check 1 holds(Judy, Heidi)
- check 1 holds(Judy, Ivan)

### check 1 fails(?B, ?C)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Dave, Frank)
- question 1(Dave, Grace)
- question 1(Eve, Frank)
- question 1(Eve, Grace)
- question 1(Frank, Dave)
- question 1(Frank, Eve)
- question 1(Grace, Dave)
- question 1(Grace, Eve)
- question 1(Heidi, Judy)
- question 1(Ivan, Judy)
- question 1(Judy, Heidi)
- question 1(Judy, Ivan)

### cousins(?C, ?D)

- cousins(Dave, Frank)
- cousins(Dave, Grace)
- cousins(Eve, Frank)
- cousins(Eve, Grace)
- cousins(Frank, Dave)
- cousins(Frank, Eve)
- cousins(Grace, Dave)
- cousins(Grace, Eve)
- cousins(Heidi, Judy)
- cousins(Ivan, Judy)
- cousins(Judy, Heidi)
- cousins(Judy, Ivan)

### generation(?E, ?F)

- generation(Bob, 1)
- generation(Carol, 1)
- generation(Dave, 2)
- generation(Eve, 2)
- generation(Frank, 2)
- generation(Grace, 2)
- generation(Heidi, 3)
- generation(Ivan, 3)
- generation(Judy, 3)
- generation(Adam, 0)

### generation(?G, 1)

- generation(Bob, 1)
- generation(Carol, 1)

### branch(Bob, ?H)

No answers.

### branch(Carol, ?H)

No answers.

### generation(?G, 2)

- generation(Dave, 2)
- generation(Eve, 2)
- generation(Frank, 2)
- generation(Grace, 2)

### branch(Dave, ?H)

- branch(Dave, b)

### branch(Eve, ?I)

- branch(Eve, b)

### branch(Frank, ?I)

- branch(Frank, c)

### branch(Grace, ?I)

- branch(Grace, c)

### generation(?G, 3)

- generation(Heidi, 3)
- generation(Ivan, 3)
- generation(Judy, 3)

### branch(Heidi, ?H)

- branch(Heidi, b)

### branch(Ivan, ?I)

- branch(Ivan, b)

### branch(Judy, ?I)

- branch(Judy, c)

### generation(?G, 0)

- generation(Adam, 0)

### branch(Adam, ?H)

No answers.

### check 1 holds(?J, ?K)

- check 1 holds(Dave, Frank)
- check 1 holds(Dave, Grace)
- check 1 holds(Eve, Frank)
- check 1 holds(Eve, Grace)
- check 1 holds(Frank, Dave)
- check 1 holds(Frank, Eve)
- check 1 holds(Grace, Dave)
- check 1 holds(Grace, Eve)
- check 1 holds(Heidi, Judy)
- check 1 holds(Ivan, Judy)
- check 1 holds(Judy, Heidi)
- check 1 holds(Judy, Ivan)

### cousins(Frank, Dave)

Yes.

### generation(Dave, ?L)

- generation(Dave, 2)

### generation(Frank, 2)

Yes.

### md:count("\[\]", ?M)

- md:count("\[\]", 0)

### cousins(Grace, Dave)

Yes.

### generation(Grace, 2)

Yes.

### cousins(Frank, Eve)

Yes.

### generation(Eve, ?L)

- generation(Eve, 2)

### cousins(Grace, Eve)

Yes.

### cousins(Dave, Frank)

Yes.

### generation(Frank, ?L)

- generation(Frank, 2)

### generation(Dave, 2)

Yes.

### cousins(Eve, Frank)

Yes.

### generation(Eve, 2)

Yes.

### cousins(Dave, Grace)

Yes.

### generation(Grace, ?L)

- generation(Grace, 2)

### cousins(Eve, Grace)

Yes.

### cousins(Judy, Heidi)

Yes.

### generation(Heidi, ?L)

- generation(Heidi, 3)

### generation(Judy, 3)

Yes.

### cousins(Judy, Ivan)

Yes.

### generation(Ivan, ?L)

- generation(Ivan, 3)

### cousins(Heidi, Judy)

Yes.

### generation(Judy, ?L)

- generation(Judy, 3)

### generation(Heidi, 3)

Yes.

### cousins(Ivan, Judy)

Yes.

### generation(Ivan, 3)

Yes.

### check 1 fails(?N, ?O)

No answers.

### check 1 holds(Dave, Frank)

Yes.

### check 1 holds(Dave, Grace)

Yes.

### check 1 holds(Eve, Frank)

Yes.

### check 1 holds(Eve, Grace)

Yes.

### check 1 holds(Frank, Dave)

Yes.

### check 1 holds(Frank, Eve)

Yes.

### check 1 holds(Grace, Dave)

Yes.

### check 1 holds(Grace, Eve)

Yes.

### check 1 holds(Heidi, Judy)

Yes.

### check 1 holds(Ivan, Judy)

Yes.

### check 1 holds(Judy, Heidi)

Yes.

### check 1 holds(Judy, Ivan)

Yes.

### cousins(Dave, Eve)

No.

### cousins(Dave, Judy)

No.
