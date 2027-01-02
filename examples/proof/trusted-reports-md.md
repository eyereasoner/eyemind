# Proof in Logic Markdown

## Answers

### open(?station, ?report)

- open(North Station, notice)

### unconfirmed(?station, ?issuer)

- unconfirmed(South Station, traveller)

## Check results

### open(?station, ?report)

- [x] open(North Station, notice)

### unconfirmed(?station, ?issuer)

- [x] unconfirmed(South Station, traveller)

## Steps

### question 1(North Station, notice)

Clause 6, line 33:

?station = North Station, ?report = notice

- open(North Station, notice)

### open(North Station, notice)

Clause 4, line 21:

?report = notice, ?issuer = dispatcher, ?station = North Station

- report(notice, dispatcher, \[North Station, open\])
- trusted(dispatcher)

### question 2(South Station, traveller)

Clause 8, line 34:

?station = South Station, ?issuer = traveller

- unconfirmed(South Station, traveller)

### unconfirmed(South Station, traveller)

Clause 5, line 26:

?report = post, ?issuer = traveller, ?station = South Station

- report(post, traveller, \[South Station, open\])
- not trusted(traveller)

### check 1 holds(North Station, notice)

Clause 10, line 40:

?station = North Station, ?report = notice, ?claim = \[North Station, open\]

- open(North Station, notice)
- report(notice, dispatcher, \[North Station, open\])
- North Station in \[North Station, open\]

### check 2 holds(South Station, traveller)

Clause 14, line 47:

?station = South Station, ?issuer = traveller, ?report = ?A, `List0` = "\[\]", `Total0` = 0

- unconfirmed(South Station, traveller)
- every ?A for open(South Station, ?A): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?B, ?C)

- question 1(North Station, notice)

### open(?B, ?C)

- open(North Station, notice)

### question 2(?B, ?C)

- question 2(South Station, traveller)

### unconfirmed(?B, ?C)

- unconfirmed(South Station, traveller)

### check 1 holds(?B, ?C)

- check 1 holds(North Station, notice)

### check 1 fails(?B, ?C)

No answers.

### check 2 holds(?B, ?C)

- check 2 holds(South Station, traveller)

### check 2 fails(?B, ?C)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(North Station, notice)

### open(?C, ?D)

- open(North Station, notice)

### question 2(?E, ?F)

- question 2(South Station, traveller)

### unconfirmed(?G, ?H)

- unconfirmed(South Station, traveller)

### check 1 holds(?I, ?J)

- check 1 holds(North Station, notice)

### md:in(North Station, \[North Station, open\])

Yes.

### md:list(\[North Station, open\])

Yes.

### md:member(North Station, \[North Station, open\])

Yes.

### md:member(North Station, \[open\])

No.

### md:member(North Station, "\[\]")

No.

### check 1 fails(?K, ?L)

No answers.

### check 1 holds(North Station, notice)

Yes.

### check 2 holds(?M, ?N)

- check 2 holds(South Station, traveller)

### open(South Station, ?O)

No answers.

### md:count("\[\]", ?P)

- md:count("\[\]", 0)

### check 2 fails(?Q, ?R)

No answers.

### check 2 holds(South Station, traveller)

Yes.

### open(North Station, notice)

Yes.

### open(South Station, post)

No.

### unconfirmed(North Station, dispatcher)

No.
