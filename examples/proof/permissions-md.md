# Proof in Logic Markdown

## Answers

### allowed(?person, ?action)

- allowed(Alice, read)
- allowed(Alice, write)
- allowed(Bob, read)

## Check results

### allowed(?person, write)

- [x] allowed(Alice, write)

### allowed(?person, ?action)

- [x] allowed(Alice, read)
- [x] allowed(Alice, write)
- [x] allowed(Bob, read)

## Steps

### question 1(Alice, read)

Clause 10, line 34:

?person = Alice, ?action = read

- allowed(Alice, read)

### allowed(Alice, read)

Clause 9, line 27:

?person = Alice, ?action = read

- candidate(Alice, read)
- not suspended(Alice)

### candidate(Alice, read)

Clause 8, line 22:

?person = Alice, ?role = editor, ?action = read

- role(Alice, editor)
- permits(editor, read)

### question 1(Alice, write)

Clause 10, line 34:

?person = Alice, ?action = write

- allowed(Alice, write)

### allowed(Alice, write)

Clause 9, line 27:

?person = Alice, ?action = write

- candidate(Alice, write)
- not suspended(Alice)

### candidate(Alice, write)

Clause 8, line 22:

?person = Alice, ?role = editor, ?action = write

- role(Alice, editor)
- permits(editor, write)

### question 1(Bob, read)

Clause 10, line 34:

?person = Bob, ?action = read

- allowed(Bob, read)

### allowed(Bob, read)

Clause 9, line 27:

?person = Bob, ?action = read

- candidate(Bob, read)
- not suspended(Bob)

### candidate(Bob, read)

Clause 8, line 22:

?person = Bob, ?role = viewer, ?action = read

- role(Bob, viewer)
- permits(viewer, read)

### candidate(Carol, read)

Clause 8, line 22:

?person = Carol, ?role = editor, ?action = read

- role(Carol, editor)
- permits(editor, read)

### candidate(Carol, write)

Clause 8, line 22:

?person = Carol, ?role = editor, ?action = write

- role(Carol, editor)
- permits(editor, write)

### check 1 holds(Alice)

Clause 12, line 40:

?person = Alice

- allowed(Alice, write)
- role(Alice, editor)

### check 2 holds(Alice, read)

Clause 16, line 44:

?person = Alice, ?action = read, ?role = editor

- allowed(Alice, read)
- role(Alice, editor)
- permits(editor, read)
- not suspended(Alice)

### check 2 holds(Alice, write)

Clause 16, line 44:

?person = Alice, ?action = write, ?role = editor

- allowed(Alice, write)
- role(Alice, editor)
- permits(editor, write)
- not suspended(Alice)

### check 2 holds(Bob, read)

Clause 16, line 44:

?person = Bob, ?action = read, ?role = viewer

- allowed(Bob, read)
- role(Bob, viewer)
- permits(viewer, read)
- not suspended(Bob)

## Derived facts

### question 1(?A, ?B)

- question 1(Alice, read)
- question 1(Alice, write)
- question 1(Bob, read)

### allowed(?A, ?B)

- allowed(Alice, read)
- allowed(Alice, write)
- allowed(Bob, read)

### candidate(?A, ?B)

- candidate(Alice, read)
- candidate(Alice, write)
- candidate(Bob, read)
- candidate(Carol, read)
- candidate(Carol, write)

### check 1 holds(?A)

- check 1 holds(Alice)

### check 1 fails(?A)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds(Alice, read)
- check 2 holds(Alice, write)
- check 2 holds(Bob, read)

### check 2 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Alice, read)
- question 1(Alice, write)
- question 1(Bob, read)

### allowed(?C, ?D)

- allowed(Alice, read)
- allowed(Alice, write)
- allowed(Bob, read)

### candidate(?E, ?F)

- candidate(Alice, read)
- candidate(Alice, write)
- candidate(Bob, read)
- candidate(Carol, read)
- candidate(Carol, write)

### check 1 holds(?G)

- check 1 holds(Alice)

### allowed(?H, write)

- allowed(Alice, write)

### check 1 fails(?I)

No answers.

### check 1 holds(Alice)

Yes.

### check 2 holds(?J, ?K)

- check 2 holds(Alice, read)
- check 2 holds(Alice, write)
- check 2 holds(Bob, read)

### check 2 fails(?L, ?M)

No answers.

### check 2 holds(Alice, read)

Yes.

### check 2 holds(Alice, write)

Yes.

### check 2 holds(Bob, read)

Yes.

### allowed(Alice, write)

Yes.

### allowed(Bob, read)

Yes.

### allowed(Bob, write)

No.

### allowed(Carol, read)

No.
