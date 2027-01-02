# Proof in Logic Markdown

## Answers

### violation(?person, ?action, ?kind)

- violation(Alice, ask for consent, duty not done)
- violation(Alice, share the record, "forbidden, and done")

### repaired(?person, ?action)

- repaired(Alice, share the record)

### review(?person, ?action)

- review(Alice, ask for consent)

## Check results

### violation(?person, ?action, "duty not done")

- [x] violation(Alice, ask for consent, duty not done)

### repaired(?person, ?action)

- [x] repaired(Alice, share the record)

## Steps

### question 1(Alice, ask for consent, duty not done)

Clause 12, line 47:

?person = Alice, ?action = ask for consent, ?kind = duty not done

- violation(Alice, ask for consent, duty not done)

### violation(Alice, ask for consent, duty not done)

Clause 8, line 24:

?person = Alice, ?action = ask for consent

- must(Alice, ask for consent)
- omitted(Alice, ask for consent)

### question 1(Alice, share the record, "forbidden, and done")

Clause 12, line 47:

?person = Alice, ?action = share the record, ?kind = "forbidden, and done"

- violation(Alice, share the record, "forbidden, and done")

### violation(Alice, share the record, "forbidden, and done")

Clause 9, line 29:

?person = Alice, ?action = share the record

- forbidden(Alice, share the record)
- did(Alice, share the record)

### question 2(Alice, share the record)

Clause 14, line 48:

?person = Alice, ?action = share the record

- repaired(Alice, share the record)

### repaired(Alice, share the record)

Clause 10, line 34:

?person = Alice, ?action = share the record, ?kind = "forbidden, and done", ?repair = tell the officer

- violation(Alice, share the record, "forbidden, and done")
- amends(share the record, tell the officer)
- did(Alice, tell the officer)

### question 3(Alice, ask for consent)

Clause 16, line 49:

?person = Alice, ?action = ask for consent

- review(Alice, ask for consent)

### review(Alice, ask for consent)

Clause 11, line 40:

?person = Alice, ?action = ask for consent, ?kind = duty not done

- violation(Alice, ask for consent, duty not done)
- not repaired(Alice, ask for consent)

### check 1 holds(Alice, ask for consent)

Clause 18, line 55:

?person = Alice, ?action = ask for consent

- violation(Alice, ask for consent, duty not done)
- must(Alice, ask for consent)
- omitted(Alice, ask for consent)

### check 2 holds(Alice, share the record)

Clause 22, line 62:

?person = Alice, ?action = share the record, ?kind = "forbidden, and done", `List0` = "\[\]", `Total0` = 0

- repaired(Alice, share the record)
- violation(Alice, share the record, "forbidden, and done")
- did(Alice, tell the officer)
- every "\[\]" for review(Alice, share the record): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?A, ?B, ?C)

- question 1(Alice, ask for consent, duty not done)
- question 1(Alice, share the record, "forbidden, and done")

### violation(?A, ?B, ?C)

- violation(Alice, ask for consent, duty not done)
- violation(Alice, share the record, "forbidden, and done")

### question 2(?A, ?B)

- question 2(Alice, share the record)

### repaired(?A, ?B)

- repaired(Alice, share the record)

### question 3(?A, ?B)

- question 3(Alice, ask for consent)

### review(?A, ?B)

- review(Alice, ask for consent)

### check 1 holds(?A, ?B)

- check 1 holds(Alice, ask for consent)

### check 1 fails(?A, ?B)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds(Alice, share the record)

### check 2 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(Alice, ask for consent, duty not done)
- question 1(Alice, share the record, "forbidden, and done")

### violation(?D, ?E, ?F)

- violation(Alice, ask for consent, duty not done)
- violation(Alice, share the record, "forbidden, and done")

### question 2(?G, ?H)

- question 2(Alice, share the record)

### repaired(?I, ?J)

- repaired(Alice, share the record)

### question 3(?K, ?L)

- question 3(Alice, ask for consent)

### review(?M, ?N)

- review(Alice, ask for consent)

### repaired(Alice, ask for consent)

No.

### repaired(Alice, share the record)

Yes.

### check 1 holds(?O, ?P)

- check 1 holds(Alice, ask for consent)

### violation(?Q, ?R, duty not done)

- violation(Alice, ask for consent, duty not done)

### check 1 fails(?S, ?T)

No answers.

### check 1 holds(Alice, ask for consent)

Yes.

### check 2 holds(?U, ?V)

- check 2 holds(Alice, share the record)

### violation(Alice, share the record, ?W)

- violation(Alice, share the record, "forbidden, and done")

### review(Alice, share the record)

No.

### md:count("\[\]", ?X)

- md:count("\[\]", 0)

### check 2 fails(?Y, ?Z)

No answers.

### check 2 holds(Alice, share the record)

Yes.

### violation(Alice, ask for consent, duty not done)

Yes.

### violation(Alice, share the record, "forbidden, and done")

Yes.

### violation(Alice, delete a spare copy, duty not done)

No.

### violation(Alice, tell the officer, "forbidden, and done")

No.

### review(Alice, ask for consent)

Yes.
