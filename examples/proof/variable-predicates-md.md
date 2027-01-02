# Proof in Logic Markdown

## Answers

### field(Alice, ?name, ?value, ?from)

- field(Alice, name, Alice, source\_name)
- field(Alice, age, 30, source\_age)

### untranslated(?who, ?word)

- untranslated(Alice, source\_zip)

## Check results

### field(?who, ?ours, ?value, ?theirs)

- [x] field(Alice, name, Alice, source\_name)
- [x] field(Alice, age, 30, source\_age)

### untranslated(?who, ?word)

- [x] untranslated(Alice, source\_zip)

## Steps

### question 1(name, Alice, source\_name)

Clause 9, line 35:

?name = name, ?value = Alice, ?from = source\_name

- field(Alice, name, Alice, source\_name)

### field(Alice, name, Alice, source\_name)

Clause 6, line 19:

?who = Alice, ?theirs = source\_name, ?value = Alice, ?ours = name

- record(Alice, source\_name, Alice)
- means(source\_name, name)

### question 1(age, 30, source\_age)

Clause 9, line 35:

?name = age, ?value = 30, ?from = source\_age

- field(Alice, age, 30, source\_age)

### field(Alice, age, 30, source\_age)

Clause 6, line 19:

?who = Alice, ?theirs = source\_age, ?value = 30, ?ours = age

- record(Alice, source\_age, 30)
- means(source\_age, age)

### question 2(Alice, source\_zip)

Clause 11, line 36:

?who = Alice, ?word = source\_zip

- untranslated(Alice, source\_zip)

### untranslated(Alice, source\_zip)

Clause 8, line 28:

?who = Alice, ?word = source\_zip, ?value = 9000

- record(Alice, source\_zip, 9000)
- not translated(source\_zip)

### translated(source\_name)

Clause 7, line 24:

?word = source\_name, ?ours = name

- means(source\_name, name)

### translated(source\_age)

Clause 7, line 24:

?word = source\_age, ?ours = age

- means(source\_age, age)

### check 1 holds(Alice, name, Alice, source\_name)

Clause 13, line 40:

?who = Alice, ?ours = name, ?value = Alice, ?theirs = source\_name, ?any = ?A, ?word = ?B, `List0` = \[\[Alice, source\_name\]\], `Total0` = 1

- field(Alice, name, Alice, source\_name)
- record(Alice, source\_name, Alice)
- every \[?A, ?B\] for field(Alice, name, ?A, ?B): \[\[Alice, source\_name\]\]
- 1 = count(\[\[Alice, source\_name\]\])
- 1 = 1

### check 1 holds(Alice, age, 30, source\_age)

Clause 13, line 40:

?who = Alice, ?ours = age, ?value = 30, ?theirs = source\_age, ?any = ?A, ?word = ?B, `List0` = \[\[30, source\_age\]\], `Total0` = 1

- field(Alice, age, 30, source\_age)
- record(Alice, source\_age, 30)
- every \[?A, ?B\] for field(Alice, age, ?A, ?B): \[\[30, source\_age\]\]
- 1 = count(\[\[30, source\_age\]\])
- 1 = 1

### check 2 holds(Alice, source\_zip)

Clause 17, line 45:

?who = Alice, ?word = source\_zip, ?value = 9000, ?ours = ?C, `List0` = "\[\]", `Total0` = 0

- untranslated(Alice, source\_zip)
- record(Alice, source\_zip, 9000)
- every ?C for means(source\_zip, ?C): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?D, ?E, ?F)

- question 1(name, Alice, source\_name)
- question 1(age, 30, source\_age)

### field(?D, ?E, ?F, ?G)

- field(Alice, name, Alice, source\_name)
- field(Alice, age, 30, source\_age)

### question 2(?D, ?E)

- question 2(Alice, source\_zip)

### untranslated(?D, ?E)

- untranslated(Alice, source\_zip)

### translated(?D)

- translated(source\_name)
- translated(source\_age)

### check 1 holds(?D, ?E, ?F, ?G)

- check 1 holds(Alice, name, Alice, source\_name)
- check 1 holds(Alice, age, 30, source\_age)

### check 1 fails(?D, ?E, ?F, ?G)

No answers.

### check 2 holds(?D, ?E)

- check 2 holds(Alice, source\_zip)

### check 2 fails(?D, ?E)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(name, Alice, source\_name)
- question 1(age, 30, source\_age)

### field(Alice, ?D, ?E, ?F)

- field(Alice, name, Alice, source\_name)
- field(Alice, age, 30, source\_age)

### question 2(?G, ?H)

- question 2(Alice, source\_zip)

### untranslated(?I, ?J)

- untranslated(Alice, source\_zip)

### translated(source\_name)

Yes.

### translated(source\_age)

Yes.

### translated(source\_zip)

No.

### check 1 holds(?K, ?L, ?M, ?N)

- check 1 holds(Alice, name, Alice, source\_name)
- check 1 holds(Alice, age, 30, source\_age)

### field(?O, ?P, ?Q, ?R)

- field(Alice, name, Alice, source\_name)
- field(Alice, age, 30, source\_age)

### field(Alice, name, ?S, ?T)

- field(Alice, name, Alice, source\_name)

### md:count(\[\[Alice, source\_name\]\], ?U)

- md:count(\[\[Alice, source\_name\]\], 1)

### field(Alice, age, ?S, ?T)

- field(Alice, age, 30, source\_age)

### md:count(\[\[30, source\_age\]\], ?U)

- md:count(\[\[30, source\_age\]\], 1)

### check 1 fails(?V, ?W, ?X, ?Y)

No answers.

### check 1 holds(Alice, name, Alice, source\_name)

Yes.

### check 1 holds(Alice, age, 30, source\_age)

Yes.

### check 2 holds(?Z, ?A1)

- check 2 holds(Alice, source\_zip)

### md:count("\[\]", ?B1)

- md:count("\[\]", 0)

### check 2 fails(?C1, ?D1)

No answers.

### check 2 holds(Alice, source\_zip)

Yes.

### field(Alice, name, Alice, source\_name)

Yes.

### field(Alice, age, 30, source\_age)

Yes.

### untranslated(Alice, source\_zip)

Yes.

### untranslated(Alice, source\_age)

No.
