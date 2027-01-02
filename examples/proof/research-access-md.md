# Proof in Logic Markdown

## Answers

### decision(?study, ?decision)

- decision(mixed, prohibited)
- decision(study, allowed)
- decision(pending, wait for the attribution)

### conflict(?study)

- conflict(mixed)

## Check results

### decision(?study, ?decision)

- [x] decision(mixed, prohibited)
- [x] decision(study, allowed)
- [x] decision(pending, wait for the attribution)

### conflict(?study)

- [x] conflict(mixed)

## Steps

### question 1(mixed, prohibited)

Clause 18, line 77:

?study = mixed, ?decision = prohibited

- decision(mixed, prohibited)

### decision(mixed, prohibited)

Clause 14, line 53:

?study = mixed

- forbidden(mixed)

### forbidden(mixed)

Clause 13, line 47:

?study = mixed

- purpose(mixed, marketing)

### purpose(mixed, marketing)

Clause 10, line 30:

?study = mixed, ?purpose = sponsored study, ?basis = consent form, ?category = marketing

- study(mixed, sponsored study, consent form)
- means(sponsored study, marketing)

### question 1(study, allowed)

Clause 18, line 77:

?study = study, ?decision = allowed

- decision(study, allowed)

### decision(study, allowed)

Clause 15, line 57:

?study = study

- covered(study)
- credited(study)
- not forbidden(study)

### covered(study)

Clause 12, line 42:

?study = study

- purpose(study, academic research)
- consented(study)

### purpose(study, academic research)

Clause 10, line 30:

?study = study, ?purpose = cohort study, ?basis = consent form, ?category = academic research

- study(study, cohort study, consent form)
- means(cohort study, academic research)

### consented(study)

Clause 11, line 35:

?study = study, ?purpose = cohort study, ?basis = consent form

- study(study, cohort study, consent form)
- status(consent form, given)

### question 1(pending, wait for the attribution)

Clause 18, line 77:

?study = pending, ?decision = wait for the attribution

- decision(pending, wait for the attribution)

### decision(pending, wait for the attribution)

Clause 16, line 63:

?study = pending

- covered(pending)
- not credited(pending)
- not forbidden(pending)

### covered(pending)

Clause 12, line 42:

?study = pending

- purpose(pending, academic research)
- consented(pending)

### purpose(pending, academic research)

Clause 10, line 30:

?study = pending, ?purpose = cohort study, ?basis = consent form, ?category = academic research

- study(pending, cohort study, consent form)
- means(cohort study, academic research)

### consented(pending)

Clause 11, line 35:

?study = pending, ?purpose = cohort study, ?basis = consent form

- study(pending, cohort study, consent form)
- status(consent form, given)

### covered(mixed)

Clause 12, line 42:

?study = mixed

- purpose(mixed, academic research)
- consented(mixed)

### purpose(mixed, academic research)

Clause 10, line 30:

?study = mixed, ?purpose = sponsored study, ?basis = consent form, ?category = academic research

- study(mixed, sponsored study, consent form)
- means(sponsored study, academic research)

### consented(mixed)

Clause 11, line 35:

?study = mixed, ?purpose = sponsored study, ?basis = consent form

- study(mixed, sponsored study, consent form)
- status(consent form, given)

### question 2(mixed)

Clause 20, line 78:

?study = mixed

- conflict(mixed)

### conflict(mixed)

Clause 17, line 69:

?study = mixed

- covered(mixed)
- credited(mixed)
- forbidden(mixed)

### check 1 holds(mixed, prohibited)

Clause 22, line 84:

?study = mixed, ?decision = prohibited, ?any = ?A, `List0` = \[prohibited\], `Total0` = 1, ?a = ?B, ?b = ?C, `List1` = \[\[mixed, prohibited\], \[pending, wait for the attribution\], \[study, allowed\]\], `Total1` = 3, ?c = ?D, ?d = ?E, ?e = ?F, `List2` = \[\[mixed, sponsored study, consent form\], \[pending, cohort study, consent form\], \[study, cohort study, consent form\]\]

- decision(mixed, prohibited)
- every ?A for decision(mixed, ?A): \[prohibited\]
- 1 = count(\[prohibited\])
- 1 = 1
- every \[?B, ?C\] for decision(?B, ?C): \[\[mixed, prohibited\], \[pending, wait for the attribution\], \[study, allowed\]\]
- 3 = count(\[\[mixed, prohibited\], \[pending, wait for the attribution\], \[study, allowed\]\])
- every \[?D, ?E, ?F\] for study(?D, ?E, ?F): \[\[mixed, sponsored study, consent form\], \[pending, cohort study, consent form\], \[study, cohort study, consent form\]\]
- 3 = count(\[\[mixed, sponsored study, consent form\], \[pending, cohort study, consent form\], \[study, cohort study, consent form\]\])

### check 1 holds(study, allowed)

Clause 22, line 84:

?study = study, ?decision = allowed, ?any = ?A, `List0` = \[allowed\], `Total0` = 1, ?a = ?B, ?b = ?C, `List1` = \[\[mixed, prohibited\], \[pending, wait for the attribution\], \[study, allowed\]\], `Total1` = 3, ?c = ?D, ?d = ?E, ?e = ?F, `List2` = \[\[mixed, sponsored study, consent form\], \[pending, cohort study, consent form\], \[study, cohort study, consent form\]\]

- decision(study, allowed)
- every ?A for decision(study, ?A): \[allowed\]
- 1 = count(\[allowed\])
- 1 = 1
- every \[?B, ?C\] for decision(?B, ?C): \[\[mixed, prohibited\], \[pending, wait for the attribution\], \[study, allowed\]\]
- 3 = count(\[\[mixed, prohibited\], \[pending, wait for the attribution\], \[study, allowed\]\])
- every \[?D, ?E, ?F\] for study(?D, ?E, ?F): \[\[mixed, sponsored study, consent form\], \[pending, cohort study, consent form\], \[study, cohort study, consent form\]\]
- 3 = count(\[\[mixed, sponsored study, consent form\], \[pending, cohort study, consent form\], \[study, cohort study, consent form\]\])

### check 1 holds(pending, wait for the attribution)

Clause 22, line 84:

?study = pending, ?decision = wait for the attribution, ?any = ?A, `List0` = \[wait for the attribution\], `Total0` = 1, ?a = ?B, ?b = ?C, `List1` = \[\[mixed, prohibited\], \[pending, wait for the attribution\], \[study, allowed\]\], `Total1` = 3, ?c = ?D, ?d = ?E, ?e = ?F, `List2` = \[\[mixed, sponsored study, consent form\], \[pending, cohort study, consent form\], \[study, cohort study, consent form\]\]

- decision(pending, wait for the attribution)
- every ?A for decision(pending, ?A): \[wait for the attribution\]
- 1 = count(\[wait for the attribution\])
- 1 = 1
- every \[?B, ?C\] for decision(?B, ?C): \[\[mixed, prohibited\], \[pending, wait for the attribution\], \[study, allowed\]\]
- 3 = count(\[\[mixed, prohibited\], \[pending, wait for the attribution\], \[study, allowed\]\])
- every \[?D, ?E, ?F\] for study(?D, ?E, ?F): \[\[mixed, sponsored study, consent form\], \[pending, cohort study, consent form\], \[study, cohort study, consent form\]\]
- 3 = count(\[\[mixed, sponsored study, consent form\], \[pending, cohort study, consent form\], \[study, cohort study, consent form\]\])

### check 2 holds(mixed)

Clause 26, line 89:

?study = mixed

- conflict(mixed)
- decision(mixed, prohibited)

## Derived facts

### question 1(?G, ?H)

- question 1(mixed, prohibited)
- question 1(study, allowed)
- question 1(pending, wait for the attribution)

### decision(?G, ?H)

- decision(mixed, prohibited)
- decision(study, allowed)
- decision(pending, wait for the attribution)

### forbidden(?G)

- forbidden(mixed)

### covered(?G)

- covered(study)
- covered(mixed)
- covered(pending)

### purpose(?G, ?H)

- purpose(study, academic research)
- purpose(mixed, academic research)
- purpose(mixed, marketing)
- purpose(pending, academic research)

### consented(?G)

- consented(study)
- consented(mixed)
- consented(pending)

### question 2(?G)

- question 2(mixed)

### conflict(?G)

- conflict(mixed)

### check 1 holds(?G, ?H)

- check 1 holds(mixed, prohibited)
- check 1 holds(study, allowed)
- check 1 holds(pending, wait for the attribution)

### check 1 fails(?G, ?H)

No answers.

### check 2 holds(?G)

- check 2 holds(mixed)

### check 2 fails(?G)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(mixed, prohibited)
- question 1(study, allowed)
- question 1(pending, wait for the attribution)

### decision(?C, ?D)

- decision(mixed, prohibited)
- decision(study, allowed)
- decision(pending, wait for the attribution)

### forbidden(?E)

- forbidden(mixed)

### covered(?F)

- covered(study)
- covered(mixed)
- covered(pending)

### forbidden(study)

No.

### forbidden(mixed)

Yes.

### forbidden(pending)

No.

### purpose(?G, marketing)

- purpose(mixed, marketing)

### purpose(?H, academic research)

- purpose(study, academic research)
- purpose(mixed, academic research)
- purpose(pending, academic research)

### consented(study)

Yes.

### consented(mixed)

Yes.

### consented(pending)

Yes.

### question 2(?I)

- question 2(mixed)

### conflict(?J)

- conflict(mixed)

### check 1 holds(?K, ?L)

- check 1 holds(mixed, prohibited)
- check 1 holds(study, allowed)
- check 1 holds(pending, wait for the attribution)

### decision(mixed, ?M)

- decision(mixed, prohibited)

### md:count(\[prohibited\], ?N)

- md:count(\[prohibited\], 1)

### md:count(\[\[mixed, prohibited\], \[pending, wait for the attribution\], \[study, allowed\]\], ?O)

- md:count(\[\[mixed, prohibited\], \[pending, wait for the attribution\], \[study, allowed\]\], 3)

### md:count(\[\[mixed, sponsored study, consent form\], \[pending, cohort study, consent form\], \[study, cohort study, consent form\]\], 3)

Yes.

### decision(study, ?M)

- decision(study, allowed)

### md:count(\[allowed\], ?N)

- md:count(\[allowed\], 1)

### decision(pending, ?M)

- decision(pending, wait for the attribution)

### md:count(\[wait for the attribution\], ?N)

- md:count(\[wait for the attribution\], 1)

### check 1 fails(?P, ?Q)

No answers.

### check 1 holds(mixed, prohibited)

Yes.

### check 1 holds(study, allowed)

Yes.

### check 1 holds(pending, wait for the attribution)

Yes.

### check 2 holds(?R)

- check 2 holds(mixed)

### decision(mixed, prohibited)

Yes.

### check 2 fails(?S)

No answers.

### check 2 holds(mixed)

Yes.

### decision(study, allowed)

Yes.

### decision(pending, wait for the attribution)

Yes.

### conflict(mixed)

Yes.

### conflict(study)

No.
