# Proof in Logic Markdown

## Answers

### acquired(?buyer, ?target)

- acquired(Acme, WidgetCo)

### supports(?first, ?second)

- supports(wire, blog)
- supports(blog, wire)

### leak(?source, ?what)

- leak(tabloid, memo)

### culprit(?source, ?who)

No answers.

### mentions(?source, ?other)

No answers.

## Check results

### acquired(?buyer, ?target)

- [x] acquired(Acme, WidgetCo)

### supports(?first, ?second)

- [x] supports(wire, blog)
- [x] supports(blog, wire)

## Steps

### question 1(Acme, WidgetCo)

Clause 13, line 59:

?buyer = Acme, ?target = WidgetCo

- acquired(Acme, WidgetCo)

### acquired(Acme, WidgetCo)

Clause 8, line 29:

?source = wire, ?buyer = Acme, ?target = WidgetCo

- says(wire, \[Acme, acquired, WidgetCo\])
- trusted(wire)

### question 2(wire, blog)

Clause 15, line 60:

?first = wire, ?second = blog

- supports(wire, blog)

### supports(wire, blog)

Clause 9, line 34:

?first = wire, ?claim = \[Acme, acquired, WidgetCo\], ?second = blog

- says(wire, \[Acme, acquired, WidgetCo\])
- says(blog, \[Acme, acquired, WidgetCo\])
- wire \!= blog

### question 2(blog, wire)

Clause 15, line 60:

?first = blog, ?second = wire

- supports(blog, wire)

### supports(blog, wire)

Clause 9, line 34:

?first = blog, ?claim = \[Acme, acquired, WidgetCo\], ?second = wire

- says(blog, \[Acme, acquired, WidgetCo\])
- says(wire, \[Acme, acquired, WidgetCo\])
- blog \!= wire

### question 3(tabloid, memo)

Clause 17, line 61:

?source = tabloid, ?what = memo

- leak(tabloid, memo)

### leak(tabloid, memo)

Clause 10, line 40:

?source = tabloid, ?who = someone, ?what = memo

- says(tabloid, \[someone, leaked, memo\])

### check 1 holds(Acme, WidgetCo)

Clause 23, line 67:

?buyer = Acme, ?target = WidgetCo

- acquired(Acme, WidgetCo)
- says(wire, \[Acme, acquired, WidgetCo\])

### check 2 holds(wire, blog)

Clause 27, line 73:

?first = wire, ?second = blog, `List0` = "\[\]", `Total0` = 0

- supports(wire, blog)
- supports(blog, wire)
- every "\[\]" for supports(wire, wire): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(blog, wire)

Clause 27, line 73:

?first = blog, ?second = wire, `List0` = "\[\]", `Total0` = 0

- supports(blog, wire)
- supports(wire, blog)
- every "\[\]" for supports(blog, blog): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?A, ?B)

- question 1(Acme, WidgetCo)

### acquired(?A, ?B)

- acquired(Acme, WidgetCo)

### question 2(?A, ?B)

- question 2(wire, blog)
- question 2(blog, wire)

### supports(?A, ?B)

- supports(wire, blog)
- supports(blog, wire)

### question 3(?A, ?B)

- question 3(tabloid, memo)

### leak(?A, ?B)

- leak(tabloid, memo)

### question 4(?A, ?B)

No answers.

### culprit(?A, ?B)

No answers.

### question 5(?A, ?B)

No answers.

### mentions(?A, ?B)

No answers.

### check 1 holds(?A, ?B)

- check 1 holds(Acme, WidgetCo)

### check 1 fails(?A, ?B)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds(wire, blog)
- check 2 holds(blog, wire)

### check 2 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Acme, WidgetCo)

### acquired(?C, ?D)

- acquired(Acme, WidgetCo)

### question 2(?E, ?F)

- question 2(wire, blog)
- question 2(blog, wire)

### supports(?G, ?H)

- supports(wire, blog)
- supports(blog, wire)

### question 3(?I, ?J)

- question 3(tabloid, memo)

### leak(?K, ?L)

- leak(tabloid, memo)

### question 4(?M, ?N)

No answers.

### culprit(?O, ?P)

No answers.

### question 5(?Q, ?R)

No answers.

### mentions(?S, ?T)

No answers.

### md:in(Acme Corporation, \[Acme, acquired, WidgetCo\])

No.

### md:list(\[Acme, acquired, WidgetCo\])

Yes.

### md:member(Acme Corporation, \[Acme, acquired, WidgetCo\])

No.

### md:member(Acme Corporation, \[acquired, WidgetCo\])

No.

### md:member(Acme Corporation, \[WidgetCo\])

No.

### md:member(Acme Corporation, "\[\]")

No.

### md:in(Acme Corporation, \[WidgetCo, acquired, GadgetInc\])

No.

### md:list(\[WidgetCo, acquired, GadgetInc\])

Yes.

### md:member(Acme Corporation, \[WidgetCo, acquired, GadgetInc\])

No.

### md:member(Acme Corporation, \[acquired, GadgetInc\])

No.

### md:member(Acme Corporation, \[GadgetInc\])

No.

### md:in(Acme Corporation, \[someone, leaked, memo\])

No.

### md:list(\[someone, leaked, memo\])

Yes.

### md:member(Acme Corporation, \[someone, leaked, memo\])

No.

### md:member(Acme Corporation, \[leaked, memo\])

No.

### md:member(Acme Corporation, \[memo\])

No.

### check 1 holds(?U, ?V)

- check 1 holds(Acme, WidgetCo)

### check 1 fails(?W, ?X)

No answers.

### check 1 holds(Acme, WidgetCo)

Yes.

### check 2 holds(?Y, ?Z)

- check 2 holds(wire, blog)
- check 2 holds(blog, wire)

### supports(blog, wire)

Yes.

### supports(wire, wire)

No.

### md:count("\[\]", ?A1)

- md:count("\[\]", 0)

### supports(wire, blog)

Yes.

### supports(blog, blog)

No.

### check 2 fails(?B1, ?C1)

No answers.

### check 2 holds(wire, blog)

Yes.

### check 2 holds(blog, wire)

Yes.

### culprit(someone, tabloid)

No.

### mentions(blog, Acme)

No.

### acquired(Acme, WidgetCo)

Yes.

### acquired(WidgetCo, GadgetInc)

No.

### leak(tabloid, memo)

Yes.

### culprit(tabloid, someone)

No.

### mentions(wire, Acme Corporation)

No.
