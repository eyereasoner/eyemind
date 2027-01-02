# Proof in Logic Markdown

## Answers

### pacifist(?person)

- pacifist(Ada)

### nonpacifist(?person)

- nonpacifist(Nixon)

## Check results

### pacifist(?person)

- [x] pacifist(Ada)

### nonpacifist(?person)

- [x] nonpacifist(Nixon)

## Steps

### question 1(Ada)

Clause 6, line 32:

?person = Ada

- pacifist(Ada)

### pacifist(Ada)

Clause 5, line 25:

?person = Ada

- member(Ada, Quakers)
- not nonpacifist(Ada)

### nonpacifist(Nixon)

Clause 4, line 19:

?person = Nixon

- member(Nixon, Republicans)

### question 2(Nixon)

Clause 8, line 33:

?person = Nixon

- nonpacifist(Nixon)

### check 1 holds(Ada)

Clause 10, line 39:

?person = Ada

- pacifist(Ada)
- member(Ada, Quakers)
- not member(Ada, Republicans)

### check 2 holds(Nixon)

Clause 14, line 44:

?person = Nixon, ?group = Quakers

- nonpacifist(Nixon)
- member(Nixon, Quakers)
- not pacifist(Nixon)

## Derived facts

### question 1(?A)

- question 1(Ada)

### pacifist(?A)

- pacifist(Ada)

### nonpacifist(?A)

- nonpacifist(Nixon)

### question 2(?A)

- question 2(Nixon)

### check 1 holds(?A)

- check 1 holds(Ada)

### check 1 fails(?A)

No answers.

### check 2 holds(?A)

- check 2 holds(Nixon)

### check 2 fails(?A)

No answers.

## Calls

### question 1(?A)

- question 1(Ada)

### pacifist(?B)

- pacifist(Ada)

### nonpacifist(Nixon)

Yes.

### nonpacifist(Ada)

No.

### question 2(?C)

- question 2(Nixon)

### nonpacifist(?D)

- nonpacifist(Nixon)

### check 1 holds(?E)

- check 1 holds(Ada)

### check 1 fails(?F)

No answers.

### check 1 holds(Ada)

Yes.

### check 2 holds(?G)

- check 2 holds(Nixon)

### pacifist(Nixon)

No.

### check 2 fails(?H)

No answers.

### check 2 holds(Nixon)

Yes.

### pacifist(Ada)

Yes.
