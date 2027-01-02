<!-- A partner describes its studies in its own words, and an archive has a policy in the words of a shared vocabulary. Shows the translation, the
     consent that follows from a legal basis, and a prohibition that wins, as rules of the page itself. -->

# Which study may go ahead?

The partner says "sponsored study". The policy knows only "research" and "marketing". **Translate first.**

## Facts

Each study with its purpose, in the words of the partner, and its legal basis.

- study(study, cohort study, consent form)
- study(mixed, sponsored study, consent form)
- study(pending, cohort study, consent form)

What the words of the partner mean.

- means(cohort study, academic research)
- means(sponsored study, academic research)
- means(sponsored study, marketing)

The status of a legal basis, and the attribution that is on record.

- status(consent form, given)
- credited(study)
- credited(mixed)

## Rules

### purpose(?study, ?category) if

- study(?study, ?purpose, ?basis)
- means(?purpose, ?category)

### consented(?study) if

- study(?study, ?purpose, ?basis)
- status(?basis, given)

Both conditions of the permission.

### covered(?study) if

- purpose(?study, academic research)
- consented(?study)

### forbidden(?study) if

- purpose(?study, marketing)

A prohibition wins over a permission.

### decision(?study, prohibited) if

- forbidden(?study)

### decision(?study, allowed) if

- covered(?study)
- credited(?study)
- not forbidden(?study)

### decision(?study, wait for the attribution) if

- covered(?study)
- not credited(?study)
- not forbidden(?study)

### conflict(?study) if

- covered(?study)
- credited(?study)
- forbidden(?study)

## Questions

- decision(?study, ?decision)
- conflict(?study)

## Checks

Every study gets one decision.

### decision(?study, ?decision) only if

- count(decision(?study, ?any)) = 1
- count(decision(?a, ?b)) = count(study(?c, ?d, ?e))

### conflict(?study) only if

- decision(?study, prohibited)

## Expectations

- [x] decision(study, allowed)
- [x] decision(mixed, prohibited)
- [x] decision(pending, wait for the attribution)
- [x] conflict(mixed)
- [ ] conflict(study)
