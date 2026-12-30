# Proof in Logic Markdown

## Answers

### [type]([Socrates], ?class)

- [type]([Socrates], [Mortal])
- [type]([Socrates], [Human])

## Check results

### [type](?human, [Human])

- [x] [type]([Socrates], [Human])

## Steps

### question 1([Mortal])

Clause 4, line 24:

?class = [Mortal]

- [type]([Socrates], [Mortal])

### [type]([Socrates], [Mortal])

Clause 3, line 17:

?thing = [Socrates], ?part = [Human], ?class = [Mortal]

- [type]([Socrates], [Human])
- [subclass of]([Human], [Mortal])

### [type]([Socrates], [Human])

Clause 1, line 10.

### question 1([Human])

Clause 4, line 24:

?class = [Human]

- [type]([Socrates], [Human])

### check 1 holds([Socrates])

Clause 6, line 30:

?human = [Socrates]

- [type]([Socrates], [Human])
- [type]([Socrates], [Mortal])

## Derived facts

### question 1(?A)

- question 1([Mortal])
- question 1([Human])

### [type](?A, ?B)

- [type]([Socrates], [Mortal])

### check 1 holds(?A)

- check 1 holds([Socrates])

### check 1 fails(?A)

No answers.

## Calls

### question 1(?A)

- question 1([Mortal])
- question 1([Human])

### [type]([Socrates], ?B)

- [type]([Socrates], [Mortal])
- [type]([Socrates], [Human])

### [type](?C, ?D)

- [type]([Socrates], [Mortal])
- [type]([Socrates], [Human])

### check 1 holds(?E)

- check 1 holds([Socrates])

### [type](?F, [Human])

- [type]([Socrates], [Human])

### [type]([Socrates], [Mortal])

Yes.

### check 1 fails(?G)

No answers.

### check 1 holds([Socrates])

Yes.

### [type]([Human], [Mortal])

No.

[type]: http://www.w3.org/1999/02/22-rdf-syntax-ns#type
[Socrates]: http://example.org/socrates#Socrates
[Mortal]: http://example.org/socrates#Mortal
[Human]: http://example.org/socrates#Human
[subclass of]: http://www.w3.org/2000/01/rdf-schema#subClassOf
