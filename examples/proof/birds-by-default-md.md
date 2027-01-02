# Proof in Logic Markdown

## Answers

### flies(?bird)

- flies(Tweety)

### grounded(?bird)

- grounded(Polly)

## Check results

### flies(?bird)

- [x] flies(Tweety)

## Steps

### question 1(Tweety)

Clause 7, line 42:

?bird = Tweety

- flies(Tweety)

### flies(Tweety)

Clause 5, line 28:

?bird = Tweety

- bird(Tweety)
- not abnormal(Tweety)

### bird(Tweety)

Clause 1, line 11.

### bird(Polly)

Clause 3, line 18:

?bird = Polly

- penguin(Polly)

### abnormal(Polly)

Clause 4, line 22:

?bird = Polly

- penguin(Polly)

### question 2(Polly)

Clause 9, line 43:

?bird = Polly

- grounded(Polly)

### grounded(Polly)

Clause 6, line 35:

?bird = Polly

- bird(Polly)
- not flies(Polly)

### check 1 holds(Tweety)

Clause 11, line 49:

?bird = Tweety

- flies(Tweety)
- bird(Tweety)
- not penguin(Tweety)
- not grounded(Tweety)

## Derived facts

### question 1(?A)

- question 1(Tweety)

### flies(?A)

- flies(Tweety)

### bird(?A)

- bird(Polly)

### abnormal(?A)

- abnormal(Polly)

### question 2(?A)

- question 2(Polly)

### grounded(?A)

- grounded(Polly)

### check 1 holds(?A)

- check 1 holds(Tweety)

### check 1 fails(?A)

No answers.

## Calls

### question 1(?A)

- question 1(Tweety)

### flies(?B)

- flies(Tweety)

### bird(?C)

- bird(Polly)
- bird(Tweety)

### abnormal(Polly)

Yes.

### abnormal(Tweety)

No.

### question 2(?D)

- question 2(Polly)

### grounded(?E)

- grounded(Polly)

### flies(Polly)

No.

### flies(Tweety)

Yes.

### check 1 holds(?F)

- check 1 holds(Tweety)

### bird(Tweety)

Yes.

### grounded(Tweety)

No.

### check 1 fails(?G)

No answers.

### check 1 holds(Tweety)

Yes.

### grounded(Polly)

Yes.
