# Proof in Logic Markdown

## Answers

### relative(Lia, ?who)

- relative(Lia, Carl)
- relative(Lia, Noor)

### onlyDaughters(?parent)

- onlyDaughters(Carl)

### noGrandchildren(?parent)

- noGrandchildren(Noor)

### parent(?parent, ?child)

- parent(Ada, Carl)
- parent(Ben, Carl)
- parent(Ben, Eva)
- parent(Carl, Lia)
- parent(Carl, Noor)
- parent(Noor, Finn)

### hasGrandchild(?grandparent)

- hasGrandchild(Ada)
- hasGrandchild(Ben)
- hasGrandchild(Carl)

### mother(?mother, ?child)

- mother(Ada, Carl)
- mother(Noor, Finn)

## Check results

### onlyDaughters(?parent)

- [x] onlyDaughters(Carl)

### noGrandchildren(?parent)

- [x] noGrandchildren(Noor)

### mother(?mother, ?child)

- [x] mother(Ada, Carl)
- [x] mother(Noor, Finn)

### relative(?a, ?b)

- [x] relative(Ada, Carl)
- [x] relative(Ben, Carl)
- [x] relative(Ben, Eva)
- [x] relative(Carl, Lia)
- [x] relative(Carl, Noor)
- [x] relative(Noor, Finn)
- [x] relative(Carl, Ada)
- [x] relative(Carl, Ben)
- [x] relative(Eva, Ben)
- [x] relative(Lia, Carl)
- [x] relative(Noor, Carl)
- [x] relative(Finn, Noor)
- [x] relative(Carl, Eva)
- [x] relative(Eva, Carl)
- [x] relative(Lia, Noor)
- [x] relative(Noor, Lia)

## Steps

### question 1(Carl)

Clause 23, line 79:

?who = Carl

- relative(Lia, Carl)

### relative(Lia, Carl)

Clause 15, line 36:

?b = Carl, ?a = Lia

- parent(Carl, Lia)

### question 1(Noor)

Clause 23, line 79:

?who = Noor

- relative(Lia, Noor)

### relative(Lia, Noor)

Clause 16, line 40:

?parent = Carl, ?a = Lia, ?b = Noor

- parent(Carl, Lia)
- parent(Carl, Noor)
- Lia \!= Noor

### relative(Ada, Carl)

Clause 14, line 32:

?a = Ada, ?b = Carl

- parent(Ada, Carl)

### relative(Ben, Carl)

Clause 14, line 32:

?a = Ben, ?b = Carl

- parent(Ben, Carl)

### relative(Ben, Eva)

Clause 14, line 32:

?a = Ben, ?b = Eva

- parent(Ben, Eva)

### relative(Carl, Lia)

Clause 14, line 32:

?a = Carl, ?b = Lia

- parent(Carl, Lia)

### relative(Carl, Noor)

Clause 14, line 32:

?a = Carl, ?b = Noor

- parent(Carl, Noor)

### relative(Noor, Finn)

Clause 14, line 32:

?a = Noor, ?b = Finn

- parent(Noor, Finn)

### relative(Carl, Ada)

Clause 15, line 36:

?b = Ada, ?a = Carl

- parent(Ada, Carl)

### relative(Carl, Ben)

Clause 15, line 36:

?b = Ben, ?a = Carl

- parent(Ben, Carl)

### relative(Eva, Ben)

Clause 15, line 36:

?b = Ben, ?a = Eva

- parent(Ben, Eva)

### relative(Noor, Carl)

Clause 15, line 36:

?b = Carl, ?a = Noor

- parent(Carl, Noor)

### relative(Finn, Noor)

Clause 15, line 36:

?b = Noor, ?a = Finn

- parent(Noor, Finn)

### relative(Carl, Eva)

Clause 16, line 40:

?parent = Ben, ?a = Carl, ?b = Eva

- parent(Ben, Carl)
- parent(Ben, Eva)
- Carl \!= Eva

### relative(Eva, Carl)

Clause 16, line 40:

?parent = Ben, ?a = Eva, ?b = Carl

- parent(Ben, Eva)
- parent(Ben, Carl)
- Eva \!= Carl

### relative(Noor, Lia)

Clause 16, line 40:

?parent = Carl, ?a = Noor, ?b = Lia

- parent(Carl, Noor)
- parent(Carl, Lia)
- Noor \!= Lia

### question 2(Carl)

Clause 25, line 80:

?parent = Carl

- onlyDaughters(Carl)

### onlyDaughters(Carl)

Clause 18, line 53:

?parent = Carl, ?child = Lia

- parent(Carl, Lia)
- not hasSon(Carl)

### hasSon(Ada)

Clause 17, line 48:

?parent = Ada, ?child = Carl

- parent(Ada, Carl)
- male(Carl)

### hasSon(Ben)

Clause 17, line 48:

?parent = Ben, ?child = Carl

- parent(Ben, Carl)
- male(Carl)

### hasSon(Noor)

Clause 17, line 48:

?parent = Noor, ?child = Finn

- parent(Noor, Finn)
- male(Finn)

### question 3(Noor)

Clause 27, line 81:

?parent = Noor

- noGrandchildren(Noor)

### noGrandchildren(Noor)

Clause 21, line 67:

?parent = Noor, ?child = Finn

- parent(Noor, Finn)
- not hasGrandchild(Noor)

### hasGrandchild(Ada)

Clause 20, line 63:

?parent = Ada, ?child = Lia

- grandparent(Ada, Lia)

### grandparent(Ada, Lia)

Clause 19, line 58:

?a = Ada, ?b = Carl, ?c = Lia

- parent(Ada, Carl)
- parent(Carl, Lia)

### hasGrandchild(Ben)

Clause 20, line 63:

?parent = Ben, ?child = Lia

- grandparent(Ben, Lia)

### grandparent(Ben, Lia)

Clause 19, line 58:

?a = Ben, ?b = Carl, ?c = Lia

- parent(Ben, Carl)
- parent(Carl, Lia)

### hasGrandchild(Carl)

Clause 20, line 63:

?parent = Carl, ?child = Finn

- grandparent(Carl, Finn)

### grandparent(Carl, Finn)

Clause 19, line 58:

?a = Carl, ?b = Noor, ?c = Finn

- parent(Carl, Noor)
- parent(Noor, Finn)

### grandparent(Ada, Noor)

Clause 19, line 58:

?a = Ada, ?b = Carl, ?c = Noor

- parent(Ada, Carl)
- parent(Carl, Noor)

### grandparent(Ben, Noor)

Clause 19, line 58:

?a = Ben, ?b = Carl, ?c = Noor

- parent(Ben, Carl)
- parent(Carl, Noor)

### question 4(Ada, Carl)

Clause 29, line 82:

?parent = Ada, ?child = Carl

- parent(Ada, Carl)

### question 4(Ben, Carl)

Clause 29, line 82:

?parent = Ben, ?child = Carl

- parent(Ben, Carl)

### question 4(Ben, Eva)

Clause 29, line 82:

?parent = Ben, ?child = Eva

- parent(Ben, Eva)

### question 4(Carl, Lia)

Clause 29, line 82:

?parent = Carl, ?child = Lia

- parent(Carl, Lia)

### question 4(Carl, Noor)

Clause 29, line 82:

?parent = Carl, ?child = Noor

- parent(Carl, Noor)

### question 4(Noor, Finn)

Clause 29, line 82:

?parent = Noor, ?child = Finn

- parent(Noor, Finn)

### question 5(Ada)

Clause 31, line 83:

?grandparent = Ada

- hasGrandchild(Ada)

### question 5(Ben)

Clause 31, line 83:

?grandparent = Ben

- hasGrandchild(Ben)

### question 5(Carl)

Clause 31, line 83:

?grandparent = Carl

- hasGrandchild(Carl)

### question 6(Ada, Carl)

Clause 33, line 84:

?mother = Ada, ?child = Carl

- mother(Ada, Carl)

### mother(Ada, Carl)

Clause 22, line 72:

?mother = Ada, ?child = Carl

- parent(Ada, Carl)
- female(Ada)

### question 6(Noor, Finn)

Clause 33, line 84:

?mother = Noor, ?child = Finn

- mother(Noor, Finn)

### mother(Noor, Finn)

Clause 22, line 72:

?mother = Noor, ?child = Finn

- parent(Noor, Finn)
- female(Noor)

### check 1 holds(Carl)

Clause 35, line 90:

?parent = Carl, ?child = Lia, ?c = ?A, `List0` = \[Lia, Noor\], `Total0` = 2, ?c_1 = ?B, `List1` = \[Lia, Noor\]

- onlyDaughters(Carl)
- parent(Carl, Lia)
- every ?A for parent(Carl, ?A), female(?A): \[Lia, Noor\]
- 2 = count(\[Lia, Noor\])
- every ?B for parent(Carl, ?B): \[Lia, Noor\]
- 2 = count(\[Lia, Noor\])

### check 2 holds(Noor)

Clause 39, line 97:

?parent = Noor, ?child = Finn, ?c = ?C, ?g = ?D, `List0` = "\[\]", `Total0` = 0

- noGrandchildren(Noor)
- parent(Noor, Finn)
- every \[?C, ?D\] for parent(Noor, ?C), parent(?C, ?D): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds(Ada, Carl)

Clause 43, line 102:

?mother = Ada, ?child = Carl

- mother(Ada, Carl)
- parent(Ada, Carl)
- not male(Ada)

### check 3 holds(Noor, Finn)

Clause 43, line 102:

?mother = Noor, ?child = Finn

- mother(Noor, Finn)
- parent(Noor, Finn)
- not male(Noor)

### check 4 holds(Ada, Carl)

Clause 47, line 109:

?a = Ada, ?b = Carl

- relative(Ada, Carl)
- relative(Carl, Ada)
- Ada \!= Carl

### check 4 holds(Ben, Carl)

Clause 47, line 109:

?a = Ben, ?b = Carl

- relative(Ben, Carl)
- relative(Carl, Ben)
- Ben \!= Carl

### check 4 holds(Ben, Eva)

Clause 47, line 109:

?a = Ben, ?b = Eva

- relative(Ben, Eva)
- relative(Eva, Ben)
- Ben \!= Eva

### check 4 holds(Carl, Lia)

Clause 47, line 109:

?a = Carl, ?b = Lia

- relative(Carl, Lia)
- relative(Lia, Carl)
- Carl \!= Lia

### check 4 holds(Carl, Noor)

Clause 47, line 109:

?a = Carl, ?b = Noor

- relative(Carl, Noor)
- relative(Noor, Carl)
- Carl \!= Noor

### check 4 holds(Noor, Finn)

Clause 47, line 109:

?a = Noor, ?b = Finn

- relative(Noor, Finn)
- relative(Finn, Noor)
- Noor \!= Finn

### check 4 holds(Carl, Ada)

Clause 47, line 109:

?a = Carl, ?b = Ada

- relative(Carl, Ada)
- relative(Ada, Carl)
- Carl \!= Ada

### check 4 holds(Carl, Ben)

Clause 47, line 109:

?a = Carl, ?b = Ben

- relative(Carl, Ben)
- relative(Ben, Carl)
- Carl \!= Ben

### check 4 holds(Eva, Ben)

Clause 47, line 109:

?a = Eva, ?b = Ben

- relative(Eva, Ben)
- relative(Ben, Eva)
- Eva \!= Ben

### check 4 holds(Lia, Carl)

Clause 47, line 109:

?a = Lia, ?b = Carl

- relative(Lia, Carl)
- relative(Carl, Lia)
- Lia \!= Carl

### check 4 holds(Noor, Carl)

Clause 47, line 109:

?a = Noor, ?b = Carl

- relative(Noor, Carl)
- relative(Carl, Noor)
- Noor \!= Carl

### check 4 holds(Finn, Noor)

Clause 47, line 109:

?a = Finn, ?b = Noor

- relative(Finn, Noor)
- relative(Noor, Finn)
- Finn \!= Noor

### check 4 holds(Carl, Eva)

Clause 47, line 109:

?a = Carl, ?b = Eva

- relative(Carl, Eva)
- relative(Eva, Carl)
- Carl \!= Eva

### check 4 holds(Eva, Carl)

Clause 47, line 109:

?a = Eva, ?b = Carl

- relative(Eva, Carl)
- relative(Carl, Eva)
- Eva \!= Carl

### check 4 holds(Lia, Noor)

Clause 47, line 109:

?a = Lia, ?b = Noor

- relative(Lia, Noor)
- relative(Noor, Lia)
- Lia \!= Noor

### check 4 holds(Noor, Lia)

Clause 47, line 109:

?a = Noor, ?b = Lia

- relative(Noor, Lia)
- relative(Lia, Noor)
- Noor \!= Lia

## Derived facts

### question 1(?E)

- question 1(Carl)
- question 1(Noor)

### relative(?E, ?F)

- relative(Ada, Carl)
- relative(Ben, Carl)
- relative(Ben, Eva)
- relative(Carl, Lia)
- relative(Carl, Noor)
- relative(Noor, Finn)
- relative(Carl, Ada)
- relative(Carl, Ben)
- relative(Eva, Ben)
- relative(Lia, Carl)
- relative(Noor, Carl)
- relative(Finn, Noor)
- relative(Carl, Eva)
- relative(Eva, Carl)
- relative(Lia, Noor)
- relative(Noor, Lia)

### question 2(?E)

- question 2(Carl)

### onlyDaughters(?E)

- onlyDaughters(Carl)

### hasSon(?E)

- hasSon(Ada)
- hasSon(Ben)
- hasSon(Noor)

### question 3(?E)

- question 3(Noor)

### noGrandchildren(?E)

- noGrandchildren(Noor)

### hasGrandchild(?E)

- hasGrandchild(Ada)
- hasGrandchild(Ben)
- hasGrandchild(Carl)

### grandparent(?E, ?F)

- grandparent(Ada, Lia)
- grandparent(Ada, Noor)
- grandparent(Ben, Lia)
- grandparent(Ben, Noor)
- grandparent(Carl, Finn)

### question 4(?E, ?F)

- question 4(Ada, Carl)
- question 4(Ben, Carl)
- question 4(Ben, Eva)
- question 4(Carl, Lia)
- question 4(Carl, Noor)
- question 4(Noor, Finn)

### question 5(?E)

- question 5(Ada)
- question 5(Ben)
- question 5(Carl)

### question 6(?E, ?F)

- question 6(Ada, Carl)
- question 6(Noor, Finn)

### mother(?E, ?F)

- mother(Ada, Carl)
- mother(Noor, Finn)

### check 1 holds(?E)

- check 1 holds(Carl)

### check 1 fails(?E)

No answers.

### check 2 holds(?E)

- check 2 holds(Noor)

### check 2 fails(?E)

No answers.

### check 3 holds(?E, ?F)

- check 3 holds(Ada, Carl)
- check 3 holds(Noor, Finn)

### check 3 fails(?E, ?F)

No answers.

### check 4 holds(?E, ?F)

- check 4 holds(Ada, Carl)
- check 4 holds(Ben, Carl)
- check 4 holds(Ben, Eva)
- check 4 holds(Carl, Lia)
- check 4 holds(Carl, Noor)
- check 4 holds(Noor, Finn)
- check 4 holds(Carl, Ada)
- check 4 holds(Carl, Ben)
- check 4 holds(Eva, Ben)
- check 4 holds(Lia, Carl)
- check 4 holds(Noor, Carl)
- check 4 holds(Finn, Noor)
- check 4 holds(Carl, Eva)
- check 4 holds(Eva, Carl)
- check 4 holds(Lia, Noor)
- check 4 holds(Noor, Lia)

### check 4 fails(?E, ?F)

No answers.

## Calls

### question 1(?A)

- question 1(Carl)
- question 1(Noor)

### relative(Lia, ?B)

- relative(Lia, Carl)
- relative(Lia, Noor)

### question 2(?C)

- question 2(Carl)

### onlyDaughters(?D)

- onlyDaughters(Carl)

### hasSon(Ada)

Yes.

### hasSon(Ben)

Yes.

### hasSon(Carl)

No.

### hasSon(Noor)

Yes.

### question 3(?E)

- question 3(Noor)

### noGrandchildren(?F)

- noGrandchildren(Noor)

### hasGrandchild(Ada)

Yes.

### hasGrandchild(Ben)

Yes.

### hasGrandchild(Carl)

Yes.

### hasGrandchild(Noor)

No.

### grandparent(?G, ?H)

- grandparent(Ada, Lia)
- grandparent(Ada, Noor)
- grandparent(Ben, Lia)
- grandparent(Ben, Noor)
- grandparent(Carl, Finn)

### question 4(?I, ?J)

- question 4(Ada, Carl)
- question 4(Ben, Carl)
- question 4(Ben, Eva)
- question 4(Carl, Lia)
- question 4(Carl, Noor)
- question 4(Noor, Finn)

### question 5(?K)

- question 5(Ada)
- question 5(Ben)
- question 5(Carl)

### hasGrandchild(?L)

- hasGrandchild(Ada)
- hasGrandchild(Ben)
- hasGrandchild(Carl)

### question 6(?M, ?N)

- question 6(Ada, Carl)
- question 6(Noor, Finn)

### mother(?O, ?P)

- mother(Ada, Carl)
- mother(Noor, Finn)

### check 1 holds(?Q)

- check 1 holds(Carl)

### md:count(\[Lia, Noor\], ?R)

- md:count(\[Lia, Noor\], 2)

### md:count(\[Lia, Noor\], 2)

Yes.

### check 1 fails(?S)

No answers.

### check 1 holds(Carl)

Yes.

### check 2 holds(?T)

- check 2 holds(Noor)

### md:count("\[\]", ?U)

- md:count("\[\]", 0)

### check 2 fails(?V)

No answers.

### check 2 holds(Noor)

Yes.

### check 3 holds(?W, ?X)

- check 3 holds(Ada, Carl)
- check 3 holds(Noor, Finn)

### check 3 fails(?Y, ?Z)

No answers.

### check 3 holds(Ada, Carl)

Yes.

### check 3 holds(Noor, Finn)

Yes.

### check 4 holds(?A1, ?B1)

- check 4 holds(Ada, Carl)
- check 4 holds(Ben, Carl)
- check 4 holds(Ben, Eva)
- check 4 holds(Carl, Lia)
- check 4 holds(Carl, Noor)
- check 4 holds(Noor, Finn)
- check 4 holds(Carl, Ada)
- check 4 holds(Carl, Ben)
- check 4 holds(Eva, Ben)
- check 4 holds(Lia, Carl)
- check 4 holds(Noor, Carl)
- check 4 holds(Finn, Noor)
- check 4 holds(Carl, Eva)
- check 4 holds(Eva, Carl)
- check 4 holds(Lia, Noor)
- check 4 holds(Noor, Lia)

### relative(?C1, ?D1)

- relative(Ada, Carl)
- relative(Ben, Carl)
- relative(Ben, Eva)
- relative(Carl, Lia)
- relative(Carl, Noor)
- relative(Noor, Finn)
- relative(Carl, Ada)
- relative(Carl, Ben)
- relative(Eva, Ben)
- relative(Lia, Carl)
- relative(Noor, Carl)
- relative(Finn, Noor)
- relative(Carl, Eva)
- relative(Eva, Carl)
- relative(Lia, Noor)
- relative(Noor, Lia)

### relative(Carl, Ada)

Yes.

### relative(Carl, Ben)

Yes.

### relative(Eva, Ben)

Yes.

### relative(Lia, Carl)

Yes.

### relative(Noor, Carl)

Yes.

### relative(Finn, Noor)

Yes.

### relative(Ada, Carl)

Yes.

### relative(Ben, Carl)

Yes.

### relative(Ben, Eva)

Yes.

### relative(Carl, Lia)

Yes.

### relative(Carl, Noor)

Yes.

### relative(Noor, Finn)

Yes.

### relative(Eva, Carl)

Yes.

### relative(Carl, Eva)

Yes.

### relative(Noor, Lia)

Yes.

### relative(Lia, Noor)

Yes.

### check 4 fails(?E1, ?F1)

No answers.

### check 4 holds(Ada, Carl)

Yes.

### check 4 holds(Ben, Carl)

Yes.

### check 4 holds(Ben, Eva)

Yes.

### check 4 holds(Carl, Lia)

Yes.

### check 4 holds(Carl, Noor)

Yes.

### check 4 holds(Noor, Finn)

Yes.

### check 4 holds(Carl, Ada)

Yes.

### check 4 holds(Carl, Ben)

Yes.

### check 4 holds(Eva, Ben)

Yes.

### check 4 holds(Lia, Carl)

Yes.

### check 4 holds(Noor, Carl)

Yes.

### check 4 holds(Finn, Noor)

Yes.

### check 4 holds(Carl, Eva)

Yes.

### check 4 holds(Eva, Carl)

Yes.

### check 4 holds(Lia, Noor)

Yes.

### check 4 holds(Noor, Lia)

Yes.

### onlyDaughters(Carl)

Yes.

### noGrandchildren(Noor)

Yes.

### relative(Lia, Ada)

No.
