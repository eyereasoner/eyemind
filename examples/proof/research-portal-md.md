# Proof in Logic Markdown

## Answers

### outcome(today, ?session, ?outcome)

- outcome(today, r3, stopped by the policy)
- outcome(today, r6, stopped by the policy)
- outcome(today, r2, stopped by the policy)
- outcome(today, r4, stopped by the policy)
- outcome(today, r5, stopped by the policy)
- outcome(today, r11, stopped by the policy)
- outcome(today, r10, go ahead)
- outcome(today, r1, ask the visitor first)
- outcome(today, r7, ask the visitor first)
- outcome(today, r8, ask the visitor first)
- outcome(today, r9, ask the visitor first)

### changed(?session, ?today, ?proposal)

- changed(r1, ask the visitor first, go ahead)
- changed(r7, ask the visitor first, stopped by the visitor)
- changed(r8, ask the visitor first, stopped by the visitor)

### refusal(?session, ?why)

- refusal(r3, sharing for marketing)
- refusal(r6, lab results to America)
- refusal(r2, consent is not the ground)
- refusal(r2, consent is not given)
- refusal(r4, consent is not given)
- refusal(r5, names are not replaced)
- refusal(r2, it is no research)
- refusal(r5, it is after 2026)
- refusal(r11, no rule permits it)

### overruled(?session, ?why)

- overruled(r6, lab results to America)

### delete(?rules, ?session, ?when)

- delete(proposal, r1, within 90 days)
- delete(today, r10, within 90 days)
- delete(proposal, r10, within 90 days)

### report(?rules, ?leak, ?authority, ?people)

- report(today, lost laptop, no report, need not be told)
- report(proposal, lost laptop, no report, need not be told)
- report(today, researcher addresses, report in 72 hours, need not be told)
- report(proposal, researcher addresses, no report, need not be told)
- report(today, patient records, report in 72 hours, must be told without delay)
- report(proposal, patient records, report in 96 hours at one entry point, must be told without delay)

## Check results

### outcome(?rules, ?session, ?outcome)

- [x] outcome(today, r3, stopped by the policy)
- [x] outcome(today, r6, stopped by the policy)
- [x] outcome(today, r2, stopped by the policy)
- [x] outcome(today, r4, stopped by the policy)
- [x] outcome(today, r5, stopped by the policy)
- [x] outcome(today, r11, stopped by the policy)
- [x] outcome(proposal, r3, stopped by the policy)
- [x] outcome(proposal, r6, stopped by the policy)
- [x] outcome(proposal, r2, stopped by the policy)
- [x] outcome(proposal, r4, stopped by the policy)
- [x] outcome(proposal, r5, stopped by the policy)
- [x] outcome(proposal, r11, stopped by the policy)
- [x] outcome(proposal, r1, go ahead)
- [x] outcome(today, r10, go ahead)
- [x] outcome(proposal, r10, go ahead)
- [x] outcome(today, r1, ask the visitor first)
- [x] outcome(today, r7, ask the visitor first)
- [x] outcome(today, r8, ask the visitor first)
- [x] outcome(today, r9, ask the visitor first)
- [x] outcome(proposal, r9, ask the visitor first)
- [x] outcome(proposal, r7, stopped by the visitor)
- [x] outcome(proposal, r8, stopped by the visitor)

### changed(?session, ?old, ?new)

- [x] changed(r1, ask the visitor first, go ahead)
- [x] changed(r7, ask the visitor first, stopped by the visitor)
- [x] changed(r8, ask the visitor first, stopped by the visitor)

### delete(?rules, ?session, ?when)

- [x] delete(proposal, r1, within 90 days)
- [x] delete(today, r10, within 90 days)
- [x] delete(proposal, r10, within 90 days)

### refusal(?session, ?why)

- [x] refusal(r3, sharing for marketing)
- [x] refusal(r6, lab results to America)
- [x] refusal(r2, consent is not the ground)
- [x] refusal(r2, consent is not given)
- [x] refusal(r4, consent is not given)
- [x] refusal(r5, names are not replaced)
- [x] refusal(r2, it is no research)
- [x] refusal(r5, it is after 2026)
- [x] refusal(r11, no rule permits it)

## Steps

### question 1(r3, stopped by the policy)

Clause 87, line 240:

?session = r3, ?outcome = stopped by the policy

- outcome(today, r3, stopped by the policy)

### outcome(today, r3, stopped by the policy)

Clause 80, line 195:

?rules = today, ?session = r3, ?why = sharing for marketing

- rules(today)
- refusal(r3, sharing for marketing)

### refusal(r3, sharing for marketing)

Clause 73, line 159:

?session = r3, ?why = sharing for marketing

- forbidden(r3, sharing for marketing)

### forbidden(r3, sharing for marketing)

Clause 67, line 132:

?session = r3, ?partner = Belgian, ?purpose = advertising

- session(r3, Belgian, share, advertising)
- kind(advertising, marketing)

### question 1(r6, stopped by the policy)

Clause 87, line 240:

?session = r6, ?outcome = stopped by the policy

- outcome(today, r6, stopped by the policy)

### outcome(today, r6, stopped by the policy)

Clause 80, line 195:

?rules = today, ?session = r6, ?why = lab results to America

- rules(today)
- refusal(r6, lab results to America)

### refusal(r6, lab results to America)

Clause 73, line 159:

?session = r6, ?why = lab results to America

- forbidden(r6, lab results to America)

### forbidden(r6, lab results to America)

Clause 68, line 137:

?session = r6, ?purpose = academic research

- session(r6, American, use, academic research)

### question 1(r2, stopped by the policy)

Clause 87, line 240:

?session = r2, ?outcome = stopped by the policy

- outcome(today, r2, stopped by the policy)

### outcome(today, r2, stopped by the policy)

Clause 80, line 195:

?rules = today, ?session = r2, ?why = consent is not the ground

- rules(today)
- refusal(r2, consent is not the ground)

### refusal(r2, consent is not the ground)

Clause 74, line 163:

?session = r2, ?why = consent is not the ground

- problem(r2, consent is not the ground)
- not banned(r2)

### problem(r2, consent is not the ground)

Clause 63, line 106:

?session = r2, ?partner = Belgian, ?purpose = personal advertising, ?ground = interest, ?consent = unknown, ?how = pseudonyms, ?day = 2026-11-15

- session(r2, Belgian, use, personal advertising)
- data(r2, interest, unknown, pseudonyms, 2026-11-15)
- interest \!= consent

### question 1(r4, stopped by the policy)

Clause 87, line 240:

?session = r4, ?outcome = stopped by the policy

- outcome(today, r4, stopped by the policy)

### outcome(today, r4, stopped by the policy)

Clause 80, line 195:

?rules = today, ?session = r4, ?why = consent is not given

- rules(today)
- refusal(r4, consent is not given)

### refusal(r4, consent is not given)

Clause 74, line 163:

?session = r4, ?why = consent is not given

- problem(r4, consent is not given)
- not banned(r4)

### problem(r4, consent is not given)

Clause 64, line 112:

?session = r4, ?partner = Belgian, ?purpose = commercial research, ?ground = consent, ?consent = withdrawn, ?how = pseudonyms, ?day = 2026-11-15

- session(r4, Belgian, use, commercial research)
- data(r4, consent, withdrawn, pseudonyms, 2026-11-15)
- withdrawn \!= given

### question 1(r5, stopped by the policy)

Clause 87, line 240:

?session = r5, ?outcome = stopped by the policy

- outcome(today, r5, stopped by the policy)

### outcome(today, r5, stopped by the policy)

Clause 80, line 195:

?rules = today, ?session = r5, ?why = names are not replaced

- rules(today)
- refusal(r5, names are not replaced)

### refusal(r5, names are not replaced)

Clause 74, line 163:

?session = r5, ?why = names are not replaced

- problem(r5, names are not replaced)
- not banned(r5)

### problem(r5, names are not replaced)

Clause 65, line 118:

?session = r5, ?partner = Belgian, ?purpose = academic research, ?ground = consent, ?consent = given, ?how = encryption, ?day = 2027-03-01

- session(r5, Belgian, use, academic research)
- data(r5, consent, given, encryption, 2027-03-01)
- encryption \!= pseudonyms

### question 1(r11, stopped by the policy)

Clause 87, line 240:

?session = r11, ?outcome = stopped by the policy

- outcome(today, r11, stopped by the policy)

### outcome(today, r11, stopped by the policy)

Clause 80, line 195:

?rules = today, ?session = r11, ?why = no rule permits it

- rules(today)
- refusal(r11, no rule permits it)

### refusal(r11, no rule permits it)

Clause 75, line 170:

?session = r11, ?partner = Belgian, ?purpose = academic research

- session(r11, Belgian, share, academic research)
- not banned(r11)

### question 1(r10, go ahead)

Clause 87, line 240:

?session = r10, ?outcome = go ahead

- outcome(today, r10, go ahead)

### outcome(today, r10, go ahead)

Clause 81, line 200:

?session = r10, ?purpose = service, ?rules = today, ?article = ePrivacy art. 5(3)

- allowed(r10)
- cookie(r10, service)
- cookies(today, service, free, ePrivacy art. 5(3))

### allowed(r10)

Clause 76, line 175:

?session = r10

- permitted(r10)
- not banned(r10)

### permitted(r10)

Clause 70, line 145:

?session = r10, ?partner = Belgian, ?purpose = academic research

- session(r10, Belgian, use, academic research)
- not lacking(r10)

### question 1(r1, ask the visitor first)

Clause 87, line 240:

?session = r1, ?outcome = ask the visitor first

- outcome(today, r1, ask the visitor first)

### outcome(today, r1, ask the visitor first)

Clause 82, line 206:

?session = r1, ?purpose = statistics, ?rules = today, ?article = ePrivacy art. 5(3)

- allowed(r1)
- cookie(r1, statistics)
- cookies(today, statistics, ask, ePrivacy art. 5(3))
- not shut(today, r1)

### allowed(r1)

Clause 76, line 175:

?session = r1

- permitted(r1)
- not banned(r1)

### permitted(r1)

Clause 70, line 145:

?session = r1, ?partner = Belgian, ?purpose = academic research

- session(r1, Belgian, use, academic research)
- not lacking(r1)

### question 1(r7, ask the visitor first)

Clause 87, line 240:

?session = r7, ?outcome = ask the visitor first

- outcome(today, r7, ask the visitor first)

### outcome(today, r7, ask the visitor first)

Clause 82, line 206:

?session = r7, ?purpose = advertising, ?rules = today, ?article = ePrivacy art. 5(3)

- allowed(r7)
- cookie(r7, advertising)
- cookies(today, advertising, ask, ePrivacy art. 5(3))
- not shut(today, r7)

### allowed(r7)

Clause 76, line 175:

?session = r7

- permitted(r7)
- not banned(r7)

### permitted(r7)

Clause 70, line 145:

?session = r7, ?partner = Belgian, ?purpose = academic research

- session(r7, Belgian, use, academic research)
- not lacking(r7)

### question 1(r8, ask the visitor first)

Clause 87, line 240:

?session = r8, ?outcome = ask the visitor first

- outcome(today, r8, ask the visitor first)

### outcome(today, r8, ask the visitor first)

Clause 82, line 206:

?session = r8, ?purpose = advertising, ?rules = today, ?article = ePrivacy art. 5(3)

- allowed(r8)
- cookie(r8, advertising)
- cookies(today, advertising, ask, ePrivacy art. 5(3))
- not shut(today, r8)

### allowed(r8)

Clause 76, line 175:

?session = r8

- permitted(r8)
- not banned(r8)

### permitted(r8)

Clause 70, line 145:

?session = r8, ?partner = Belgian, ?purpose = academic research

- session(r8, Belgian, use, academic research)
- not lacking(r8)

### question 1(r9, ask the visitor first)

Clause 87, line 240:

?session = r9, ?outcome = ask the visitor first

- outcome(today, r9, ask the visitor first)

### outcome(today, r9, ask the visitor first)

Clause 82, line 206:

?session = r9, ?purpose = advertising, ?rules = today, ?article = ePrivacy art. 5(3)

- allowed(r9)
- cookie(r9, advertising)
- cookies(today, advertising, ask, ePrivacy art. 5(3))
- not shut(today, r9)

### allowed(r9)

Clause 76, line 175:

?session = r9

- permitted(r9)
- not banned(r9)

### permitted(r9)

Clause 70, line 145:

?session = r9, ?partner = Belgian, ?purpose = academic research

- session(r9, Belgian, use, academic research)
- not lacking(r9)

### outcome(proposal, r3, stopped by the policy)

Clause 80, line 195:

?rules = proposal, ?session = r3, ?why = sharing for marketing

- rules(proposal)
- refusal(r3, sharing for marketing)

### outcome(proposal, r6, stopped by the policy)

Clause 80, line 195:

?rules = proposal, ?session = r6, ?why = lab results to America

- rules(proposal)
- refusal(r6, lab results to America)

### outcome(proposal, r2, stopped by the policy)

Clause 80, line 195:

?rules = proposal, ?session = r2, ?why = consent is not the ground

- rules(proposal)
- refusal(r2, consent is not the ground)

### outcome(proposal, r4, stopped by the policy)

Clause 80, line 195:

?rules = proposal, ?session = r4, ?why = consent is not given

- rules(proposal)
- refusal(r4, consent is not given)

### outcome(proposal, r5, stopped by the policy)

Clause 80, line 195:

?rules = proposal, ?session = r5, ?why = names are not replaced

- rules(proposal)
- refusal(r5, names are not replaced)

### outcome(proposal, r11, stopped by the policy)

Clause 80, line 195:

?rules = proposal, ?session = r11, ?why = no rule permits it

- rules(proposal)
- refusal(r11, no rule permits it)

### outcome(proposal, r1, go ahead)

Clause 81, line 200:

?session = r1, ?purpose = statistics, ?rules = proposal, ?article = GDPR art. 88a(3)(c)

- allowed(r1)
- cookie(r1, statistics)
- cookies(proposal, statistics, free, GDPR art. 88a(3)(c))

### outcome(proposal, r10, go ahead)

Clause 81, line 200:

?session = r10, ?purpose = service, ?rules = proposal, ?article = GDPR art. 88a(3)(b)

- allowed(r10)
- cookie(r10, service)
- cookies(proposal, service, free, GDPR art. 88a(3)(b))

### outcome(proposal, r9, ask the visitor first)

Clause 82, line 206:

?session = r9, ?purpose = advertising, ?rules = proposal, ?article = GDPR art. 88a(1)

- allowed(r9)
- cookie(r9, advertising)
- cookies(proposal, advertising, ask, GDPR art. 88a(1))
- not shut(proposal, r9)

### outcome(proposal, r7, stopped by the visitor)

Clause 83, line 213:

?session = r7, ?purpose = advertising, ?rules = proposal, ?article = GDPR art. 88a(1), ?why = the browser refuses

- allowed(r7)
- cookie(r7, advertising)
- cookies(proposal, advertising, ask, GDPR art. 88a(1))
- closed(proposal, r7, the browser refuses)

### closed(proposal, r7, the browser refuses)

Clause 77, line 182:

?session = r7

- browser(r7, refuses)

### outcome(proposal, r8, stopped by the visitor)

Clause 83, line 213:

?session = r8, ?purpose = advertising, ?rules = proposal, ?article = GDPR art. 88a(1), ?why = the visitor refused less than 6 months ago

- allowed(r8)
- cookie(r8, advertising)
- cookies(proposal, advertising, ask, GDPR art. 88a(1))
- closed(proposal, r8, the visitor refused less than 6 months ago)

### closed(proposal, r8, the visitor refused less than 6 months ago)

Clause 78, line 186:

?session = r8, ?months = 5

- refused(r8, 5)
- ?months must be a number or a date
- 5 \< 6

### refusal(r2, consent is not given)

Clause 74, line 163:

?session = r2, ?why = consent is not given

- problem(r2, consent is not given)
- not banned(r2)

### problem(r2, consent is not given)

Clause 64, line 112:

?session = r2, ?partner = Belgian, ?purpose = personal advertising, ?ground = interest, ?consent = unknown, ?how = pseudonyms, ?day = 2026-11-15

- session(r2, Belgian, use, personal advertising)
- data(r2, interest, unknown, pseudonyms, 2026-11-15)
- unknown \!= given

### refusal(r2, it is no research)

Clause 74, line 163:

?session = r2, ?why = it is no research

- problem(r2, it is no research)
- not banned(r2)

### problem(r2, it is no research)

Clause 62, line 101:

?session = r2, ?partner = Belgian, ?purpose = personal advertising

- session(r2, Belgian, use, personal advertising)
- not research(r2)

### refusal(r5, it is after 2026)

Clause 74, line 163:

?session = r5, ?why = it is after 2026

- problem(r5, it is after 2026)
- not banned(r5)

### problem(r5, it is after 2026)

Clause 66, line 124:

?session = r5, ?partner = Belgian, ?purpose = academic research, ?ground = consent, ?consent = given, ?how = encryption, ?day = 2027-03-01

- session(r5, Belgian, use, academic research)
- data(r5, consent, given, encryption, 2027-03-01)
- ?day must be a number or a date
- 2027-03-01 \>= 2027-01-01

### shut(proposal, r3)

Clause 79, line 191:

?rules = proposal, ?session = r3, ?why = the browser refuses

- closed(proposal, r3, the browser refuses)

### closed(proposal, r3, the browser refuses)

Clause 77, line 182:

?session = r3

- browser(r3, refuses)

### shut(proposal, r7)

Clause 79, line 191:

?rules = proposal, ?session = r7, ?why = the browser refuses

- closed(proposal, r7, the browser refuses)

### shut(proposal, r8)

Clause 79, line 191:

?rules = proposal, ?session = r8, ?why = the visitor refused less than 6 months ago

- closed(proposal, r8, the visitor refused less than 6 months ago)

### banned(r3)

Clause 71, line 150:

?session = r3, ?why = sharing for marketing

- forbidden(r3, sharing for marketing)

### banned(r6)

Clause 71, line 150:

?session = r6, ?why = lab results to America

- forbidden(r6, lab results to America)

### research(r1)

Clause 61, line 96:

?session = r1, ?partner = Belgian, ?action = use, ?purpose = academic research

- session(r1, Belgian, use, academic research)
- kind(academic research, research)

### research(r4)

Clause 61, line 96:

?session = r4, ?partner = Belgian, ?action = use, ?purpose = commercial research

- session(r4, Belgian, use, commercial research)
- kind(commercial research, research)

### research(r5)

Clause 61, line 96:

?session = r5, ?partner = Belgian, ?action = use, ?purpose = academic research

- session(r5, Belgian, use, academic research)
- kind(academic research, research)

### research(r6)

Clause 61, line 96:

?session = r6, ?partner = American, ?action = use, ?purpose = academic research

- session(r6, American, use, academic research)
- kind(academic research, research)

### research(r7)

Clause 61, line 96:

?session = r7, ?partner = Belgian, ?action = use, ?purpose = academic research

- session(r7, Belgian, use, academic research)
- kind(academic research, research)

### research(r8)

Clause 61, line 96:

?session = r8, ?partner = Belgian, ?action = use, ?purpose = academic research

- session(r8, Belgian, use, academic research)
- kind(academic research, research)

### research(r9)

Clause 61, line 96:

?session = r9, ?partner = Belgian, ?action = use, ?purpose = academic research

- session(r9, Belgian, use, academic research)
- kind(academic research, research)

### research(r10)

Clause 61, line 96:

?session = r10, ?partner = Belgian, ?action = use, ?purpose = academic research

- session(r10, Belgian, use, academic research)
- kind(academic research, research)

### research(r11)

Clause 61, line 96:

?session = r11, ?partner = Belgian, ?action = share, ?purpose = academic research

- session(r11, Belgian, share, academic research)
- kind(academic research, research)

### permitted(r6)

Clause 70, line 145:

?session = r6, ?partner = American, ?purpose = academic research

- session(r6, American, use, academic research)
- not lacking(r6)

### lacking(r2)

Clause 69, line 141:

?session = r2, ?why = consent is not the ground

- problem(r2, consent is not the ground)

### lacking(r4)

Clause 69, line 141:

?session = r4, ?why = consent is not given

- problem(r4, consent is not given)

### lacking(r5)

Clause 69, line 141:

?session = r5, ?why = names are not replaced

- problem(r5, names are not replaced)

### question 2(r1, ask the visitor first, go ahead)

Clause 89, line 241:

?session = r1, ?today = ask the visitor first, ?proposal = go ahead

- changed(r1, ask the visitor first, go ahead)

### changed(r1, ask the visitor first, go ahead)

Clause 84, line 220:

?session = r1, ?old = ask the visitor first, ?new = go ahead

- outcome(today, r1, ask the visitor first)
- outcome(proposal, r1, go ahead)
- ask the visitor first \!= go ahead

### question 2(r7, ask the visitor first, stopped by the visitor)

Clause 89, line 241:

?session = r7, ?today = ask the visitor first, ?proposal = stopped by the visitor

- changed(r7, ask the visitor first, stopped by the visitor)

### changed(r7, ask the visitor first, stopped by the visitor)

Clause 84, line 220:

?session = r7, ?old = ask the visitor first, ?new = stopped by the visitor

- outcome(today, r7, ask the visitor first)
- outcome(proposal, r7, stopped by the visitor)
- ask the visitor first \!= stopped by the visitor

### question 2(r8, ask the visitor first, stopped by the visitor)

Clause 89, line 241:

?session = r8, ?today = ask the visitor first, ?proposal = stopped by the visitor

- changed(r8, ask the visitor first, stopped by the visitor)

### changed(r8, ask the visitor first, stopped by the visitor)

Clause 84, line 220:

?session = r8, ?old = ask the visitor first, ?new = stopped by the visitor

- outcome(today, r8, ask the visitor first)
- outcome(proposal, r8, stopped by the visitor)
- ask the visitor first \!= stopped by the visitor

### question 3(r3, sharing for marketing)

Clause 91, line 242:

?session = r3, ?why = sharing for marketing

- refusal(r3, sharing for marketing)

### question 3(r6, lab results to America)

Clause 91, line 242:

?session = r6, ?why = lab results to America

- refusal(r6, lab results to America)

### question 3(r2, consent is not the ground)

Clause 91, line 242:

?session = r2, ?why = consent is not the ground

- refusal(r2, consent is not the ground)

### question 3(r2, consent is not given)

Clause 91, line 242:

?session = r2, ?why = consent is not given

- refusal(r2, consent is not given)

### question 3(r4, consent is not given)

Clause 91, line 242:

?session = r4, ?why = consent is not given

- refusal(r4, consent is not given)

### question 3(r5, names are not replaced)

Clause 91, line 242:

?session = r5, ?why = names are not replaced

- refusal(r5, names are not replaced)

### question 3(r2, it is no research)

Clause 91, line 242:

?session = r2, ?why = it is no research

- refusal(r2, it is no research)

### question 3(r5, it is after 2026)

Clause 91, line 242:

?session = r5, ?why = it is after 2026

- refusal(r5, it is after 2026)

### question 3(r11, no rule permits it)

Clause 91, line 242:

?session = r11, ?why = no rule permits it

- refusal(r11, no rule permits it)

### question 4(r6, lab results to America)

Clause 93, line 243:

?session = r6, ?why = lab results to America

- overruled(r6, lab results to America)

### overruled(r6, lab results to America)

Clause 72, line 154:

?session = r6, ?why = lab results to America

- permitted(r6)
- forbidden(r6, lab results to America)

### question 5(proposal, r1, within 90 days)

Clause 95, line 244:

?rules = proposal, ?session = r1, ?when = within 90 days

- delete(proposal, r1, within 90 days)

### delete(proposal, r1, within 90 days)

Clause 85, line 228:

?rules = proposal, ?session = r1

- outcome(proposal, r1, go ahead)

### question 5(today, r10, within 90 days)

Clause 95, line 244:

?rules = today, ?session = r10, ?when = within 90 days

- delete(today, r10, within 90 days)

### delete(today, r10, within 90 days)

Clause 85, line 228:

?rules = today, ?session = r10

- outcome(today, r10, go ahead)

### question 5(proposal, r10, within 90 days)

Clause 95, line 244:

?rules = proposal, ?session = r10, ?when = within 90 days

- delete(proposal, r10, within 90 days)

### delete(proposal, r10, within 90 days)

Clause 85, line 228:

?rules = proposal, ?session = r10

- outcome(proposal, r10, go ahead)

### question 6(today, lost laptop, no report, need not be told)

Clause 97, line 245:

?rules = today, ?leak = lost laptop, ?authority = no report, ?people = need not be told

- report(today, lost laptop, no report, need not be told)

### report(today, lost laptop, no report, need not be told)

Clause 86, line 232:

?leak = lost laptop, ?risk = unlikely, ?rules = today, ?authority = no report, ?people = need not be told

- leak(lost laptop, unlikely)
- authority(today, unlikely, no report)
- people(unlikely, need not be told)

### question 6(proposal, lost laptop, no report, need not be told)

Clause 97, line 245:

?rules = proposal, ?leak = lost laptop, ?authority = no report, ?people = need not be told

- report(proposal, lost laptop, no report, need not be told)

### report(proposal, lost laptop, no report, need not be told)

Clause 86, line 232:

?leak = lost laptop, ?risk = unlikely, ?rules = proposal, ?authority = no report, ?people = need not be told

- leak(lost laptop, unlikely)
- authority(proposal, unlikely, no report)
- people(unlikely, need not be told)

### question 6(today, researcher addresses, report in 72 hours, need not be told)

Clause 97, line 245:

?rules = today, ?leak = researcher addresses, ?authority = report in 72 hours, ?people = need not be told

- report(today, researcher addresses, report in 72 hours, need not be told)

### report(today, researcher addresses, report in 72 hours, need not be told)

Clause 86, line 232:

?leak = researcher addresses, ?risk = some, ?rules = today, ?authority = report in 72 hours, ?people = need not be told

- leak(researcher addresses, some)
- authority(today, some, report in 72 hours)
- people(some, need not be told)

### question 6(proposal, researcher addresses, no report, need not be told)

Clause 97, line 245:

?rules = proposal, ?leak = researcher addresses, ?authority = no report, ?people = need not be told

- report(proposal, researcher addresses, no report, need not be told)

### report(proposal, researcher addresses, no report, need not be told)

Clause 86, line 232:

?leak = researcher addresses, ?risk = some, ?rules = proposal, ?authority = no report, ?people = need not be told

- leak(researcher addresses, some)
- authority(proposal, some, no report)
- people(some, need not be told)

### question 6(today, patient records, report in 72 hours, must be told without delay)

Clause 97, line 245:

?rules = today, ?leak = patient records, ?authority = report in 72 hours, ?people = must be told without delay

- report(today, patient records, report in 72 hours, must be told without delay)

### report(today, patient records, report in 72 hours, must be told without delay)

Clause 86, line 232:

?leak = patient records, ?risk = high, ?rules = today, ?authority = report in 72 hours, ?people = must be told without delay

- leak(patient records, high)
- authority(today, high, report in 72 hours)
- people(high, must be told without delay)

### question 6(proposal, patient records, report in 96 hours at one entry point, must be told without delay)

Clause 97, line 245:

?rules = proposal, ?leak = patient records, ?authority = report in 96 hours at one entry point, ?people = must be told without delay

- report(proposal, patient records, report in 96 hours at one entry point, must be told without delay)

### report(proposal, patient records, report in 96 hours at one entry point, must be told without delay)

Clause 86, line 232:

?leak = patient records, ?risk = high, ?rules = proposal, ?authority = report in 96 hours at one entry point, ?people = must be told without delay

- leak(patient records, high)
- authority(proposal, high, report in 96 hours at one entry point)
- people(high, must be told without delay)

### check 1 holds(today, r3, stopped by the policy)

Clause 99, line 251:

?rules = today, ?session = r3, ?outcome = stopped by the policy, ?any = ?A, `List0` = \[stopped by the policy\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\], `Total1` = 2

- outcome(today, r3, stopped by the policy)
- every ?A for outcome(today, r3, ?A): \[stopped by the policy\]
- 1 = count(\[stopped by the policy\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r3, ?C): \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\]
- 2 = count(\[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\])
- 2 \>= 1

### check 1 holds(today, r6, stopped by the policy)

Clause 99, line 251:

?rules = today, ?session = r6, ?outcome = stopped by the policy, ?any = ?A, `List0` = \[stopped by the policy\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\], `Total1` = 2

- outcome(today, r6, stopped by the policy)
- every ?A for outcome(today, r6, ?A): \[stopped by the policy\]
- 1 = count(\[stopped by the policy\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r6, ?C): \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\]
- 2 = count(\[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\])
- 2 \>= 1

### check 1 holds(today, r2, stopped by the policy)

Clause 99, line 251:

?rules = today, ?session = r2, ?outcome = stopped by the policy, ?any = ?A, `List0` = \[stopped by the policy\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\], `Total1` = 2

- outcome(today, r2, stopped by the policy)
- every ?A for outcome(today, r2, ?A): \[stopped by the policy\]
- 1 = count(\[stopped by the policy\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r2, ?C): \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\]
- 2 = count(\[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\])
- 2 \>= 1

### check 1 holds(today, r4, stopped by the policy)

Clause 99, line 251:

?rules = today, ?session = r4, ?outcome = stopped by the policy, ?any = ?A, `List0` = \[stopped by the policy\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\], `Total1` = 2

- outcome(today, r4, stopped by the policy)
- every ?A for outcome(today, r4, ?A): \[stopped by the policy\]
- 1 = count(\[stopped by the policy\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r4, ?C): \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\]
- 2 = count(\[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\])
- 2 \>= 1

### check 1 holds(today, r5, stopped by the policy)

Clause 99, line 251:

?rules = today, ?session = r5, ?outcome = stopped by the policy, ?any = ?A, `List0` = \[stopped by the policy\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\], `Total1` = 2

- outcome(today, r5, stopped by the policy)
- every ?A for outcome(today, r5, ?A): \[stopped by the policy\]
- 1 = count(\[stopped by the policy\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r5, ?C): \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\]
- 2 = count(\[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\])
- 2 \>= 1

### check 1 holds(today, r11, stopped by the policy)

Clause 99, line 251:

?rules = today, ?session = r11, ?outcome = stopped by the policy, ?any = ?A, `List0` = \[stopped by the policy\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\], `Total1` = 2

- outcome(today, r11, stopped by the policy)
- every ?A for outcome(today, r11, ?A): \[stopped by the policy\]
- 1 = count(\[stopped by the policy\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r11, ?C): \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\]
- 2 = count(\[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\])
- 2 \>= 1

### check 1 holds(proposal, r3, stopped by the policy)

Clause 99, line 251:

?rules = proposal, ?session = r3, ?outcome = stopped by the policy, ?any = ?A, `List0` = \[stopped by the policy\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\], `Total1` = 2

- outcome(proposal, r3, stopped by the policy)
- every ?A for outcome(proposal, r3, ?A): \[stopped by the policy\]
- 1 = count(\[stopped by the policy\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r3, ?C): \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\]
- 2 = count(\[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\])
- 2 \>= 1

### check 1 holds(proposal, r6, stopped by the policy)

Clause 99, line 251:

?rules = proposal, ?session = r6, ?outcome = stopped by the policy, ?any = ?A, `List0` = \[stopped by the policy\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\], `Total1` = 2

- outcome(proposal, r6, stopped by the policy)
- every ?A for outcome(proposal, r6, ?A): \[stopped by the policy\]
- 1 = count(\[stopped by the policy\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r6, ?C): \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\]
- 2 = count(\[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\])
- 2 \>= 1

### check 1 holds(proposal, r2, stopped by the policy)

Clause 99, line 251:

?rules = proposal, ?session = r2, ?outcome = stopped by the policy, ?any = ?A, `List0` = \[stopped by the policy\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\], `Total1` = 2

- outcome(proposal, r2, stopped by the policy)
- every ?A for outcome(proposal, r2, ?A): \[stopped by the policy\]
- 1 = count(\[stopped by the policy\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r2, ?C): \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\]
- 2 = count(\[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\])
- 2 \>= 1

### check 1 holds(proposal, r4, stopped by the policy)

Clause 99, line 251:

?rules = proposal, ?session = r4, ?outcome = stopped by the policy, ?any = ?A, `List0` = \[stopped by the policy\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\], `Total1` = 2

- outcome(proposal, r4, stopped by the policy)
- every ?A for outcome(proposal, r4, ?A): \[stopped by the policy\]
- 1 = count(\[stopped by the policy\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r4, ?C): \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\]
- 2 = count(\[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\])
- 2 \>= 1

### check 1 holds(proposal, r5, stopped by the policy)

Clause 99, line 251:

?rules = proposal, ?session = r5, ?outcome = stopped by the policy, ?any = ?A, `List0` = \[stopped by the policy\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\], `Total1` = 2

- outcome(proposal, r5, stopped by the policy)
- every ?A for outcome(proposal, r5, ?A): \[stopped by the policy\]
- 1 = count(\[stopped by the policy\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r5, ?C): \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\]
- 2 = count(\[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\])
- 2 \>= 1

### check 1 holds(proposal, r11, stopped by the policy)

Clause 99, line 251:

?rules = proposal, ?session = r11, ?outcome = stopped by the policy, ?any = ?A, `List0` = \[stopped by the policy\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\], `Total1` = 2

- outcome(proposal, r11, stopped by the policy)
- every ?A for outcome(proposal, r11, ?A): \[stopped by the policy\]
- 1 = count(\[stopped by the policy\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r11, ?C): \[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\]
- 2 = count(\[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\])
- 2 \>= 1

### check 1 holds(proposal, r1, go ahead)

Clause 99, line 251:

?rules = proposal, ?session = r1, ?outcome = go ahead, ?any = ?A, `List0` = \[go ahead\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, go ahead\], \[today, ask the visitor first\]\], `Total1` = 2

- outcome(proposal, r1, go ahead)
- every ?A for outcome(proposal, r1, ?A): \[go ahead\]
- 1 = count(\[go ahead\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r1, ?C): \[\[proposal, go ahead\], \[today, ask the visitor first\]\]
- 2 = count(\[\[proposal, go ahead\], \[today, ask the visitor first\]\])
- 2 \>= 1

### check 1 holds(today, r10, go ahead)

Clause 99, line 251:

?rules = today, ?session = r10, ?outcome = go ahead, ?any = ?A, `List0` = \[go ahead\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, go ahead\], \[today, go ahead\]\], `Total1` = 2

- outcome(today, r10, go ahead)
- every ?A for outcome(today, r10, ?A): \[go ahead\]
- 1 = count(\[go ahead\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r10, ?C): \[\[proposal, go ahead\], \[today, go ahead\]\]
- 2 = count(\[\[proposal, go ahead\], \[today, go ahead\]\])
- 2 \>= 1

### check 1 holds(proposal, r10, go ahead)

Clause 99, line 251:

?rules = proposal, ?session = r10, ?outcome = go ahead, ?any = ?A, `List0` = \[go ahead\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, go ahead\], \[today, go ahead\]\], `Total1` = 2

- outcome(proposal, r10, go ahead)
- every ?A for outcome(proposal, r10, ?A): \[go ahead\]
- 1 = count(\[go ahead\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r10, ?C): \[\[proposal, go ahead\], \[today, go ahead\]\]
- 2 = count(\[\[proposal, go ahead\], \[today, go ahead\]\])
- 2 \>= 1

### check 1 holds(today, r1, ask the visitor first)

Clause 99, line 251:

?rules = today, ?session = r1, ?outcome = ask the visitor first, ?any = ?A, `List0` = \[ask the visitor first\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, go ahead\], \[today, ask the visitor first\]\], `Total1` = 2

- outcome(today, r1, ask the visitor first)
- every ?A for outcome(today, r1, ?A): \[ask the visitor first\]
- 1 = count(\[ask the visitor first\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r1, ?C): \[\[proposal, go ahead\], \[today, ask the visitor first\]\]
- 2 = count(\[\[proposal, go ahead\], \[today, ask the visitor first\]\])
- 2 \>= 1

### check 1 holds(today, r7, ask the visitor first)

Clause 99, line 251:

?rules = today, ?session = r7, ?outcome = ask the visitor first, ?any = ?A, `List0` = \[ask the visitor first\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, stopped by the visitor\], \[today, ask the visitor first\]\], `Total1` = 2

- outcome(today, r7, ask the visitor first)
- every ?A for outcome(today, r7, ?A): \[ask the visitor first\]
- 1 = count(\[ask the visitor first\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r7, ?C): \[\[proposal, stopped by the visitor\], \[today, ask the visitor first\]\]
- 2 = count(\[\[proposal, stopped by the visitor\], \[today, ask the visitor first\]\])
- 2 \>= 1

### check 1 holds(today, r8, ask the visitor first)

Clause 99, line 251:

?rules = today, ?session = r8, ?outcome = ask the visitor first, ?any = ?A, `List0` = \[ask the visitor first\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, stopped by the visitor\], \[today, ask the visitor first\]\], `Total1` = 2

- outcome(today, r8, ask the visitor first)
- every ?A for outcome(today, r8, ?A): \[ask the visitor first\]
- 1 = count(\[ask the visitor first\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r8, ?C): \[\[proposal, stopped by the visitor\], \[today, ask the visitor first\]\]
- 2 = count(\[\[proposal, stopped by the visitor\], \[today, ask the visitor first\]\])
- 2 \>= 1

### check 1 holds(today, r9, ask the visitor first)

Clause 99, line 251:

?rules = today, ?session = r9, ?outcome = ask the visitor first, ?any = ?A, `List0` = \[ask the visitor first\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, ask the visitor first\], \[today, ask the visitor first\]\], `Total1` = 2

- outcome(today, r9, ask the visitor first)
- every ?A for outcome(today, r9, ?A): \[ask the visitor first\]
- 1 = count(\[ask the visitor first\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r9, ?C): \[\[proposal, ask the visitor first\], \[today, ask the visitor first\]\]
- 2 = count(\[\[proposal, ask the visitor first\], \[today, ask the visitor first\]\])
- 2 \>= 1

### check 1 holds(proposal, r9, ask the visitor first)

Clause 99, line 251:

?rules = proposal, ?session = r9, ?outcome = ask the visitor first, ?any = ?A, `List0` = \[ask the visitor first\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, ask the visitor first\], \[today, ask the visitor first\]\], `Total1` = 2

- outcome(proposal, r9, ask the visitor first)
- every ?A for outcome(proposal, r9, ?A): \[ask the visitor first\]
- 1 = count(\[ask the visitor first\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r9, ?C): \[\[proposal, ask the visitor first\], \[today, ask the visitor first\]\]
- 2 = count(\[\[proposal, ask the visitor first\], \[today, ask the visitor first\]\])
- 2 \>= 1

### check 1 holds(proposal, r7, stopped by the visitor)

Clause 99, line 251:

?rules = proposal, ?session = r7, ?outcome = stopped by the visitor, ?any = ?A, `List0` = \[stopped by the visitor\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, stopped by the visitor\], \[today, ask the visitor first\]\], `Total1` = 2

- outcome(proposal, r7, stopped by the visitor)
- every ?A for outcome(proposal, r7, ?A): \[stopped by the visitor\]
- 1 = count(\[stopped by the visitor\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r7, ?C): \[\[proposal, stopped by the visitor\], \[today, ask the visitor first\]\]
- 2 = count(\[\[proposal, stopped by the visitor\], \[today, ask the visitor first\]\])
- 2 \>= 1

### check 1 holds(proposal, r8, stopped by the visitor)

Clause 99, line 251:

?rules = proposal, ?session = r8, ?outcome = stopped by the visitor, ?any = ?A, `List0` = \[stopped by the visitor\], `Total0` = 1, ?other = ?B, ?some = ?C, `List1` = \[\[proposal, stopped by the visitor\], \[today, ask the visitor first\]\], `Total1` = 2

- outcome(proposal, r8, stopped by the visitor)
- every ?A for outcome(proposal, r8, ?A): \[stopped by the visitor\]
- 1 = count(\[stopped by the visitor\])
- 1 = 1
- every \[?B, ?C\] for outcome(?B, r8, ?C): \[\[proposal, stopped by the visitor\], \[today, ask the visitor first\]\]
- 2 = count(\[\[proposal, stopped by the visitor\], \[today, ask the visitor first\]\])
- 2 \>= 1

### check 2 holds(r1, ask the visitor first, go ahead)

Clause 103, line 258:

?session = r1, ?old = ask the visitor first, ?new = go ahead, ?how = pseudonyms, ?day = 2026-11-15, ?why = ?D, `List0` = "\[\]", `Total0` = 0

- changed(r1, ask the visitor first, go ahead)
- data(r1, consent, given, pseudonyms, 2026-11-15)
- every ?D for refusal(r1, ?D): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(r7, ask the visitor first, stopped by the visitor)

Clause 103, line 258:

?session = r7, ?old = ask the visitor first, ?new = stopped by the visitor, ?how = pseudonyms, ?day = 2026-11-15, ?why = ?D, `List0` = "\[\]", `Total0` = 0

- changed(r7, ask the visitor first, stopped by the visitor)
- data(r7, consent, given, pseudonyms, 2026-11-15)
- every ?D for refusal(r7, ?D): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(r8, ask the visitor first, stopped by the visitor)

Clause 103, line 258:

?session = r8, ?old = ask the visitor first, ?new = stopped by the visitor, ?how = pseudonyms, ?day = 2026-11-15, ?why = ?D, `List0` = "\[\]", `Total0` = 0

- changed(r8, ask the visitor first, stopped by the visitor)
- data(r8, consent, given, pseudonyms, 2026-11-15)
- every ?D for refusal(r8, ?D): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds(proposal, r1, within 90 days)

Clause 107, line 263:

?rules = proposal, ?session = r1, ?when = within 90 days, ?why = ?E, `List0` = "\[\]", `Total0` = 0

- delete(proposal, r1, within 90 days)
- every ?E for refusal(r1, ?E): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds(today, r10, within 90 days)

Clause 107, line 263:

?rules = today, ?session = r10, ?when = within 90 days, ?why = ?E, `List0` = "\[\]", `Total0` = 0

- delete(today, r10, within 90 days)
- every ?E for refusal(r10, ?E): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds(proposal, r10, within 90 days)

Clause 107, line 263:

?rules = proposal, ?session = r10, ?when = within 90 days, ?why = ?E, `List0` = "\[\]", `Total0` = 0

- delete(proposal, r10, within 90 days)
- every ?E for refusal(r10, ?E): \[\]
- 0 = count(\[\])
- 0 = 0

### check 4 holds(r3, sharing for marketing)

Clause 111, line 267:

?session = r3, ?why = sharing for marketing

- refusal(r3, sharing for marketing)
- outcome(today, r3, stopped by the policy)
- outcome(proposal, r3, stopped by the policy)

### check 4 holds(r6, lab results to America)

Clause 111, line 267:

?session = r6, ?why = lab results to America

- refusal(r6, lab results to America)
- outcome(today, r6, stopped by the policy)
- outcome(proposal, r6, stopped by the policy)

### check 4 holds(r2, consent is not the ground)

Clause 111, line 267:

?session = r2, ?why = consent is not the ground

- refusal(r2, consent is not the ground)
- outcome(today, r2, stopped by the policy)
- outcome(proposal, r2, stopped by the policy)

### check 4 holds(r2, consent is not given)

Clause 111, line 267:

?session = r2, ?why = consent is not given

- refusal(r2, consent is not given)
- outcome(today, r2, stopped by the policy)
- outcome(proposal, r2, stopped by the policy)

### check 4 holds(r4, consent is not given)

Clause 111, line 267:

?session = r4, ?why = consent is not given

- refusal(r4, consent is not given)
- outcome(today, r4, stopped by the policy)
- outcome(proposal, r4, stopped by the policy)

### check 4 holds(r5, names are not replaced)

Clause 111, line 267:

?session = r5, ?why = names are not replaced

- refusal(r5, names are not replaced)
- outcome(today, r5, stopped by the policy)
- outcome(proposal, r5, stopped by the policy)

### check 4 holds(r2, it is no research)

Clause 111, line 267:

?session = r2, ?why = it is no research

- refusal(r2, it is no research)
- outcome(today, r2, stopped by the policy)
- outcome(proposal, r2, stopped by the policy)

### check 4 holds(r5, it is after 2026)

Clause 111, line 267:

?session = r5, ?why = it is after 2026

- refusal(r5, it is after 2026)
- outcome(today, r5, stopped by the policy)
- outcome(proposal, r5, stopped by the policy)

### check 4 holds(r11, no rule permits it)

Clause 111, line 267:

?session = r11, ?why = no rule permits it

- refusal(r11, no rule permits it)
- outcome(today, r11, stopped by the policy)
- outcome(proposal, r11, stopped by the policy)

## Derived facts

### question 1(?F, ?G)

- question 1(r3, stopped by the policy)
- question 1(r6, stopped by the policy)
- question 1(r2, stopped by the policy)
- question 1(r4, stopped by the policy)
- question 1(r5, stopped by the policy)
- question 1(r11, stopped by the policy)
- question 1(r10, go ahead)
- question 1(r1, ask the visitor first)
- question 1(r7, ask the visitor first)
- question 1(r8, ask the visitor first)
- question 1(r9, ask the visitor first)

### outcome(?F, ?G, ?H)

- outcome(today, r3, stopped by the policy)
- outcome(today, r6, stopped by the policy)
- outcome(today, r2, stopped by the policy)
- outcome(today, r4, stopped by the policy)
- outcome(today, r5, stopped by the policy)
- outcome(today, r11, stopped by the policy)
- outcome(proposal, r3, stopped by the policy)
- outcome(proposal, r6, stopped by the policy)
- outcome(proposal, r2, stopped by the policy)
- outcome(proposal, r4, stopped by the policy)
- outcome(proposal, r5, stopped by the policy)
- outcome(proposal, r11, stopped by the policy)
- outcome(proposal, r1, go ahead)
- outcome(today, r10, go ahead)
- outcome(proposal, r10, go ahead)
- outcome(today, r1, ask the visitor first)
- outcome(today, r7, ask the visitor first)
- outcome(today, r8, ask the visitor first)
- outcome(today, r9, ask the visitor first)
- outcome(proposal, r9, ask the visitor first)
- outcome(proposal, r7, stopped by the visitor)
- outcome(proposal, r8, stopped by the visitor)

### refusal(?F, ?G)

- refusal(r3, sharing for marketing)
- refusal(r6, lab results to America)
- refusal(r2, consent is not the ground)
- refusal(r2, consent is not given)
- refusal(r4, consent is not given)
- refusal(r5, names are not replaced)
- refusal(r2, it is no research)
- refusal(r5, it is after 2026)
- refusal(r11, no rule permits it)

### allowed(?F)

- allowed(r1)
- allowed(r7)
- allowed(r8)
- allowed(r9)
- allowed(r10)

### shut(?F, ?G)

- shut(proposal, r3)
- shut(proposal, r7)
- shut(proposal, r8)

### closed(?F, ?G, ?H)

- closed(proposal, r3, the browser refuses)
- closed(proposal, r7, the browser refuses)
- closed(proposal, r8, the visitor refused less than 6 months ago)

### forbidden(?F, ?G)

- forbidden(r3, sharing for marketing)
- forbidden(r6, lab results to America)

### problem(?F, ?G)

- problem(r2, consent is not the ground)
- problem(r2, consent is not given)
- problem(r4, consent is not given)
- problem(r5, names are not replaced)
- problem(r2, it is no research)
- problem(r5, it is after 2026)

### banned(?F)

- banned(r3)
- banned(r6)

### research(?F)

- research(r1)
- research(r4)
- research(r5)
- research(r6)
- research(r7)
- research(r8)
- research(r9)
- research(r10)
- research(r11)

### permitted(?F)

- permitted(r1)
- permitted(r6)
- permitted(r7)
- permitted(r8)
- permitted(r9)
- permitted(r10)

### lacking(?F)

- lacking(r2)
- lacking(r4)
- lacking(r5)

### question 2(?F, ?G, ?H)

- question 2(r1, ask the visitor first, go ahead)
- question 2(r7, ask the visitor first, stopped by the visitor)
- question 2(r8, ask the visitor first, stopped by the visitor)

### changed(?F, ?G, ?H)

- changed(r1, ask the visitor first, go ahead)
- changed(r7, ask the visitor first, stopped by the visitor)
- changed(r8, ask the visitor first, stopped by the visitor)

### question 3(?F, ?G)

- question 3(r3, sharing for marketing)
- question 3(r6, lab results to America)
- question 3(r2, consent is not the ground)
- question 3(r2, consent is not given)
- question 3(r4, consent is not given)
- question 3(r5, names are not replaced)
- question 3(r2, it is no research)
- question 3(r5, it is after 2026)
- question 3(r11, no rule permits it)

### question 4(?F, ?G)

- question 4(r6, lab results to America)

### overruled(?F, ?G)

- overruled(r6, lab results to America)

### question 5(?F, ?G, ?H)

- question 5(proposal, r1, within 90 days)
- question 5(today, r10, within 90 days)
- question 5(proposal, r10, within 90 days)

### delete(?F, ?G, ?H)

- delete(proposal, r1, within 90 days)
- delete(today, r10, within 90 days)
- delete(proposal, r10, within 90 days)

### question 6(?F, ?G, ?H, ?I)

- question 6(today, lost laptop, no report, need not be told)
- question 6(proposal, lost laptop, no report, need not be told)
- question 6(today, researcher addresses, report in 72 hours, need not be told)
- question 6(proposal, researcher addresses, no report, need not be told)
- question 6(today, patient records, report in 72 hours, must be told without delay)
- question 6(proposal, patient records, report in 96 hours at one entry point, must be told without delay)

### report(?F, ?G, ?H, ?I)

- report(today, lost laptop, no report, need not be told)
- report(proposal, lost laptop, no report, need not be told)
- report(today, researcher addresses, report in 72 hours, need not be told)
- report(proposal, researcher addresses, no report, need not be told)
- report(today, patient records, report in 72 hours, must be told without delay)
- report(proposal, patient records, report in 96 hours at one entry point, must be told without delay)

### check 1 holds(?F, ?G, ?H)

- check 1 holds(today, r3, stopped by the policy)
- check 1 holds(today, r6, stopped by the policy)
- check 1 holds(today, r2, stopped by the policy)
- check 1 holds(today, r4, stopped by the policy)
- check 1 holds(today, r5, stopped by the policy)
- check 1 holds(today, r11, stopped by the policy)
- check 1 holds(proposal, r3, stopped by the policy)
- check 1 holds(proposal, r6, stopped by the policy)
- check 1 holds(proposal, r2, stopped by the policy)
- check 1 holds(proposal, r4, stopped by the policy)
- check 1 holds(proposal, r5, stopped by the policy)
- check 1 holds(proposal, r11, stopped by the policy)
- check 1 holds(proposal, r1, go ahead)
- check 1 holds(today, r10, go ahead)
- check 1 holds(proposal, r10, go ahead)
- check 1 holds(today, r1, ask the visitor first)
- check 1 holds(today, r7, ask the visitor first)
- check 1 holds(today, r8, ask the visitor first)
- check 1 holds(today, r9, ask the visitor first)
- check 1 holds(proposal, r9, ask the visitor first)
- check 1 holds(proposal, r7, stopped by the visitor)
- check 1 holds(proposal, r8, stopped by the visitor)

### check 1 fails(?F, ?G, ?H)

No answers.

### check 2 holds(?F, ?G, ?H)

- check 2 holds(r1, ask the visitor first, go ahead)
- check 2 holds(r7, ask the visitor first, stopped by the visitor)
- check 2 holds(r8, ask the visitor first, stopped by the visitor)

### check 2 fails(?F, ?G, ?H)

No answers.

### check 3 holds(?F, ?G, ?H)

- check 3 holds(proposal, r1, within 90 days)
- check 3 holds(today, r10, within 90 days)
- check 3 holds(proposal, r10, within 90 days)

### check 3 fails(?F, ?G, ?H)

No answers.

### check 4 holds(?F, ?G)

- check 4 holds(r3, sharing for marketing)
- check 4 holds(r6, lab results to America)
- check 4 holds(r2, consent is not the ground)
- check 4 holds(r2, consent is not given)
- check 4 holds(r4, consent is not given)
- check 4 holds(r5, names are not replaced)
- check 4 holds(r2, it is no research)
- check 4 holds(r5, it is after 2026)
- check 4 holds(r11, no rule permits it)

### check 4 fails(?F, ?G)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(r3, stopped by the policy)
- question 1(r6, stopped by the policy)
- question 1(r2, stopped by the policy)
- question 1(r4, stopped by the policy)
- question 1(r5, stopped by the policy)
- question 1(r11, stopped by the policy)
- question 1(r10, go ahead)
- question 1(r1, ask the visitor first)
- question 1(r7, ask the visitor first)
- question 1(r8, ask the visitor first)
- question 1(r9, ask the visitor first)

### outcome(today, ?C, ?D)

- outcome(today, r3, stopped by the policy)
- outcome(today, r6, stopped by the policy)
- outcome(today, r2, stopped by the policy)
- outcome(today, r4, stopped by the policy)
- outcome(today, r5, stopped by the policy)
- outcome(today, r11, stopped by the policy)
- outcome(today, r10, go ahead)
- outcome(today, r1, ask the visitor first)
- outcome(today, r7, ask the visitor first)
- outcome(today, r8, ask the visitor first)
- outcome(today, r9, ask the visitor first)

### refusal(?E, ?F)

- refusal(r3, sharing for marketing)
- refusal(r6, lab results to America)
- refusal(r2, consent is not the ground)
- refusal(r2, consent is not given)
- refusal(r4, consent is not given)
- refusal(r5, names are not replaced)
- refusal(r2, it is no research)
- refusal(r5, it is after 2026)
- refusal(r11, no rule permits it)

### allowed(?G)

- allowed(r1)
- allowed(r7)
- allowed(r8)
- allowed(r9)
- allowed(r10)

### shut(today, r1)

No.

### shut(today, r7)

No.

### shut(proposal, r7)

Yes.

### shut(today, r8)

No.

### shut(proposal, r8)

Yes.

### shut(today, r9)

No.

### shut(proposal, r9)

No.

### closed(today, r1, ?H)

No answers.

### closed(today, r7, ?H)

No answers.

### closed(proposal, r7, ?H)

- closed(proposal, r7, the browser refuses)

### closed(today, r8, ?H)

No answers.

### closed(proposal, r8, ?H)

- closed(proposal, r8, the visitor refused less than 6 months ago)

### closed(today, r9, ?H)

No answers.

### closed(proposal, r9, ?H)

No answers.

### forbidden(?I, ?J)

- forbidden(r3, sharing for marketing)
- forbidden(r6, lab results to America)

### problem(?K, ?L)

- problem(r2, consent is not the ground)
- problem(r2, consent is not given)
- problem(r4, consent is not given)
- problem(r5, names are not replaced)
- problem(r2, it is no research)
- problem(r5, it is after 2026)

### banned(r2)

No.

### banned(r4)

No.

### banned(r5)

No.

### banned(r3)

Yes.

### banned(r11)

No.

### research(r1)

Yes.

### research(r2)

No.

### research(r4)

Yes.

### research(r5)

Yes.

### research(r6)

Yes.

### research(r7)

Yes.

### research(r8)

Yes.

### research(r9)

Yes.

### research(r10)

Yes.

### md:ordered(2026-11-15)

Yes.

### md:number(2026-11-15)

No.

### md:compare(ge, 2026-11-15, 2027-01-01)

No.

### md:order(2026-11-15, 2027-01-01, ?M)

- md:order(2026-11-15, 2027-01-01, "\<")

### md:srl\_compare(20261115, 20270101, ?N)

- md:srl\_compare(20261115, 20270101, "\<")

### md:number(2027-01-01)

No.

### md:ordered(2027-03-01)

Yes.

### md:number(2027-03-01)

No.

### md:compare(ge, 2027-03-01, 2027-01-01)

Yes.

### md:order(2027-03-01, 2027-01-01, ?O)

- md:order(2027-03-01, 2027-01-01, "\>")

### md:srl\_compare(20270301, 20270101, ?P)

- md:srl\_compare(20270301, 20270101, "\>")

### permitted(?Q)

- permitted(r1)
- permitted(r6)
- permitted(r7)
- permitted(r8)
- permitted(r9)
- permitted(r10)

### banned(r1)

No.

### banned(r6)

Yes.

### banned(r7)

No.

### banned(r8)

No.

### banned(r9)

No.

### banned(r10)

No.

### lacking(r1)

No.

### lacking(r2)

Yes.

### lacking(r4)

Yes.

### lacking(r5)

Yes.

### lacking(r6)

No.

### lacking(r7)

No.

### lacking(r8)

No.

### lacking(r9)

No.

### lacking(r10)

No.

### closed(?R, ?S, ?T)

- closed(proposal, r3, the browser refuses)
- closed(proposal, r7, the browser refuses)
- closed(proposal, r8, the visitor refused less than 6 months ago)

### md:ordered(5)

Yes.

### md:number(5)

Yes.

### md:compare(lt, 5, 6)

Yes.

### md:order(5, 6, ?U)

- md:order(5, 6, "\<")

### md:srl\_compare(5, 6, ?V)

- md:srl\_compare(5, 6, "\<")

### md:ordered(6)

Yes.

### md:number(6)

Yes.

### md:compare(lt, 6, 6)

No.

### md:order(6, 6, ?W)

- md:order(6, 6, "=")

### md:srl\_compare(6, 6, ?X)

- md:srl\_compare(6, 6, "=")

### question 2(?Y, ?Z, ?A1)

- question 2(r1, ask the visitor first, go ahead)
- question 2(r7, ask the visitor first, stopped by the visitor)
- question 2(r8, ask the visitor first, stopped by the visitor)

### changed(?B1, ?C1, ?D1)

- changed(r1, ask the visitor first, go ahead)
- changed(r7, ask the visitor first, stopped by the visitor)
- changed(r8, ask the visitor first, stopped by the visitor)

### outcome(proposal, r3, ?E1)

- outcome(proposal, r3, stopped by the policy)

### outcome(proposal, r6, ?E1)

- outcome(proposal, r6, stopped by the policy)

### outcome(proposal, r2, ?E1)

- outcome(proposal, r2, stopped by the policy)

### outcome(proposal, r4, ?E1)

- outcome(proposal, r4, stopped by the policy)

### outcome(proposal, r5, ?E1)

- outcome(proposal, r5, stopped by the policy)

### outcome(proposal, r11, ?E1)

- outcome(proposal, r11, stopped by the policy)

### outcome(proposal, r10, ?E1)

- outcome(proposal, r10, go ahead)

### outcome(proposal, r1, ?E1)

- outcome(proposal, r1, go ahead)

### outcome(proposal, r7, ?E1)

- outcome(proposal, r7, stopped by the visitor)

### outcome(proposal, r8, ?E1)

- outcome(proposal, r8, stopped by the visitor)

### outcome(proposal, r9, ?E1)

- outcome(proposal, r9, ask the visitor first)

### question 3(?F1, ?G1)

- question 3(r3, sharing for marketing)
- question 3(r6, lab results to America)
- question 3(r2, consent is not the ground)
- question 3(r2, consent is not given)
- question 3(r4, consent is not given)
- question 3(r5, names are not replaced)
- question 3(r2, it is no research)
- question 3(r5, it is after 2026)
- question 3(r11, no rule permits it)

### question 4(?H1, ?I1)

- question 4(r6, lab results to America)

### overruled(?J1, ?K1)

- overruled(r6, lab results to America)

### forbidden(r1, ?L1)

No answers.

### forbidden(r6, ?L1)

- forbidden(r6, lab results to America)

### forbidden(r7, ?L1)

No answers.

### forbidden(r8, ?L1)

No answers.

### forbidden(r9, ?L1)

No answers.

### forbidden(r10, ?L1)

No answers.

### question 5(?M1, ?N1, ?O1)

- question 5(proposal, r1, within 90 days)
- question 5(today, r10, within 90 days)
- question 5(proposal, r10, within 90 days)

### delete(?P1, ?Q1, ?R1)

- delete(proposal, r1, within 90 days)
- delete(today, r10, within 90 days)
- delete(proposal, r10, within 90 days)

### outcome(?S1, ?T1, go ahead)

- outcome(proposal, r1, go ahead)
- outcome(today, r10, go ahead)
- outcome(proposal, r10, go ahead)

### question 6(?U1, ?V1, ?W1, ?X1)

- question 6(today, lost laptop, no report, need not be told)
- question 6(proposal, lost laptop, no report, need not be told)
- question 6(today, researcher addresses, report in 72 hours, need not be told)
- question 6(proposal, researcher addresses, no report, need not be told)
- question 6(today, patient records, report in 72 hours, must be told without delay)
- question 6(proposal, patient records, report in 96 hours at one entry point, must be told without delay)

### report(?Y1, ?Z1, ?A2, ?B2)

- report(today, lost laptop, no report, need not be told)
- report(proposal, lost laptop, no report, need not be told)
- report(today, researcher addresses, report in 72 hours, need not be told)
- report(proposal, researcher addresses, no report, need not be told)
- report(today, patient records, report in 72 hours, must be told without delay)
- report(proposal, patient records, report in 96 hours at one entry point, must be told without delay)

### check 1 holds(?C2, ?D2, ?E2)

- check 1 holds(today, r3, stopped by the policy)
- check 1 holds(today, r6, stopped by the policy)
- check 1 holds(today, r2, stopped by the policy)
- check 1 holds(today, r4, stopped by the policy)
- check 1 holds(today, r5, stopped by the policy)
- check 1 holds(today, r11, stopped by the policy)
- check 1 holds(proposal, r3, stopped by the policy)
- check 1 holds(proposal, r6, stopped by the policy)
- check 1 holds(proposal, r2, stopped by the policy)
- check 1 holds(proposal, r4, stopped by the policy)
- check 1 holds(proposal, r5, stopped by the policy)
- check 1 holds(proposal, r11, stopped by the policy)
- check 1 holds(proposal, r1, go ahead)
- check 1 holds(today, r10, go ahead)
- check 1 holds(proposal, r10, go ahead)
- check 1 holds(today, r1, ask the visitor first)
- check 1 holds(today, r7, ask the visitor first)
- check 1 holds(today, r8, ask the visitor first)
- check 1 holds(today, r9, ask the visitor first)
- check 1 holds(proposal, r9, ask the visitor first)
- check 1 holds(proposal, r7, stopped by the visitor)
- check 1 holds(proposal, r8, stopped by the visitor)

### outcome(?F2, ?G2, ?H2)

- outcome(today, r3, stopped by the policy)
- outcome(today, r6, stopped by the policy)
- outcome(today, r2, stopped by the policy)
- outcome(today, r4, stopped by the policy)
- outcome(today, r5, stopped by the policy)
- outcome(today, r11, stopped by the policy)
- outcome(proposal, r3, stopped by the policy)
- outcome(proposal, r6, stopped by the policy)
- outcome(proposal, r2, stopped by the policy)
- outcome(proposal, r4, stopped by the policy)
- outcome(proposal, r5, stopped by the policy)
- outcome(proposal, r11, stopped by the policy)
- outcome(proposal, r1, go ahead)
- outcome(today, r10, go ahead)
- outcome(proposal, r10, go ahead)
- outcome(today, r1, ask the visitor first)
- outcome(today, r7, ask the visitor first)
- outcome(today, r8, ask the visitor first)
- outcome(today, r9, ask the visitor first)
- outcome(proposal, r9, ask the visitor first)
- outcome(proposal, r7, stopped by the visitor)
- outcome(proposal, r8, stopped by the visitor)

### outcome(today, r3, ?I2)

- outcome(today, r3, stopped by the policy)

### md:count(\[stopped by the policy\], ?J2)

- md:count(\[stopped by the policy\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?K2)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?L2)

- md:srl\_compare(1, 1, "=")

### outcome(?M2, r3, ?N2)

- outcome(today, r3, stopped by the policy)
- outcome(proposal, r3, stopped by the policy)

### md:count(\[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\], ?O2)

- md:count(\[\[proposal, stopped by the policy\], \[today, stopped by the policy\]\], 2)

### md:compare(ge, 2, 1)

Yes.

### md:order(2, 1, ?P2)

- md:order(2, 1, "\>")

### md:srl\_compare(2, 1, ?Q2)

- md:srl\_compare(2, 1, "\>")

### outcome(today, r6, ?I2)

- outcome(today, r6, stopped by the policy)

### outcome(?M2, r6, ?N2)

- outcome(today, r6, stopped by the policy)
- outcome(proposal, r6, stopped by the policy)

### outcome(today, r2, ?I2)

- outcome(today, r2, stopped by the policy)

### outcome(?M2, r2, ?N2)

- outcome(today, r2, stopped by the policy)
- outcome(proposal, r2, stopped by the policy)

### outcome(today, r4, ?I2)

- outcome(today, r4, stopped by the policy)

### outcome(?M2, r4, ?N2)

- outcome(today, r4, stopped by the policy)
- outcome(proposal, r4, stopped by the policy)

### outcome(today, r5, ?I2)

- outcome(today, r5, stopped by the policy)

### outcome(?M2, r5, ?N2)

- outcome(today, r5, stopped by the policy)
- outcome(proposal, r5, stopped by the policy)

### outcome(today, r11, ?I2)

- outcome(today, r11, stopped by the policy)

### outcome(?M2, r11, ?N2)

- outcome(today, r11, stopped by the policy)
- outcome(proposal, r11, stopped by the policy)

### md:count(\[go ahead\], ?J2)

- md:count(\[go ahead\], 1)

### outcome(?M2, r1, ?N2)

- outcome(proposal, r1, go ahead)
- outcome(today, r1, ask the visitor first)

### md:count(\[\[proposal, go ahead\], \[today, ask the visitor first\]\], ?O2)

- md:count(\[\[proposal, go ahead\], \[today, ask the visitor first\]\], 2)

### outcome(today, r10, ?I2)

- outcome(today, r10, go ahead)

### outcome(?M2, r10, ?N2)

- outcome(today, r10, go ahead)
- outcome(proposal, r10, go ahead)

### md:count(\[\[proposal, go ahead\], \[today, go ahead\]\], ?O2)

- md:count(\[\[proposal, go ahead\], \[today, go ahead\]\], 2)

### outcome(today, r1, ?I2)

- outcome(today, r1, ask the visitor first)

### md:count(\[ask the visitor first\], ?J2)

- md:count(\[ask the visitor first\], 1)

### outcome(today, r7, ?I2)

- outcome(today, r7, ask the visitor first)

### outcome(?M2, r7, ?N2)

- outcome(today, r7, ask the visitor first)
- outcome(proposal, r7, stopped by the visitor)

### md:count(\[\[proposal, stopped by the visitor\], \[today, ask the visitor first\]\], ?O2)

- md:count(\[\[proposal, stopped by the visitor\], \[today, ask the visitor first\]\], 2)

### outcome(today, r8, ?I2)

- outcome(today, r8, ask the visitor first)

### outcome(?M2, r8, ?N2)

- outcome(today, r8, ask the visitor first)
- outcome(proposal, r8, stopped by the visitor)

### outcome(today, r9, ?I2)

- outcome(today, r9, ask the visitor first)

### outcome(?M2, r9, ?N2)

- outcome(today, r9, ask the visitor first)
- outcome(proposal, r9, ask the visitor first)

### md:count(\[\[proposal, ask the visitor first\], \[today, ask the visitor first\]\], ?O2)

- md:count(\[\[proposal, ask the visitor first\], \[today, ask the visitor first\]\], 2)

### md:count(\[stopped by the visitor\], ?J2)

- md:count(\[stopped by the visitor\], 1)

### check 1 fails(?R2, ?S2, ?T2)

No answers.

### check 1 holds(today, r3, stopped by the policy)

Yes.

### check 1 holds(today, r6, stopped by the policy)

Yes.

### check 1 holds(today, r2, stopped by the policy)

Yes.

### check 1 holds(today, r4, stopped by the policy)

Yes.

### check 1 holds(today, r5, stopped by the policy)

Yes.

### check 1 holds(today, r11, stopped by the policy)

Yes.

### check 1 holds(proposal, r3, stopped by the policy)

Yes.

### check 1 holds(proposal, r6, stopped by the policy)

Yes.

### check 1 holds(proposal, r2, stopped by the policy)

Yes.

### check 1 holds(proposal, r4, stopped by the policy)

Yes.

### check 1 holds(proposal, r5, stopped by the policy)

Yes.

### check 1 holds(proposal, r11, stopped by the policy)

Yes.

### check 1 holds(proposal, r1, go ahead)

Yes.

### check 1 holds(today, r10, go ahead)

Yes.

### check 1 holds(proposal, r10, go ahead)

Yes.

### check 1 holds(today, r1, ask the visitor first)

Yes.

### check 1 holds(today, r7, ask the visitor first)

Yes.

### check 1 holds(today, r8, ask the visitor first)

Yes.

### check 1 holds(today, r9, ask the visitor first)

Yes.

### check 1 holds(proposal, r9, ask the visitor first)

Yes.

### check 1 holds(proposal, r7, stopped by the visitor)

Yes.

### check 1 holds(proposal, r8, stopped by the visitor)

Yes.

### check 2 holds(?U2, ?V2, ?W2)

- check 2 holds(r1, ask the visitor first, go ahead)
- check 2 holds(r7, ask the visitor first, stopped by the visitor)
- check 2 holds(r8, ask the visitor first, stopped by the visitor)

### refusal(r1, ?X2)

No answers.

### md:count("\[\]", ?Y2)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?Z2)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?A3)

- md:srl\_compare(0, 0, "=")

### refusal(r7, ?X2)

No answers.

### refusal(r8, ?X2)

No answers.

### check 2 fails(?B3, ?C3, ?D3)

No answers.

### check 2 holds(r1, ask the visitor first, go ahead)

Yes.

### check 2 holds(r7, ask the visitor first, stopped by the visitor)

Yes.

### check 2 holds(r8, ask the visitor first, stopped by the visitor)

Yes.

### check 3 holds(?E3, ?F3, ?G3)

- check 3 holds(proposal, r1, within 90 days)
- check 3 holds(today, r10, within 90 days)
- check 3 holds(proposal, r10, within 90 days)

### refusal(r10, ?H3)

No answers.

### check 3 fails(?I3, ?J3, ?K3)

No answers.

### check 3 holds(proposal, r1, within 90 days)

Yes.

### check 3 holds(today, r10, within 90 days)

Yes.

### check 3 holds(proposal, r10, within 90 days)

Yes.

### check 4 holds(?L3, ?M3)

- check 4 holds(r3, sharing for marketing)
- check 4 holds(r6, lab results to America)
- check 4 holds(r2, consent is not the ground)
- check 4 holds(r2, consent is not given)
- check 4 holds(r4, consent is not given)
- check 4 holds(r5, names are not replaced)
- check 4 holds(r2, it is no research)
- check 4 holds(r5, it is after 2026)
- check 4 holds(r11, no rule permits it)

### outcome(today, r3, stopped by the policy)

Yes.

### outcome(proposal, r3, stopped by the policy)

Yes.

### outcome(today, r6, stopped by the policy)

Yes.

### outcome(proposal, r6, stopped by the policy)

Yes.

### outcome(today, r2, stopped by the policy)

Yes.

### outcome(proposal, r2, stopped by the policy)

Yes.

### outcome(today, r4, stopped by the policy)

Yes.

### outcome(proposal, r4, stopped by the policy)

Yes.

### outcome(today, r5, stopped by the policy)

Yes.

### outcome(proposal, r5, stopped by the policy)

Yes.

### outcome(today, r11, stopped by the policy)

Yes.

### outcome(proposal, r11, stopped by the policy)

Yes.

### check 4 fails(?N3, ?O3)

No answers.

### check 4 holds(r3, sharing for marketing)

Yes.

### check 4 holds(r6, lab results to America)

Yes.

### check 4 holds(r2, consent is not the ground)

Yes.

### check 4 holds(r2, consent is not given)

Yes.

### check 4 holds(r4, consent is not given)

Yes.

### check 4 holds(r5, names are not replaced)

Yes.

### check 4 holds(r2, it is no research)

Yes.

### check 4 holds(r5, it is after 2026)

Yes.

### check 4 holds(r11, no rule permits it)

Yes.

### outcome(today, r10, go ahead)

Yes.

### outcome(today, r1, ask the visitor first)

Yes.

### outcome(today, r9, ask the visitor first)

Yes.

### outcome(proposal, r1, go ahead)

Yes.

### outcome(proposal, r9, ask the visitor first)

Yes.

### outcome(proposal, r10, go ahead)

Yes.

### changed(r7, ask the visitor first, stopped by the visitor)

Yes.

### changed(r8, ask the visitor first, stopped by the visitor)

Yes.

### refusal(r2, it is no research)

Yes.

### refusal(r2, consent is not the ground)

Yes.

### refusal(r4, consent is not given)

Yes.

### refusal(r5, names are not replaced)

Yes.

### refusal(r5, it is after 2026)

Yes.

### refusal(r3, sharing for marketing)

Yes.

### refusal(r11, no rule permits it)

Yes.

### refusal(r3, no rule permits it)

No.

### delete(proposal, r1, within 90 days)

Yes.

### overruled(r6, lab results to America)

Yes.

### overruled(r3, sharing for marketing)

No.

### report(proposal, researcher addresses, no report, need not be told)

Yes.

### report(today, patient records, report in 72 hours, must be told without delay)

Yes.
