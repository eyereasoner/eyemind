# Proof in Logic Markdown

## Answers

### says(Bob, ?relation, ?who)

- says(Bob, child of, Alice)
- says(Bob, pupil of, Carol)

### parent(?child, ?parent)

- parent(Bob, Alice)

## Check results

### parent(?child, ?parent)

- [x] parent(Bob, Alice)

### says(?x, ?relation, ?y)

- [x] says(Bob, child of, Alice)
- [x] says(Bob, pupil of, Carol)
- [x] says(Alice, parent of, Bob)
- [x] says(Carol, teacher of, Bob)

## Steps

### question 1(child of, Alice)

Clause 8, line 36:

?relation = child of, ?who = Alice

- says(Bob, child of, Alice)

### says(Bob, child of, Alice)

Clause 5, line 20:

?one = parent of, ?other = child of, ?x = Alice, ?y = Bob

- opposite(parent of, child of)
- says(Alice, parent of, Bob)

### says(Alice, parent of, Bob)

Clause 3, line 13.

### question 1(pupil of, Carol)

Clause 8, line 36:

?relation = pupil of, ?who = Carol

- says(Bob, pupil of, Carol)

### says(Bob, pupil of, Carol)

Clause 5, line 20:

?one = teacher of, ?other = pupil of, ?x = Carol, ?y = Bob

- opposite(teacher of, pupil of)
- says(Carol, teacher of, Bob)

### says(Carol, teacher of, Bob)

Clause 4, line 14.

### question 2(Bob, Alice)

Clause 10, line 37:

?child = Bob, ?parent = Alice

- parent(Bob, Alice)

### parent(Bob, Alice)

Clause 7, line 30:

?child = Bob, ?parent = Alice

- says(Bob, child of, Alice)

### check 1 holds(Bob, Alice)

Clause 12, line 41:

?child = Bob, ?parent = Alice

- parent(Bob, Alice)
- says(Alice, parent of, Bob)

### check 2 holds(Bob, child of, Alice)

Clause 16, line 45:

?x = Bob, ?relation = child of, ?y = Alice, ?opposite = parent of

- says(Bob, child of, Alice)
- says(Alice, parent of, Bob)
- parent of \!= child of

### check 2 holds(Bob, pupil of, Carol)

Clause 16, line 45:

?x = Bob, ?relation = pupil of, ?y = Carol, ?opposite = teacher of

- says(Bob, pupil of, Carol)
- says(Carol, teacher of, Bob)
- teacher of \!= pupil of

### check 2 holds(Alice, parent of, Bob)

Clause 16, line 45:

?x = Alice, ?relation = parent of, ?y = Bob, ?opposite = child of

- says(Alice, parent of, Bob)
- says(Bob, child of, Alice)
- child of \!= parent of

### check 2 holds(Carol, teacher of, Bob)

Clause 16, line 45:

?x = Carol, ?relation = teacher of, ?y = Bob, ?opposite = pupil of

- says(Carol, teacher of, Bob)
- says(Bob, pupil of, Carol)
- pupil of \!= teacher of

## Derived facts

### question 1(?A, ?B)

- question 1(child of, Alice)
- question 1(pupil of, Carol)

### says(?A, ?B, ?C)

- says(Bob, child of, Alice)
- says(Bob, pupil of, Carol)

### question 2(?A, ?B)

- question 2(Bob, Alice)

### parent(?A, ?B)

- parent(Bob, Alice)

### check 1 holds(?A, ?B)

- check 1 holds(Bob, Alice)

### check 1 fails(?A, ?B)

No answers.

### check 2 holds(?A, ?B, ?C)

- check 2 holds(Bob, child of, Alice)
- check 2 holds(Bob, pupil of, Carol)
- check 2 holds(Alice, parent of, Bob)
- check 2 holds(Carol, teacher of, Bob)

### check 2 fails(?A, ?B, ?C)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(child of, Alice)
- question 1(pupil of, Carol)

### says(Bob, ?C, ?D)

- says(Bob, child of, Alice)
- says(Bob, pupil of, Carol)

### says(?E, parent of, ?F)

- says(Alice, parent of, Bob)

### says(?E, teacher of, ?F)

- says(Carol, teacher of, Bob)

### says(?G, child of, ?H)

- says(Bob, child of, Alice)

### says(?G, pupil of, ?H)

- says(Bob, pupil of, Carol)

### question 2(?I, ?J)

- question 2(Bob, Alice)

### parent(?K, ?L)

- parent(Bob, Alice)

### check 1 holds(?M, ?N)

- check 1 holds(Bob, Alice)

### says(Alice, parent of, Bob)

Yes.

### check 1 fails(?O, ?P)

No answers.

### check 1 holds(Bob, Alice)

Yes.

### check 2 holds(?Q, ?R, ?S)

- check 2 holds(Bob, child of, Alice)
- check 2 holds(Bob, pupil of, Carol)
- check 2 holds(Alice, parent of, Bob)
- check 2 holds(Carol, teacher of, Bob)

### says(?T, ?U, ?V)

- says(Bob, child of, Alice)
- says(Bob, pupil of, Carol)
- says(Alice, parent of, Bob)
- says(Carol, teacher of, Bob)

### says(Alice, ?W, Bob)

- says(Alice, parent of, Bob)

### says(Carol, ?W, Bob)

- says(Carol, teacher of, Bob)

### says(Bob, ?W, Alice)

- says(Bob, child of, Alice)

### says(Bob, ?W, Carol)

- says(Bob, pupil of, Carol)

### check 2 fails(?X, ?Y, ?Z)

No answers.

### check 2 holds(Bob, child of, Alice)

Yes.

### check 2 holds(Bob, pupil of, Carol)

Yes.

### check 2 holds(Alice, parent of, Bob)

Yes.

### check 2 holds(Carol, teacher of, Bob)

Yes.

### parent(Bob, Alice)

Yes.

### says(Bob, pupil of, Carol)

Yes.

### parent(Alice, Bob)

No.
