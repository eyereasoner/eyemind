# Proof in Logic Markdown

## Answers

### new(?s, ?p, ?o)

- new(cat, is a kind of, animal)
- new(Koko, is a, mammal)
- new(Koko, is a, animal)
- new(Alice, is related to, Bob)
- new(Alice, is a, person)
- new(Bob, is a, person)

## Check results

### new(?s, ?p, ?o)

- [x] new(cat, is a kind of, animal)
- [x] new(Koko, is a, mammal)
- [x] new(Koko, is a, animal)
- [x] new(Alice, is related to, Bob)
- [x] new(Alice, is a, person)
- [x] new(Bob, is a, person)

## Steps

### question 1(cat, is a kind of, animal)

Clause 15, line 68:

?s = cat, ?p = is a kind of, ?o = animal

- new(cat, is a kind of, animal)

### new(cat, is a kind of, animal)

Clause 14, line 61:

?s = cat, ?p = is a kind of, ?o = animal

- holds(cat, is a kind of, animal)
- not says(cat, is a kind of, animal)

### holds(cat, is a kind of, animal)

Clause 9, line 32:

?a = cat, ?b = mammal, ?c = animal

- holds(cat, is a kind of, mammal)
- holds(mammal, is a kind of, animal)

### holds(cat, is a kind of, mammal)

Clause 8, line 26:

?s = cat, ?p = is a kind of, ?o = mammal

- says(cat, is a kind of, mammal)

### holds(mammal, is a kind of, animal)

Clause 8, line 26:

?s = mammal, ?p = is a kind of, ?o = animal

- says(mammal, is a kind of, animal)

### question 1(Koko, is a, mammal)

Clause 15, line 68:

?s = Koko, ?p = is a, ?o = mammal

- new(Koko, is a, mammal)

### new(Koko, is a, mammal)

Clause 14, line 61:

?s = Koko, ?p = is a, ?o = mammal

- holds(Koko, is a, mammal)
- not says(Koko, is a, mammal)

### holds(Koko, is a, mammal)

Clause 10, line 37:

?x = Koko, ?a = cat, ?b = mammal

- holds(Koko, is a, cat)
- holds(cat, is a kind of, mammal)

### holds(Koko, is a, cat)

Clause 8, line 26:

?s = Koko, ?p = is a, ?o = cat

- says(Koko, is a, cat)

### question 1(Koko, is a, animal)

Clause 15, line 68:

?s = Koko, ?p = is a, ?o = animal

- new(Koko, is a, animal)

### new(Koko, is a, animal)

Clause 14, line 61:

?s = Koko, ?p = is a, ?o = animal

- holds(Koko, is a, animal)
- not says(Koko, is a, animal)

### holds(Koko, is a, animal)

Clause 10, line 37:

?x = Koko, ?a = cat, ?b = animal

- holds(Koko, is a, cat)
- holds(cat, is a kind of, animal)

### question 1(Alice, is related to, Bob)

Clause 15, line 68:

?s = Alice, ?p = is related to, ?o = Bob

- new(Alice, is related to, Bob)

### new(Alice, is related to, Bob)

Clause 14, line 61:

?s = Alice, ?p = is related to, ?o = Bob

- holds(Alice, is related to, Bob)
- not says(Alice, is related to, Bob)

### holds(Alice, is related to, Bob)

Clause 11, line 44:

?s = Alice, ?p = is a parent of, ?o = Bob, ?q = is related to

- holds(Alice, is a parent of, Bob)
- holds(is a parent of, is a way to say, is related to)

### holds(Alice, is a parent of, Bob)

Clause 8, line 26:

?s = Alice, ?p = is a parent of, ?o = Bob

- says(Alice, is a parent of, Bob)

### holds(is a parent of, is a way to say, is related to)

Clause 8, line 26:

?s = is a parent of, ?p = is a way to say, ?o = is related to

- says(is a parent of, is a way to say, is related to)

### question 1(Alice, is a, person)

Clause 15, line 68:

?s = Alice, ?p = is a, ?o = person

- new(Alice, is a, person)

### new(Alice, is a, person)

Clause 14, line 61:

?s = Alice, ?p = is a, ?o = person

- holds(Alice, is a, person)
- not says(Alice, is a, person)

### holds(Alice, is a, person)

Clause 12, line 51:

?s = Alice, ?p = is a parent of, ?o = Bob, ?class = person

- holds(Alice, is a parent of, Bob)
- holds(is a parent of, is said of a, person)

### holds(is a parent of, is said of a, person)

Clause 8, line 26:

?s = is a parent of, ?p = is said of a, ?o = person

- says(is a parent of, is said of a, person)

### question 1(Bob, is a, person)

Clause 15, line 68:

?s = Bob, ?p = is a, ?o = person

- new(Bob, is a, person)

### new(Bob, is a, person)

Clause 14, line 61:

?s = Bob, ?p = is a, ?o = person

- holds(Bob, is a, person)
- not says(Bob, is a, person)

### holds(Bob, is a, person)

Clause 13, line 56:

?s = Alice, ?p = is a parent of, ?o = Bob, ?class = person

- holds(Alice, is a parent of, Bob)
- holds(is a parent of, leads to a, person)

### holds(is a parent of, leads to a, person)

Clause 8, line 26:

?s = is a parent of, ?p = leads to a, ?o = person

- says(is a parent of, leads to a, person)

### check 1 holds(cat, is a kind of, animal)

Clause 17, line 74:

?s = cat, ?p = is a kind of, ?o = animal, `List0` = "\[\]", `Total0` = 0

- new(cat, is a kind of, animal)
- holds(cat, is a kind of, animal)
- every "\[\]" for says(cat, is a kind of, animal): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Koko, is a, mammal)

Clause 17, line 74:

?s = Koko, ?p = is a, ?o = mammal, `List0` = "\[\]", `Total0` = 0

- new(Koko, is a, mammal)
- holds(Koko, is a, mammal)
- every "\[\]" for says(Koko, is a, mammal): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Koko, is a, animal)

Clause 17, line 74:

?s = Koko, ?p = is a, ?o = animal, `List0` = "\[\]", `Total0` = 0

- new(Koko, is a, animal)
- holds(Koko, is a, animal)
- every "\[\]" for says(Koko, is a, animal): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Alice, is related to, Bob)

Clause 17, line 74:

?s = Alice, ?p = is related to, ?o = Bob, `List0` = "\[\]", `Total0` = 0

- new(Alice, is related to, Bob)
- holds(Alice, is related to, Bob)
- every "\[\]" for says(Alice, is related to, Bob): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Alice, is a, person)

Clause 17, line 74:

?s = Alice, ?p = is a, ?o = person, `List0` = "\[\]", `Total0` = 0

- new(Alice, is a, person)
- holds(Alice, is a, person)
- every "\[\]" for says(Alice, is a, person): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Bob, is a, person)

Clause 17, line 74:

?s = Bob, ?p = is a, ?o = person, `List0` = "\[\]", `Total0` = 0

- new(Bob, is a, person)
- holds(Bob, is a, person)
- every "\[\]" for says(Bob, is a, person): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?A, ?B, ?C)

- question 1(cat, is a kind of, animal)
- question 1(Koko, is a, mammal)
- question 1(Koko, is a, animal)
- question 1(Alice, is related to, Bob)
- question 1(Alice, is a, person)
- question 1(Bob, is a, person)

### new(?A, ?B, ?C)

- new(cat, is a kind of, animal)
- new(Koko, is a, mammal)
- new(Koko, is a, animal)
- new(Alice, is related to, Bob)
- new(Alice, is a, person)
- new(Bob, is a, person)

### holds(?A, ?B, ?C)

- holds(cat, is a kind of, mammal)
- holds(mammal, is a kind of, animal)
- holds(is a parent of, is a way to say, is related to)
- holds(is a parent of, is said of a, person)
- holds(is a parent of, leads to a, person)
- holds(Koko, is a, cat)
- holds(Alice, is a parent of, Bob)
- holds(cat, is a kind of, animal)
- holds(Koko, is a, mammal)
- holds(Koko, is a, animal)
- holds(Alice, is related to, Bob)
- holds(Alice, is a, person)
- holds(Bob, is a, person)

### check 1 holds(?A, ?B, ?C)

- check 1 holds(cat, is a kind of, animal)
- check 1 holds(Koko, is a, mammal)
- check 1 holds(Koko, is a, animal)
- check 1 holds(Alice, is related to, Bob)
- check 1 holds(Alice, is a, person)
- check 1 holds(Bob, is a, person)

### check 1 fails(?A, ?B, ?C)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(cat, is a kind of, animal)
- question 1(Koko, is a, mammal)
- question 1(Koko, is a, animal)
- question 1(Alice, is related to, Bob)
- question 1(Alice, is a, person)
- question 1(Bob, is a, person)

### new(?D, ?E, ?F)

- new(cat, is a kind of, animal)
- new(Koko, is a, mammal)
- new(Koko, is a, animal)
- new(Alice, is related to, Bob)
- new(Alice, is a, person)
- new(Bob, is a, person)

### holds(?G, ?H, ?I)

- holds(cat, is a kind of, mammal)
- holds(mammal, is a kind of, animal)
- holds(is a parent of, is a way to say, is related to)
- holds(is a parent of, is said of a, person)
- holds(is a parent of, leads to a, person)
- holds(Koko, is a, cat)
- holds(Alice, is a parent of, Bob)
- holds(cat, is a kind of, animal)
- holds(Koko, is a, mammal)
- holds(Koko, is a, animal)
- holds(Alice, is related to, Bob)
- holds(Alice, is a, person)
- holds(Bob, is a, person)

### holds(?J, is a kind of, ?K)

- holds(cat, is a kind of, mammal)
- holds(mammal, is a kind of, animal)
- holds(cat, is a kind of, animal)

### holds(mammal, is a kind of, ?L)

- holds(mammal, is a kind of, animal)

### holds(animal, is a kind of, ?L)

No answers.

### holds(?M, is a, ?N)

- holds(Koko, is a, cat)
- holds(Koko, is a, mammal)
- holds(Koko, is a, animal)
- holds(Alice, is a, person)
- holds(Bob, is a, person)

### holds(cat, is a kind of, ?O)

- holds(cat, is a kind of, mammal)
- holds(cat, is a kind of, animal)

### holds(person, is a kind of, ?O)

No answers.

### holds(is a kind of, is a way to say, ?P)

No answers.

### holds(is a way to say, is a way to say, ?P)

No answers.

### holds(is said of a, is a way to say, ?P)

No answers.

### holds(leads to a, is a way to say, ?P)

No answers.

### holds(is a, is a way to say, ?P)

No answers.

### holds(is a parent of, is a way to say, ?P)

- holds(is a parent of, is a way to say, is related to)

### holds(is related to, is a way to say, ?P)

No answers.

### holds(is a kind of, is said of a, ?Q)

No answers.

### holds(is a way to say, is said of a, ?Q)

No answers.

### holds(is said of a, is said of a, ?Q)

No answers.

### holds(leads to a, is said of a, ?Q)

No answers.

### holds(is a, is said of a, ?Q)

No answers.

### holds(is a parent of, is said of a, ?Q)

- holds(is a parent of, is said of a, person)

### holds(is related to, is said of a, ?Q)

No answers.

### holds(is a kind of, leads to a, ?R)

No answers.

### holds(is a way to say, leads to a, ?R)

No answers.

### holds(is said of a, leads to a, ?R)

No answers.

### holds(leads to a, leads to a, ?R)

No answers.

### holds(is a, leads to a, ?R)

No answers.

### holds(is a parent of, leads to a, ?R)

- holds(is a parent of, leads to a, person)

### holds(is related to, leads to a, ?R)

No answers.

### check 1 holds(?S, ?T, ?U)

- check 1 holds(cat, is a kind of, animal)
- check 1 holds(Koko, is a, mammal)
- check 1 holds(Koko, is a, animal)
- check 1 holds(Alice, is related to, Bob)
- check 1 holds(Alice, is a, person)
- check 1 holds(Bob, is a, person)

### holds(cat, is a kind of, animal)

Yes.

### md:count("\[\]", ?V)

- md:count("\[\]", 0)

### holds(Koko, is a, mammal)

Yes.

### holds(Koko, is a, animal)

Yes.

### holds(Alice, is related to, Bob)

Yes.

### holds(Alice, is a, person)

Yes.

### holds(Bob, is a, person)

Yes.

### check 1 fails(?W, ?X, ?Y)

No answers.

### check 1 holds(cat, is a kind of, animal)

Yes.

### check 1 holds(Koko, is a, mammal)

Yes.

### check 1 holds(Koko, is a, animal)

Yes.

### check 1 holds(Alice, is related to, Bob)

Yes.

### check 1 holds(Alice, is a, person)

Yes.

### check 1 holds(Bob, is a, person)

Yes.

### new(Koko, is a, animal)

Yes.

### new(Alice, is related to, Bob)

Yes.

### new(Bob, is a, person)

Yes.

### new(Koko, is a, mammal)

Yes.

### new(Alice, is a, person)

Yes.

### new(cat, is a kind of, animal)

Yes.

### new(Koko, is a, person)

No.

### new(Koko, is a, cat)

No.

### new(Bob, is related to, Alice)

No.
