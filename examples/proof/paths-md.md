# Proof in Logic Markdown

## Answers

### reaches(?who, Ada)

- reaches(Cara, Ada)
- reaches(Ben, Ada)
- reaches(Ada, Ada)

### reaches(Ben, Ada)

Yes.

## Check results

### reaches(?who, ?goal)

- [x] reaches(Cara, Ada)
- [x] reaches(Ben, Ada)
- [x] reaches(Ada, Ada)

## Steps

### question 1(Cara)

Clause 7, line 32:

?who = Cara

- reaches(Cara, Ada)

### reaches(Cara, Ada)

Clause 5, line 20:

?goal = Ada, ?from = Cara

- goal(Ada)
- follows(Cara, Ada)

### question 1(Ben)

Clause 7, line 32:

?who = Ben

- reaches(Ben, Ada)

### reaches(Ben, Ada)

Clause 6, line 25:

?from = Ben, ?next = Cara, ?goal = Ada

- follows(Ben, Cara)
- reaches(Cara, Ada)

### question 1(Ada)

Clause 7, line 32:

?who = Ada

- reaches(Ada, Ada)

### reaches(Ada, Ada)

Clause 6, line 25:

?from = Ada, ?next = Ben, ?goal = Ada

- follows(Ada, Ben)
- reaches(Ben, Ada)

### "$answer:1"

Clause 9, line 33:

- reaches(Ben, Ada)

### check 1 holds(Cara, Ada)

Clause 11, line 39:

?who = Cara, ?goal = Ada, ?next = Ada

- reaches(Cara, Ada)
- follows(Cara, Ada)
- goal(Ada)

### check 1 holds(Ben, Ada)

Clause 11, line 39:

?who = Ben, ?goal = Ada, ?next = Cara

- reaches(Ben, Ada)
- follows(Ben, Cara)
- goal(Ada)

### check 1 holds(Ada, Ada)

Clause 11, line 39:

?who = Ada, ?goal = Ada, ?next = Ben

- reaches(Ada, Ada)
- follows(Ada, Ben)
- goal(Ada)

## Derived facts

### question 1(?A)

- question 1(Cara)
- question 1(Ben)
- question 1(Ada)

### reaches(?A, ?B)

- reaches(Cara, Ada)
- reaches(Ben, Ada)
- reaches(Ada, Ada)

### "$answer:1"

Yes.

### check 1 holds(?A, ?B)

- check 1 holds(Cara, Ada)
- check 1 holds(Ben, Ada)
- check 1 holds(Ada, Ada)

### check 1 fails(?A, ?B)

No answers.

## Calls

### question 1(?A)

- question 1(Cara)
- question 1(Ben)
- question 1(Ada)

### reaches(?B, Ada)

- reaches(Cara, Ada)
- reaches(Ben, Ada)
- reaches(Ada, Ada)

### reaches(Ben, ?C)

- reaches(Ben, Ada)

### reaches(Cara, ?C)

- reaches(Cara, Ada)

### reaches(Ada, ?C)

- reaches(Ada, Ada)

### "$answer:1"

Yes.

### reaches(Ben, Ada)

Yes.

### check 1 holds(?D, ?E)

- check 1 holds(Cara, Ada)
- check 1 holds(Ben, Ada)
- check 1 holds(Ada, Ada)

### reaches(?F, ?G)

- reaches(Cara, Ada)
- reaches(Ben, Ada)
- reaches(Ada, Ada)

### check 1 fails(?H, ?I)

No answers.

### check 1 holds(Cara, Ada)

Yes.

### check 1 holds(Ben, Ada)

Yes.

### check 1 holds(Ada, Ada)

Yes.

### reaches(Ada, Ada)

Yes.

### reaches(Cara, Ada)

Yes.

### reaches(Ada, Ben)

No.
