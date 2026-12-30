# Proof in Logic Markdown

## Answers

### discount(?person)

- discount(Alice)
- discount(Carol)

## Check results

### discount(?person)

- [x] discount(Alice)
- [x] discount(Carol)

## Steps

### question 1(Alice)

Clause 7, line 31:

?person = Alice

- discount(Alice)

### discount(Alice)

Clause 5, line 19:

?person = Alice, ?age = 16

- passenger(Alice, 16, true)
- ?age must be a number or a date
- 16 \< 18

### question 1(Carol)

Clause 7, line 31:

?person = Carol

- discount(Carol)

### discount(Carol)

Clause 6, line 24:

?person = Carol, ?age = 72

- passenger(Carol, 72, true)
- ?age must be a number or a date
- 72 \>= 65

### check 1 holds(Alice)

Clause 9, line 38:

?person = Alice, ?age = 16

- discount(Alice)
- passenger(Alice, 16, true)
- ?age must be a number
- abs(16 - 41) \> 23

### check 1 holds(Carol)

Clause 9, line 38:

?person = Carol, ?age = 72

- discount(Carol)
- passenger(Carol, 72, true)
- ?age must be a number
- abs(72 - 41) \> 23

## Derived facts

### question 1(?A)

- question 1(Alice)
- question 1(Carol)

### discount(?A)

- discount(Alice)
- discount(Carol)

### check 1 holds(?A)

- check 1 holds(Alice)
- check 1 holds(Carol)

### check 1 fails(?A)

No answers.

## Calls

### question 1(?A)

- question 1(Alice)
- question 1(Carol)

### discount(?B)

- discount(Alice)
- discount(Carol)

### md:ordered(16)

Yes.

### md:number(16)

Yes.

### md:compare(lt, 16, 18)

Yes.

### md:order(16, 18, ?C)

- md:order(16, 18, "\<")

### md:srl\_compare(16, 18, ?D)

- md:srl\_compare(16, 18, "\<")

### md:ordered(42)

Yes.

### md:number(42)

Yes.

### md:compare(lt, 42, 18)

No.

### md:order(42, 18, ?E)

- md:order(42, 18, "\>")

### md:srl\_compare(42, 18, ?F)

- md:srl\_compare(42, 18, "\>")

### md:ordered(72)

Yes.

### md:number(72)

Yes.

### md:compare(lt, 72, 18)

No.

### md:order(72, 18, ?G)

- md:order(72, 18, "\>")

### md:srl\_compare(72, 18, ?H)

- md:srl\_compare(72, 18, "\>")

### md:compare(ge, 16, 65)

No.

### md:order(16, 65, ?I)

- md:order(16, 65, "\<")

### md:srl\_compare(16, 65, ?J)

- md:srl\_compare(16, 65, "\<")

### md:compare(ge, 42, 65)

No.

### md:order(42, 65, ?K)

- md:order(42, 65, "\<")

### md:srl\_compare(42, 65, ?L)

- md:srl\_compare(42, 65, "\<")

### md:compare(ge, 72, 65)

Yes.

### md:order(72, 65, ?M)

- md:order(72, 65, "\>")

### md:srl\_compare(72, 65, ?N)

- md:srl\_compare(72, 65, "\>")

### check 1 holds(?O)

- check 1 holds(Alice)
- check 1 holds(Carol)

### md:compare(gt, md:native(`abs(sub(16, 41))`, \[16\]), 23)

Yes.

### md:eval(md:native(`abs(sub(16, 41))`, \[16\]), ?P)

- md:eval(md:native(`abs(sub(16, 41))`, \[16\]), 25)

### md:all\_native(\[16\])

Yes.

### md:order(25, 23, ?Q)

- md:order(25, 23, "\>")

### md:srl\_compare(25, 23, ?R)

- md:srl\_compare(25, 23, "\>")

### md:compare(gt, md:native(`abs(sub(72, 41))`, \[72\]), 23)

Yes.

### md:eval(md:native(`abs(sub(72, 41))`, \[72\]), ?S)

- md:eval(md:native(`abs(sub(72, 41))`, \[72\]), 31)

### md:all\_native(\[72\])

Yes.

### md:order(31, 23, ?T)

- md:order(31, 23, "\>")

### md:srl\_compare(31, 23, ?U)

- md:srl\_compare(31, 23, "\>")

### check 1 fails(?V)

No answers.

### check 1 holds(Alice)

Yes.

### check 1 holds(Carol)

Yes.

### discount(Alice)

Yes.

### discount(Carol)

Yes.

### discount(Bob)

No.

### discount(David)

No.
