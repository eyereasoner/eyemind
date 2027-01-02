<!-- Alice had to ask for consent, and was not allowed to share a record. Shows duties and bans, and amends that do not
     erase a violation. The norms are illustrative. -->

# What did Alice do wrong?

Alice shared a record and did not ask for consent. Afterwards Alice told the data protection officer. **Is everything fine now?**

## Facts

- must(Alice, "ask for consent")
- forbidden(Alice, "share the record")

- did(Alice, "share the record")
- did(Alice, "tell the officer")
- omitted(Alice, "ask for consent")
- omitted(Alice, "delete a spare copy")

Telling the officer makes up for sharing.

- amends("share the record", "tell the officer")

## Rules

### violation(?person, ?action, "duty not done") if

- must(?person, ?action)
- omitted(?person, ?action)

### violation(?person, ?action, "forbidden, and done") if

- forbidden(?person, ?action)
- did(?person, ?action)

### repaired(?person, ?action) if

- violation(?person, ?action, ?kind)
- amends(?action, ?repair)
- did(?person, ?repair)

### review(?person, ?action) if

- violation(?person, ?action, ?kind)
- not repaired(?person, ?action)

## Questions

- violation(?person, ?action, ?kind)
- repaired(?person, ?action)
- review(?person, ?action)

## Checks

Leaving something out is only wrong when it was a duty.

### violation(?person, ?action, "duty not done") only if

- must(?person, ?action)
- omitted(?person, ?action)

What is repaired stays on the list, and needs no review.

### repaired(?person, ?action) only if

- violation(?person, ?action, ?kind)
- did(?person, "tell the officer")
- count(review(?person, ?action)) = 0

## Expectations

- [x] violation(Alice, "ask for consent", "duty not done")
- [x] violation(Alice, "share the record", "forbidden, and done")
- [ ] violation(Alice, "delete a spare copy", "duty not done")
- [ ] violation(Alice, "tell the officer", "forbidden, and done")
- [x] repaired(Alice, "share the record")
- [x] review(Alice, "ask for consent")
- [ ] review(Alice, "share the record")
