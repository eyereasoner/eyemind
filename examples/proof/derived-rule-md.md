# Proof in Logic Markdown

## Answers

### rule(?group, ?action, ?thing)

- rule(member, read, report)

### may(?person, ?action, ?thing)

- may(Alice, read, report)

## Check results

### may(?person, ?action, ?thing)

- [x] may(Alice, read, report)

## Steps

### question 1(member, read, report)

Clause 8, line 34:

?group = member, ?action = read, ?thing = report

- rule(member, read, report)

### rule(member, read, report)

Clause 6, line 22:

?policy = membership, ?group = member, ?action = read, ?thing = report

- active(membership)
- policy(membership, member, read, report)

### question 2(Alice, read, report)

Clause 10, line 35:

?person = Alice, ?action = read, ?thing = report

- may(Alice, read, report)

### may(Alice, read, report)

Clause 7, line 27:

?group = member, ?action = read, ?thing = report, ?person = Alice

- rule(member, read, report)
- group(Alice, member)

### check 1 holds(Alice, read, report)

Clause 12, line 39:

?person = Alice, ?action = read, ?thing = report, ?policy = membership

- may(Alice, read, report)
- group(Alice, member)
- active(membership)
- policy(membership, member, read, report)

## Derived facts

### question 1(?A, ?B, ?C)

- question 1(member, read, report)

### rule(?A, ?B, ?C)

- rule(member, read, report)

### question 2(?A, ?B, ?C)

- question 2(Alice, read, report)

### may(?A, ?B, ?C)

- may(Alice, read, report)

### check 1 holds(?A, ?B, ?C)

- check 1 holds(Alice, read, report)

### check 1 fails(?A, ?B, ?C)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(member, read, report)

### rule(?D, ?E, ?F)

- rule(member, read, report)

### question 2(?G, ?H, ?I)

- question 2(Alice, read, report)

### may(?J, ?K, ?L)

- may(Alice, read, report)

### check 1 holds(?M, ?N, ?O)

- check 1 holds(Alice, read, report)

### check 1 fails(?P, ?Q, ?R)

No answers.

### check 1 holds(Alice, read, report)

Yes.

### rule(member, read, report)

Yes.

### may(Alice, read, report)

Yes.

### may(Alice, delete, report)

No.

### may(Bob, read, report)

No.
