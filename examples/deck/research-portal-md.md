# A research portal under two rulebooks in Logic Markdown

*Eleven research sessions pass two doors, a policy and a rule about cookies, today and under a proposal.*

[research-portal-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/research-portal-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/research-portal-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/research-portal-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/research-portal-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=research-portal-md)

## The question

A hospital runs a portal through which partners in a research consortium use
patients' **lab results**: sensitive health data. Eleven research sessions,
r1 to r11, are planned.

Two different questions decide whether a planned session may go ahead:

1. **Does the hospital's research policy allow this use of the data?**
2. **The portal page also places a cookie or tracker on the visitor's device.
   Is that allowed, and does it need the visitor's consent?**

The example asks both questions under the **baseline rules** and under the
European Commission's **Digital Omnibus proposal**.

**For each session, may it go ahead under the baseline rules, may it go
ahead under the proposal, and what would the proposal change?**

## Intuitive answer

Under the rules of today only r10 can go ahead at once, and under the proposal r1 as well. Each session has to pass
two doors. The first is the hospital's policy on the data, and the second is the rule about trackers. One closed door
is enough to stop it. The proposal changes only the second door, so a patient who withdrew consent notices no
difference.

## Historical background

The ePrivacy Directive established rules on access to information in a user's
terminal equipment. The Commission's 19 November 2025 Digital Omnibus proposal
revisited those rules alongside changes to other digital legislation. The
portal example uses a fixed baseline and the text of that proposal for its
comparison.
[ePrivacy Directive](https://eur-lex.europa.eu/eli/dir/2002/58/2009-12-19) · [Digital Omnibus proposal, COM(2025) 837](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52025PC0837)

## What we tell eyemind

First come the reasons why the policy refuses a session. The rules for cookies are facts, with the set of rules in front, so that one page can compare the two.

```markdown
<!-- A hospital shares lab results for research, on a web page that places cookies. Shows reasons for a refusal, a ban that wins from a
     permission, and the same questions under two sets of rules. The provisions are summarized, and this is no legal advice. -->

# Which session may go ahead?

Each session has **two doors**. The first is the policy of the hospital. The second is the rule about cookies, today and under the Digital Omnibus proposal.

## Facts

Session, partner, what they do with the data, and why.

- session(r1, Belgian, use, "academic research")
- session(r2, Belgian, use, "personal advertising")
- session(r3, Belgian, share, advertising)
- session(r4, Belgian, use, "commercial research")
- session(r5, Belgian, use, "academic research")
- session(r6, American, use, "academic research")
- session(r7, Belgian, use, "academic research")
- session(r8, Belgian, use, "academic research")
- session(r9, Belgian, use, "academic research")
- session(r10, Belgian, use, "academic research")
- session(r11, Belgian, share, "academic research")

- kind("academic research", research)
- kind("commercial research", research)
- kind(advertising, marketing)

The ground for it, the patient's consent, how the data is protected, and the day.

- data(r1, consent, given, pseudonyms, 2026-11-15)
- data(r2, interest, unknown, pseudonyms, 2026-11-15)
- data(r3, consent, given, pseudonyms, 2026-11-15)
- data(r4, consent, withdrawn, pseudonyms, 2026-11-15)
- data(r5, consent, given, encryption, 2027-03-01)
- data(r6, consent, given, pseudonyms, 2026-11-15)
- data(r7, consent, given, pseudonyms, 2026-11-15)
- data(r8, consent, given, pseudonyms, 2026-11-15)
- data(r9, consent, given, pseudonyms, 2026-11-15)
- data(r10, consent, given, pseudonyms, 2026-11-15)
- data(r11, consent, given, pseudonyms, 2026-11-15)

What the cookie on the page is for.

- cookie(r1, statistics)
- cookie(r2, statistics)
- cookie(r3, advertising)
- cookie(r4, statistics)
- cookie(r5, service)
- cookie(r6, statistics)
- cookie(r7, advertising)
- cookie(r8, advertising)
- cookie(r9, advertising)
- cookie(r10, service)
- cookie(r11, service)

Two browsers refuse by themselves. Two visitors refused some months ago.

- browser(r3, refuses)
- browser(r7, refuses)
- refused(r8, 5)
- refused(r9, 6)

- rules(today)
- rules(proposal)

Is consent needed for this cookie, and where does it say so?

- cookies(today, service, free, "ePrivacy art. 5(3)")
- cookies(today, statistics, ask, "ePrivacy art. 5(3)")
- cookies(today, advertising, ask, "ePrivacy art. 5(3)")
- cookies(proposal, service, free, "GDPR art. 88a(3)(b)")
- cookies(proposal, statistics, free, "GDPR art. 88a(3)(c)")
- cookies(proposal, advertising, ask, "GDPR art. 88a(1)")

Three things went wrong, and the rules say who must hear of it.

- leak("lost laptop", unlikely)
- leak("researcher addresses", some)
- leak("patient records", high)

- authority(today, unlikely, "no report")
- authority(today, some, "report in 72 hours")
- authority(today, high, "report in 72 hours")
- authority(proposal, unlikely, "no report")
- authority(proposal, some, "no report")
- authority(proposal, high, "report in 96 hours at one entry point")

- people(unlikely, "need not be told")
- people(some, "need not be told")
- people(high, "must be told without delay")

## Rules

The first door. What does a use of the data lack?

### research(?session) if

- session(?session, ?partner, ?action, ?purpose)
- kind(?purpose, research)

### problem(?session, "it is no research") if

- session(?session, ?partner, use, ?purpose)
- not research(?session)

### problem(?session, "consent is not the ground") if

- session(?session, ?partner, use, ?purpose)
- data(?session, ?ground, ?consent, ?how, ?day)
- ?ground != consent

### problem(?session, "consent is not given") if

- session(?session, ?partner, use, ?purpose)
- data(?session, ?ground, ?consent, ?how, ?day)
- ?consent != given

### problem(?session, "names are not replaced") if

- session(?session, ?partner, use, ?purpose)
- data(?session, ?ground, ?consent, ?how, ?day)
- ?how != pseudonyms

### problem(?session, "it is after 2026") if

- session(?session, ?partner, use, ?purpose)
- data(?session, ?ground, ?consent, ?how, ?day)
- ?day >= 2027-01-01

Two things are forbidden, whatever else is fine.

### forbidden(?session, "sharing for marketing") if

- session(?session, ?partner, share, ?purpose)
- kind(?purpose, marketing)

### forbidden(?session, "lab results to America") if

- session(?session, American, use, ?purpose)

### lacking(?session) if

- problem(?session, ?why)

### permitted(?session) if

- session(?session, ?partner, use, ?purpose)
- not lacking(?session)

### banned(?session) if

- forbidden(?session, ?why)

### overruled(?session, ?why) if

- permitted(?session)
- forbidden(?session, ?why)

### refusal(?session, ?why) if

- forbidden(?session, ?why)

### refusal(?session, ?why) if

- problem(?session, ?why)
- not banned(?session)

Nobody permits sharing at all.

### refusal(?session, "no rule permits it") if

- session(?session, ?partner, share, ?purpose)
- not banned(?session)

### allowed(?session) if

- permitted(?session)
- not banned(?session)

The second door. Under the proposal a refusal counts for six months.

### closed(proposal, ?session, "the browser refuses") if

- browser(?session, refuses)

### closed(proposal, ?session, "the visitor refused less than 6 months ago") if

- refused(?session, ?months)
- ?months < 6

### shut(?rules, ?session) if

- closed(?rules, ?session, ?why)

### outcome(?rules, ?session, "stopped by the policy") if

- rules(?rules)
- refusal(?session, ?why)

### outcome(?rules, ?session, "go ahead") if

- allowed(?session)
- cookie(?session, ?purpose)
- cookies(?rules, ?purpose, free, ?article)

### outcome(?rules, ?session, "ask the visitor first") if

- allowed(?session)
- cookie(?session, ?purpose)
- cookies(?rules, ?purpose, ask, ?article)
- not shut(?rules, ?session)

### outcome(?rules, ?session, "stopped by the visitor") if

- allowed(?session)
- cookie(?session, ?purpose)
- cookies(?rules, ?purpose, ask, ?article)
- closed(?rules, ?session, ?why)

### changed(?session, ?old, ?new) if

- outcome(today, ?session, ?old)
- outcome(proposal, ?session, ?new)
- ?old != ?new

Whoever goes ahead must delete the data in time.

### delete(?rules, ?session, "within 90 days") if

- outcome(?rules, ?session, "go ahead")

### report(?rules, ?leak, ?authority, ?people) if

- leak(?leak, ?risk)
- authority(?rules, ?risk, ?authority)
- people(?risk, ?people)

## Questions

- outcome(today, ?session, ?outcome)
- changed(?session, ?today, ?proposal)
- refusal(?session, ?why)
- overruled(?session, ?why)
- delete(?rules, ?session, ?when)
- report(?rules, ?leak, ?authority, ?people)

## Checks

Every session has one outcome under each set of rules.

### outcome(?rules, ?session, ?outcome) only if

- count(outcome(?rules, ?session, ?any)) = 1
- count(outcome(?other, ?session, ?some)) >= 1

What the policy stops, the proposal does not change.

### changed(?session, ?old, ?new) only if

- count(refusal(?session, ?why)) = 0
- data(?session, consent, given, ?how, ?day)

### delete(?rules, ?session, ?when) only if

- count(refusal(?session, ?why)) = 0

### refusal(?session, ?why) only if

- outcome(today, ?session, "stopped by the policy")
- outcome(proposal, ?session, "stopped by the policy")

## Expectations

- [x] outcome(today, r10, "go ahead")
- [x] outcome(today, r1, "ask the visitor first")
- [x] outcome(today, r9, "ask the visitor first")
- [x] outcome(proposal, r1, "go ahead")
- [x] outcome(proposal, r9, "ask the visitor first")
- [x] outcome(proposal, r10, "go ahead")
- [x] changed(r7, "ask the visitor first", "stopped by the visitor")
- [x] changed(r8, "ask the visitor first", "stopped by the visitor")
- [x] refusal(r2, "it is no research")
- [x] refusal(r2, "consent is not the ground")
- [x] refusal(r4, "consent is not given")
- [x] refusal(r5, "names are not replaced")
- [x] refusal(r5, "it is after 2026")
- [x] refusal(r3, "sharing for marketing")
- [x] refusal(r11, "no rule permits it")
- [ ] refusal(r3, "no rule permits it")
- [x] delete(proposal, r1, "within 90 days")
- [x] overruled(r6, "lab results to America")
- [ ] overruled(r3, "sharing for marketing")
- [x] report(proposal, "researcher addresses", "no report", "need not be told")
- [x] report(today, "patient records", "report in 72 hours", "must be told without delay")
```

## What eyemind concludes

```text
### outcome(today, ?session, ?outcome)

- outcome(today, r1, ask the visitor first)
- outcome(today, r10, go ahead)
- outcome(today, r11, stopped by the policy)
- outcome(today, r2, stopped by the policy)
- outcome(today, r3, stopped by the policy)
- outcome(today, r4, stopped by the policy)
- outcome(today, r5, stopped by the policy)
- outcome(today, r6, stopped by the policy)
- outcome(today, r7, ask the visitor first)
- outcome(today, r8, ask the visitor first)
- outcome(today, r9, ask the visitor first)

### changed(?session, ?today, ?proposal)

- changed(r1, ask the visitor first, go ahead)
- changed(r7, ask the visitor first, stopped by the visitor)
- changed(r8, ask the visitor first, stopped by the visitor)

### refusal(?session, ?why)

- refusal(r11, no rule permits it)
- refusal(r2, consent is not given)
- refusal(r2, consent is not the ground)
- refusal(r2, it is no research)
- refusal(r3, sharing for marketing)
- refusal(r4, consent is not given)
- refusal(r5, it is after 2026)
- refusal(r5, names are not replaced)
- refusal(r6, lab results to America)

### overruled(?session, ?why)

- overruled(r6, lab results to America)

### delete(?rules, ?session, ?when)

- delete(proposal, r1, within 90 days)
- delete(proposal, r10, within 90 days)
- delete(today, r10, within 90 days)

### report(?rules, ?leak, ?authority, ?people)

- report(proposal, lost laptop, no report, need not be told)
- report(proposal, patient records, report in 96 hours at one entry point, must be told without delay)
- report(proposal, researcher addresses, no report, need not be told)
- report(today, lost laptop, no report, need not be told)
- report(today, patient records, report in 72 hours, must be told without delay)
- report(today, researcher addresses, report in 72 hours, need not be told)
```

Today only r10 goes ahead at once, and under the proposal r1 as well. For r7 and r8 the proposal stops what today is still a question. The other sessions stay as they are.

## What the proof establishes

The verdict is **checked**. The checker confirms that nothing is lacking in the sessions that go ahead. Whether the page summarizes the provisions well is a question for a lawyer.

## Try it

```sh
node bin/eyemind.js examples/research-portal-md.md
node bin/eyemind.js --prove-and-check --to md examples/research-portal-md.md
```

Change the 5 months of r8 to 7, and remove the expectations. Then the visitor may be asked again, and only r1 and r7 still change.
