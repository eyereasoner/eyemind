# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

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

## Check results

- [x] outcome(?rules, ?session, ?outcome): holds for 22 answers, shares the rules of outcome, refusal, allowed, shut, closed, forbidden, problem, banned, permitted, research and lacking
- [x] changed(?session, ?old, ?new): holds for 3 answers, shares the rules of refusal, forbidden, problem, banned and research
- [x] delete(?rules, ?session, ?when): holds for 3 answers, shares the rules of refusal, forbidden, problem, banned and research
- [x] refusal(?session, ?why): holds for 9 answers, shares the rules of refusal, forbidden, problem, banned and research

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
