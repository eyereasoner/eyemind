# Proof in Logic Markdown

## Answers

### score(?who, ?score)

- score(sample, 3)
- score(near miss, 2)
- score(complete, 5)
- score(empty, 0)

### qualified(?who)

- qualified(sample)
- qualified(complete)

## Check results

### score(?who, ?score)

- [x] score(sample, 3)
- [x] score(near miss, 2)
- [x] score(complete, 5)
- [x] score(empty, 0)

### qualified(?who)

- [x] qualified(sample)
- [x] qualified(complete)

## Steps

### question 1(sample, 3)

Clause 28, line 64:

?who = sample, ?score = 3

- score(sample, 3)

### score(sample, 3)

Clause 25, line 43:

?who = sample, ?criterion = ?A, `List0` = \[1, 3, 4\], ?score = 3

- submission(sample)
- every ?A for counts(sample, ?A): \[1, 3, 4\]
- 3 = count(\[1, 3, 4\])

### question 1(near miss, 2)

Clause 28, line 64:

?who = near miss, ?score = 2

- score(near miss, 2)

### score(near miss, 2)

Clause 25, line 43:

?who = near miss, ?criterion = ?A, `List0` = \[1, 3\], ?score = 2

- submission(near miss)
- every ?A for counts(near miss, ?A): \[1, 3\]
- 2 = count(\[1, 3\])

### question 1(complete, 5)

Clause 28, line 64:

?who = complete, ?score = 5

- score(complete, 5)

### score(complete, 5)

Clause 25, line 43:

?who = complete, ?criterion = ?A, `List0` = \[1, 2, 3, 4, 5\], ?score = 5

- submission(complete)
- every ?A for counts(complete, ?A): \[1, 2, 3, 4, 5\]
- 5 = count(\[1, 2, 3, 4, 5\])

### question 1(empty, 0)

Clause 28, line 64:

?who = empty, ?score = 0

- score(empty, 0)

### score(empty, 0)

Clause 25, line 43:

?who = empty, ?criterion = ?A, `List0` = "\[\]", ?score = 0

- submission(empty)
- every ?A for counts(empty, ?A): \[\]
- 0 = count(\[\])

### counts(sample, 1)

Clause 24, line 38:

?who = sample, ?criterion = 1

- meets(sample, 1)
- checklist(1)

### counts(sample, 3)

Clause 24, line 38:

?who = sample, ?criterion = 3

- meets(sample, 3)
- checklist(3)

### counts(sample, 4)

Clause 24, line 38:

?who = sample, ?criterion = 4

- meets(sample, 4)
- checklist(4)

### counts(near miss, 1)

Clause 24, line 38:

?who = near miss, ?criterion = 1

- meets(near miss, 1)
- checklist(1)

### counts(near miss, 3)

Clause 24, line 38:

?who = near miss, ?criterion = 3

- meets(near miss, 3)
- checklist(3)

### counts(complete, 1)

Clause 24, line 38:

?who = complete, ?criterion = 1

- meets(complete, 1)
- checklist(1)

### counts(complete, 2)

Clause 24, line 38:

?who = complete, ?criterion = 2

- meets(complete, 2)
- checklist(2)

### counts(complete, 3)

Clause 24, line 38:

?who = complete, ?criterion = 3

- meets(complete, 3)
- checklist(3)

### counts(complete, 4)

Clause 24, line 38:

?who = complete, ?criterion = 4

- meets(complete, 4)
- checklist(4)

### counts(complete, 5)

Clause 24, line 38:

?who = complete, ?criterion = 5

- meets(complete, 5)
- checklist(5)

### question 2(sample)

Clause 30, line 65:

?who = sample

- qualified(sample)

### qualified(sample)

Clause 26, line 48:

?who = sample, ?score = 3, ?needed = 3

- score(sample, 3)
- needed(3)
- ?score must be a number or a date
- ?needed must be a number or a date
- 3 \>= 3

### question 2(complete)

Clause 30, line 65:

?who = complete

- qualified(complete)

### qualified(complete)

Clause 26, line 48:

?who = complete, ?score = 5, ?needed = 3

- score(complete, 5)
- needed(3)
- ?score must be a number or a date
- ?needed must be a number or a date
- 5 \>= 3

### check 1 holds(sample, 3)

Clause 32, line 71:

?who = sample, ?score = 3, ?criterion = ?B, `List0` = \[2, 5\], `Total0` = 2

- score(sample, 3)
- every ?B for missing(sample, ?B): \[2, 5\]
- 2 = count(\[2, 5\])
- ?score must be a number
- 3 + 2 = 5

### check 1 holds(near miss, 2)

Clause 32, line 71:

?who = near miss, ?score = 2, ?criterion = ?B, `List0` = \[2, 4, 5\], `Total0` = 3

- score(near miss, 2)
- every ?B for missing(near miss, ?B): \[2, 4, 5\]
- 3 = count(\[2, 4, 5\])
- ?score must be a number
- 2 + 3 = 5

### check 1 holds(complete, 5)

Clause 32, line 71:

?who = complete, ?score = 5, ?criterion = ?B, `List0` = "\[\]", `Total0` = 0

- score(complete, 5)
- every ?B for missing(complete, ?B): \[\]
- 0 = count(\[\])
- ?score must be a number
- 5 + 0 = 5

### check 1 holds(empty, 0)

Clause 32, line 71:

?who = empty, ?score = 0, ?criterion = ?B, `List0` = \[1, 2, 3, 4, 5\], `Total0` = 5

- score(empty, 0)
- every ?B for missing(empty, ?B): \[1, 2, 3, 4, 5\]
- 5 = count(\[1, 2, 3, 4, 5\])
- ?score must be a number
- 0 + 5 = 5

### missing(sample, 2)

Clause 27, line 56:

?who = sample, ?criterion = 2

- submission(sample)
- checklist(2)
- not meets(sample, 2)

### missing(sample, 5)

Clause 27, line 56:

?who = sample, ?criterion = 5

- submission(sample)
- checklist(5)
- not meets(sample, 5)

### missing(near miss, 2)

Clause 27, line 56:

?who = near miss, ?criterion = 2

- submission(near miss)
- checklist(2)
- not meets(near miss, 2)

### missing(near miss, 4)

Clause 27, line 56:

?who = near miss, ?criterion = 4

- submission(near miss)
- checklist(4)
- not meets(near miss, 4)

### missing(near miss, 5)

Clause 27, line 56:

?who = near miss, ?criterion = 5

- submission(near miss)
- checklist(5)
- not meets(near miss, 5)

### missing(empty, 1)

Clause 27, line 56:

?who = empty, ?criterion = 1

- submission(empty)
- checklist(1)
- not meets(empty, 1)

### missing(empty, 2)

Clause 27, line 56:

?who = empty, ?criterion = 2

- submission(empty)
- checklist(2)
- not meets(empty, 2)

### missing(empty, 3)

Clause 27, line 56:

?who = empty, ?criterion = 3

- submission(empty)
- checklist(3)
- not meets(empty, 3)

### missing(empty, 4)

Clause 27, line 56:

?who = empty, ?criterion = 4

- submission(empty)
- checklist(4)
- not meets(empty, 4)

### missing(empty, 5)

Clause 27, line 56:

?who = empty, ?criterion = 5

- submission(empty)
- checklist(5)
- not meets(empty, 5)

### check 2 holds(sample)

Clause 36, line 77:

?who = sample, ?criterion = ?C, `List0` = \[2, 5\], `Total0` = 2

- qualified(sample)
- every ?C for missing(sample, ?C): \[2, 5\]
- 2 = count(\[2, 5\])
- 2 \<= 2

### check 2 holds(complete)

Clause 36, line 77:

?who = complete, ?criterion = ?C, `List0` = "\[\]", `Total0` = 0

- qualified(complete)
- every ?C for missing(complete, ?C): \[\]
- 0 = count(\[\])
- 0 \<= 2

## Derived facts

### question 1(?D, ?E)

- question 1(sample, 3)
- question 1(near miss, 2)
- question 1(complete, 5)
- question 1(empty, 0)

### score(?D, ?E)

- score(sample, 3)
- score(near miss, 2)
- score(complete, 5)
- score(empty, 0)

### counts(?D, ?E)

- counts(sample, 1)
- counts(sample, 3)
- counts(sample, 4)
- counts(near miss, 1)
- counts(near miss, 3)
- counts(complete, 1)
- counts(complete, 2)
- counts(complete, 3)
- counts(complete, 4)
- counts(complete, 5)

### question 2(?D)

- question 2(sample)
- question 2(complete)

### qualified(?D)

- qualified(sample)
- qualified(complete)

### check 1 holds(?D, ?E)

- check 1 holds(sample, 3)
- check 1 holds(near miss, 2)
- check 1 holds(complete, 5)
- check 1 holds(empty, 0)

### missing(?D, ?E)

- missing(sample, 2)
- missing(sample, 5)
- missing(near miss, 2)
- missing(near miss, 4)
- missing(near miss, 5)
- missing(empty, 1)
- missing(empty, 2)
- missing(empty, 3)
- missing(empty, 4)
- missing(empty, 5)

### check 1 fails(?D, ?E)

No answers.

### check 2 holds(?D)

- check 2 holds(sample)
- check 2 holds(complete)

### check 2 fails(?D)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(sample, 3)
- question 1(near miss, 2)
- question 1(complete, 5)
- question 1(empty, 0)

### score(?C, ?D)

- score(sample, 3)
- score(near miss, 2)
- score(complete, 5)
- score(empty, 0)

### counts(sample, ?E)

- counts(sample, 1)
- counts(sample, 3)
- counts(sample, 4)

### md:count(\[1, 3, 4\], ?F)

- md:count(\[1, 3, 4\], 3)

### counts(near miss, ?E)

- counts(near miss, 1)
- counts(near miss, 3)

### md:count(\[1, 3\], ?F)

- md:count(\[1, 3\], 2)

### counts(complete, ?E)

- counts(complete, 1)
- counts(complete, 2)
- counts(complete, 3)
- counts(complete, 4)
- counts(complete, 5)

### md:count(\[1, 2, 3, 4, 5\], ?F)

- md:count(\[1, 2, 3, 4, 5\], 5)

### counts(empty, ?E)

No answers.

### md:count("\[\]", ?F)

- md:count("\[\]", 0)

### question 2(?G)

- question 2(sample)
- question 2(complete)

### qualified(?H)

- qualified(sample)
- qualified(complete)

### check 1 holds(?I, ?J)

- check 1 holds(sample, 3)
- check 1 holds(near miss, 2)
- check 1 holds(complete, 5)
- check 1 holds(empty, 0)

### missing(sample, ?K)

- missing(sample, 2)
- missing(sample, 5)

### md:count(\[2, 5\], ?L)

- md:count(\[2, 5\], 2)

### missing(near miss, ?K)

- missing(near miss, 2)
- missing(near miss, 4)
- missing(near miss, 5)

### md:count(\[2, 4, 5\], ?L)

- md:count(\[2, 4, 5\], 3)

### missing(complete, ?K)

No answers.

### missing(empty, ?K)

- missing(empty, 1)
- missing(empty, 2)
- missing(empty, 3)
- missing(empty, 4)
- missing(empty, 5)

### check 1 fails(?M, ?N)

No answers.

### check 1 holds(sample, 3)

Yes.

### check 1 holds(near miss, 2)

Yes.

### check 1 holds(complete, 5)

Yes.

### check 1 holds(empty, 0)

Yes.

### check 2 holds(?O)

- check 2 holds(sample)
- check 2 holds(complete)

### check 2 fails(?P)

No answers.

### check 2 holds(sample)

Yes.

### check 2 holds(complete)

Yes.

### score(sample, 3)

Yes.

### score(near miss, 2)

Yes.

### score(complete, 5)

Yes.

### score(empty, 0)

Yes.

### qualified(sample)

Yes.

### qualified(near miss)

No.
