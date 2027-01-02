# Proof in Logic Markdown

## Answers

### triple(?who, [type], [Mortal])

- triple([Socrates], [type], [Mortal])

## Check results

### triple(?who, [type], [Mortal])

- [x] triple([Socrates], [type], [Mortal])

## Steps

### question 1([Socrates])

Clause 4, line 22:

?who = [Socrates]

- triple([Socrates], [type], [Mortal])

### triple([Socrates], [type], [Mortal])

Clause 3, line 15:

?thing = [Socrates], ?class = [Human], ?wider = [Mortal]

- triple([Socrates], [type], [Human])
- triple([Human], [subclass of], [Mortal])

### triple([Socrates], [type], [Human])

Clause 1, line 10.

### triple([Human], [subclass of], [Mortal])

Clause 2, line 11.

### check 1 holds([Socrates])

Clause 6, line 28:

?who = [Socrates], ?class = [Human]

- triple([Socrates], [type], [Mortal])
- triple([Socrates], [type], [Human])
- triple([Human], [subclass of], [Mortal])

## Derived facts

### question 1(?A)

- question 1([Socrates])

### triple(?A, ?B, ?C)

- triple([Socrates], [type], [Mortal])

### check 1 holds(?A)

- check 1 holds([Socrates])

### check 1 fails(?A)

No answers.

## Calls

### question 1(?A)

- question 1([Socrates])

### triple(?B, [type], [Mortal])

- triple([Socrates], [type], [Mortal])

### triple(?C, [type], ?D)

- triple([Socrates], [type], [Mortal])
- triple([Socrates], [type], [Human])

### triple([Mortal], [subclass of], ?E)

No answers.

### triple([Human], [subclass of], ?E)

- triple([Human], [subclass of], [Mortal])

### check 1 holds(?F)

- check 1 holds([Socrates])

### triple([Socrates], [type], ?G)

- triple([Socrates], [type], [Mortal])
- triple([Socrates], [type], [Human])

### triple([Mortal], [subclass of], [Mortal])

No.

### triple([Human], [subclass of], [Mortal])

Yes.

### check 1 fails(?H)

No answers.

### check 1 holds([Socrates])

Yes.

### triple([Socrates], [type], [Mortal])

Yes.

### triple([Human], [type], [Mortal])

No.

[type]: http://www.w3.org/1999/02/22-rdf-syntax-ns#type
[Mortal]: https://example.org/Mortal
[Socrates]: https://example.org/Socrates
[Human]: https://example.org/Human
[subclass of]: http://www.w3.org/2000/01/rdf-schema#subClassOf
