# Proof in Logic Markdown

## Answers

### score([Milan], ?score, ?report)

- score([Milan], 4, [original])
- score([Milan], 6, [corrected])

### different(?who, ?one, ?other)

- different([Milan], [original], [corrected])

## Check results

### score(?who, ?score, ?report)

- [x] score([Milan], 4, [original])
- [x] score([Milan], 6, [corrected])

### different(?who, ?one, ?other)

- [x] different([Milan], [original], [corrected])

## Steps

### question 1(4, [original])

Clause 4, line 22:

?score = 4, ?report = [original]

- score([Milan], 4, [original])

### question 1(6, [corrected])

Clause 4, line 22:

?score = 6, ?report = [corrected]

- score([Milan], 6, [corrected])

### question 2([Milan], [original], [corrected])

Clause 6, line 23:

?who = [Milan], ?one = [original], ?other = [corrected]

- different([Milan], [original], [corrected])

### different([Milan], [original], [corrected])

Clause 3, line 14:

?who = [Milan], ?low = 4, ?one = [original], ?high = 6, ?other = [corrected]

- score([Milan], 4, [original])
- score([Milan], 6, [corrected])
- ?low must be a number or a date
- ?high must be a number or a date
- 4 \< 6

### check 1 holds([Milan], 4, [original])

Clause 8, line 29:

?who = [Milan], ?score = 4, ?report = [original], ?any = ?A, `List0` = \[4\], `Total0` = 1

- score([Milan], 4, [original])
- every ?A for score([Milan], ?A, [original]): \[4\]
- 1 = count(\[4\])
- 1 = 1

### check 1 holds([Milan], 6, [corrected])

Clause 8, line 29:

?who = [Milan], ?score = 6, ?report = [corrected], ?any = ?A, `List0` = \[6\], `Total0` = 1

- score([Milan], 6, [corrected])
- every ?A for score([Milan], ?A, [corrected]): \[6\]
- 1 = count(\[6\])
- 1 = 1

### check 2 holds([Milan], [original], [corrected])

Clause 12, line 33:

?who = [Milan], ?one = [original], ?other = [corrected]

- different([Milan], [original], [corrected])
- [original] \!= [corrected]

## Derived facts

### question 1(?B, ?C)

- question 1(4, [original])
- question 1(6, [corrected])

### question 2(?B, ?C, ?D)

- question 2([Milan], [original], [corrected])

### different(?B, ?C, ?D)

- different([Milan], [original], [corrected])

### check 1 holds(?B, ?C, ?D)

- check 1 holds([Milan], 4, [original])
- check 1 holds([Milan], 6, [corrected])

### check 1 fails(?B, ?C, ?D)

No answers.

### check 2 holds(?B, ?C, ?D)

- check 2 holds([Milan], [original], [corrected])

### check 2 fails(?B, ?C, ?D)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(4, [original])
- question 1(6, [corrected])

### question 2(?C, ?D, ?E)

- question 2([Milan], [original], [corrected])

### different(?F, ?G, ?H)

- different([Milan], [original], [corrected])

### check 1 holds(?I, ?J, ?K)

- check 1 holds([Milan], 4, [original])
- check 1 holds([Milan], 6, [corrected])

### md:count(\[4\], ?L)

- md:count(\[4\], 1)

### md:count(\[6\], ?L)

- md:count(\[6\], 1)

### check 1 fails(?M, ?N, ?O)

No answers.

### check 1 holds([Milan], 4, [original])

Yes.

### check 1 holds([Milan], 6, [corrected])

Yes.

### check 2 holds(?P, ?Q, ?R)

- check 2 holds([Milan], [original], [corrected])

### check 2 fails(?S, ?T, ?U)

No answers.

### check 2 holds([Milan], [original], [corrected])

Yes.

### different([Milan], [original], [corrected])

Yes.

### different([Milan], [corrected], [original])

No.

[Milan]: https://example.org/study/milan
[original]: https://example.org/study/original
[corrected]: https://example.org/study/corrected
