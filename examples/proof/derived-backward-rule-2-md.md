# Proof in Logic Markdown

## Answers

### type(Socrates, ?kind)

- type(Socrates, human)
- type(Socrates, mortal)

### passed(?what)

- passed(test)

## Check results

### type(?who, mortal)

- [x] type(Socrates, mortal)

### passed(?what)

- [x] passed(test)

## Steps

### question 1(human)

Clause 6, line 37:

?kind = human

- type(Socrates, human)

### type(Socrates, human)

Clause 2, line 16:

- lesson(logic)

### question 1(mortal)

Clause 6, line 37:

?kind = mortal

- type(Socrates, mortal)

### type(Socrates, mortal)

Clause 4, line 26:

?who = Socrates, ?kind = human, ?wider = mortal

- type(Socrates, human)
- kind(human, mortal)

### kind(human, mortal)

Clause 3, line 20:

- lesson(logic)

### question 2(test)

Clause 8, line 38:

?what = test

- passed(test)

### passed(test)

Clause 5, line 31:

- type(Socrates, mortal)

### check 1 holds(Socrates)

Clause 10, line 42:

?who = Socrates

- type(Socrates, mortal)
- type(Socrates, human)
- kind(human, mortal)

### check 2 holds(test)

Clause 14, line 47:

?what = test

- passed(test)
- lesson(logic)
- type(Socrates, mortal)

## Derived facts

### question 1(?A)

- question 1(human)
- question 1(mortal)

### type(?A, ?B)

- type(Socrates, human)
- type(Socrates, mortal)

### kind(?A, ?B)

- kind(human, mortal)

### question 2(?A)

- question 2(test)

### passed(?A)

- passed(test)

### check 1 holds(?A)

- check 1 holds(Socrates)

### check 1 fails(?A)

No answers.

### check 2 holds(?A)

- check 2 holds(test)

### check 2 fails(?A)

No answers.

## Calls

### question 1(?A)

- question 1(human)
- question 1(mortal)

### type(Socrates, ?B)

- type(Socrates, human)
- type(Socrates, mortal)

### type(?C, ?D)

- type(Socrates, human)
- type(Socrates, mortal)

### kind(human, ?E)

- kind(human, mortal)

### kind(mortal, ?E)

No answers.

### question 2(?F)

- question 2(test)

### passed(?G)

- passed(test)

### type(Socrates, mortal)

Yes.

### check 1 holds(?H)

- check 1 holds(Socrates)

### type(?I, mortal)

- type(Socrates, mortal)

### type(Socrates, human)

Yes.

### kind(human, mortal)

Yes.

### check 1 fails(?J)

No answers.

### check 1 holds(Socrates)

Yes.

### check 2 holds(?K)

- check 2 holds(test)

### check 2 fails(?L)

No answers.

### check 2 holds(test)

Yes.

### passed(test)

Yes.

### type(mortal, Socrates)

No.
