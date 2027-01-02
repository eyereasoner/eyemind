<!-- Two records are audited apart. Shows a value that says in which record something stands, and `not` within that one
     record only. -->

# Who still has to give consent?

An auditor opens one folder at a time. What another folder says **does not count**.

## Facts

- says(approved, Alice, role, editor)
- says(approved, Alice, consent, yes)
- says(incomplete, Bob, role, editor)

Bob gave consent once, but that is in another folder.

- says(archive, Bob, consent, yes)

## Rules

### consented(?record, ?person) if

- says(?record, ?person, consent, yes)

### review(?record, ?person) if

- says(?record, ?person, role, editor)
- not consented(?record, ?person)

## Questions

- consented(?record, ?person)
- review(?record, ?person)

## Checks

Nobody is on both lists of one record.

### review(?record, ?person) only if

- says(?record, ?person, role, editor)
- count(says(?record, ?person, consent, yes)) = 0

## Expectations

- [x] consented(approved, Alice)
- [x] review(incomplete, Bob)
- [ ] review(approved, Alice)
