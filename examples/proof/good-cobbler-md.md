# Proof in Logic Markdown

## Answers

### trade(?person, ?trade)

- trade(Joe, cobbler)
- trade(Mia, baker)

### skilled(?person, ?trade)

- skilled(Joe, cobbler)

## Check results

### skilled(?person, ?trade)

- [x] skilled(Joe, cobbler)

### trade(?person, ?trade)

- [x] trade(Joe, cobbler)
- [x] trade(Mia, baker)

## Steps

### question 1(Joe, cobbler)

Clause 5, line 25:

?person = Joe, ?trade = cobbler

- trade(Joe, cobbler)

### trade(Joe, cobbler)

Clause 3, line 15:

?person = Joe, ?quality = good, ?trade = cobbler

- is(Joe, \[good, cobbler\])

### question 1(Mia, baker)

Clause 5, line 25:

?person = Mia, ?trade = baker

- trade(Mia, baker)

### trade(Mia, baker)

Clause 3, line 15:

?person = Mia, ?quality = tired, ?trade = baker

- is(Mia, \[tired, baker\])

### question 2(Joe, cobbler)

Clause 7, line 26:

?person = Joe, ?trade = cobbler

- skilled(Joe, cobbler)

### skilled(Joe, cobbler)

Clause 4, line 19:

?person = Joe, ?trade = cobbler

- is(Joe, \[good, cobbler\])

### check 1 holds(Joe, cobbler)

Clause 9, line 30:

?person = Joe, ?trade = cobbler, ?words = \[good, cobbler\]

- skilled(Joe, cobbler)
- trade(Joe, cobbler)
- is(Joe, \[good, cobbler\])
- good in \[good, cobbler\]

### check 2 holds(Joe, cobbler)

Clause 13, line 36:

?person = Joe, ?trade = cobbler, ?words = \[good, cobbler\]

- trade(Joe, cobbler)
- is(Joe, \[good, cobbler\])
- cobbler in \[good, cobbler\]
- cobbler \!= good

### check 2 holds(Mia, baker)

Clause 13, line 36:

?person = Mia, ?trade = baker, ?words = \[tired, baker\]

- trade(Mia, baker)
- is(Mia, \[tired, baker\])
- baker in \[tired, baker\]
- baker \!= good

## Derived facts

### question 1(?A, ?B)

- question 1(Joe, cobbler)
- question 1(Mia, baker)

### trade(?A, ?B)

- trade(Joe, cobbler)
- trade(Mia, baker)

### question 2(?A, ?B)

- question 2(Joe, cobbler)

### skilled(?A, ?B)

- skilled(Joe, cobbler)

### check 1 holds(?A, ?B)

- check 1 holds(Joe, cobbler)

### check 1 fails(?A, ?B)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds(Joe, cobbler)
- check 2 holds(Mia, baker)

### check 2 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Joe, cobbler)
- question 1(Mia, baker)

### trade(?C, ?D)

- trade(Joe, cobbler)
- trade(Mia, baker)

### question 2(?E, ?F)

- question 2(Joe, cobbler)

### skilled(?G, ?H)

- skilled(Joe, cobbler)

### check 1 holds(?I, ?J)

- check 1 holds(Joe, cobbler)

### trade(Joe, cobbler)

Yes.

### md:in(good, \[good, cobbler\])

Yes.

### md:list(\[good, cobbler\])

Yes.

### md:member(good, \[good, cobbler\])

Yes.

### md:member(good, \[cobbler\])

No.

### md:member(good, "\[\]")

No.

### check 1 fails(?K, ?L)

No answers.

### check 1 holds(Joe, cobbler)

Yes.

### check 2 holds(?M, ?N)

- check 2 holds(Joe, cobbler)
- check 2 holds(Mia, baker)

### md:in(cobbler, \[good, cobbler\])

Yes.

### md:member(cobbler, \[good, cobbler\])

Yes.

### md:member(cobbler, \[cobbler\])

Yes.

### md:member(cobbler, "\[\]")

No.

### md:in(baker, \[tired, baker\])

Yes.

### md:list(\[tired, baker\])

Yes.

### md:member(baker, \[tired, baker\])

Yes.

### md:member(baker, \[baker\])

Yes.

### md:member(baker, "\[\]")

No.

### check 2 fails(?O, ?P)

No answers.

### check 2 holds(Joe, cobbler)

Yes.

### check 2 holds(Mia, baker)

Yes.

### skilled(Joe, cobbler)

Yes.

### trade(Mia, baker)

Yes.

### skilled(Mia, baker)

No.
