# Proof in Logic Markdown

## Answers

### issued(?person, ?rule)

- issued([Alice], [may issue])

### refused(?person, ?rule)

- refused([Bob], [must wait])

### conflict(?person, ?may, ?wait)

- conflict([Bob], [may issue], [must wait])

## Check results

### issued(?person, ?rule)

- [x] issued([Alice], [may issue])

### conflict(?person, ?may, ?wait)

- [x] conflict([Bob], [may issue], [must wait])

### refused(?person, ?rule)

- [x] refused([Bob], [must wait])

## Steps

### question 1([Alice], [may issue])

Clause 4, line 43:

?person = [Alice], ?rule = [may issue]

- issued([Alice], [may issue])

### issued([Alice], [may issue])

Clause 1, line 21:

?request = <https://example.org/handicap-card#issueAlice>, ?person = [Alice], ?rule = [may issue]

- subject(<https://example.org/handicap-card#issueAlice>, [Alice])
- decision(<https://example.org/handicap-card#issueAlice>, [allowed])
- permitted(<https://example.org/handicap-card#issueAlice>, [may issue])

### subject(<https://example.org/handicap-card#issueAlice>, [Alice])

Clause 251, line 12:

`S` = <https://example.org/handicap-card#issueAlice>, `O` = [Alice], `V` = [Alice]

- <https://example.org/handicap-card#issueAlice> [subject] [Alice]
- md:resource(<https://example.org/handicap-card#issueAlice>)
- md:value([Alice], [Alice])

### decision(<https://example.org/handicap-card#issueAlice>, [allowed])

Clause 254, line 13:

`S` = <https://example.org/handicap-card#issueAlice>, `O` = [allowed], `V` = [allowed]

- <https://example.org/handicap-card#issueAlice> [decision] [allowed]
- md:resource(<https://example.org/handicap-card#issueAlice>)
- md:value([allowed], [allowed])

### <https://example.org/handicap-card#issueAlice> [decision] [allowed]

Clause 564:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `Status` = [allowed]

- `odrl_decision(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_resource(iri('https://example.org/handicap-card#issueAlice'))`

### `odrl_decision(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

Clause 549:

`E` = <https://example.org/handicap-card#evaluation>, `A` = <https://example.org/handicap-card#issueAlice>, `Status` = [allowed]

- `odrl_result(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- not `odrl_open(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'))`

### `odrl_result(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

Clause 547:

`E` = <https://example.org/handicap-card#evaluation>, `A` = <https://example.org/handicap-card#issueAlice>, `Status` = [allowed], `Q` = <https://example.org/handicap-card#issueAlice>, `_0` = "\[\]"

- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#issueAlice'), [])`
- `odrl_outcome(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#issueAlice'), [])`

Clause 482:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>

- `odrl_choices(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), [])`

### `odrl_choices(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), [])`

Clause 475:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `P` = ?A, `N` = ?B, `Values` = ?C, `S` = ?D, `Choices` = "\[\]"

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), 'request')`
- `findall_sorted(choice(A, B, C), and(odrl_alternatives(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), D, A, B), odrl_tested(iri('https://example.org/handicap-card#evaluation'), A), odrl_one_of(B, C)), [])`

### `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), 'request')`

Clause 330:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>

- `odrl_evaluation(iri('https://example.org/handicap-card#evaluation'))`
- <https://example.org/handicap-card#evaluation> [request] <https://example.org/handicap-card#issueAlice>

### `odrl_evaluation(iri('https://example.org/handicap-card#evaluation'))`

Clause 327:

`E` = <https://example.org/handicap-card#evaluation>

- <https://example.org/handicap-card#evaluation> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://eyereasoner.github.io/eyemind/odrl#Evaluation>

### `odrl_outcome(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

Clause 544:

`E` = <https://example.org/handicap-card#evaluation>, `_0` = <https://example.org/handicap-card#issueAlice>, `Q` = <https://example.org/handicap-card#issueAlice>, `_1` = "\[\]"

- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#issueAlice'), [])`
- not `odrl_blocked(iri('https://example.org/handicap-card#evaluation'))`
- not `odrl_uncertain(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'))`
- `odrl_retained_kind(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), 'permission')`
- `or(odrl_input(iri('https://example.org/handicap-card#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_retained_kind(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), 'prohibition')))`

### `odrl_retained_kind(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), 'permission')`

Clause 537:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `K` = permission, `_0` = <https://example.org/handicap-card#eligibility>, `_1` = [may issue]

- `odrl_retained(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`

### `odrl_retained(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`

Clause 535:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `P` = <https://example.org/handicap-card#eligibility>, `R` = [may issue]

- `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- not `odrl_void_policy(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#eligibility'))`
- `or(odrl_policy_strategy(iri('https://example.org/handicap-card#eligibility'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_has(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), 'prohibition')))`

### `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`

Clause 528:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `P` = <https://example.org/handicap-card#eligibility>, `R` = [may issue], `K` = permission

- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- not `odrl_failed(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'))`
- not `odrl_unknown(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'))`

### `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`

Clause 502:

`E` = <https://example.org/handicap-card#evaluation>, `P` = <https://example.org/handicap-card#eligibility>, `R` = [may issue], `K` = permission, `A` = <https://example.org/handicap-card#issueAlice>, `Q` = <https://example.org/handicap-card#issueAlice>, `_0` = "\[\]", `Who` = <https://example.org/handicap-card#CivicOffice>, `Act` = <https://example.org/handicap-card#issueHandicapCard>, `Target` = <https://example.org/handicap-card#HandicapCardService>

- `odrl_rule(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#issueAlice'), [])`
- not `odrl_syntax_error(iri('https://example.org/handicap-card#evaluation'))`
- [may issue] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/handicap-card#CivicOffice>
- <https://example.org/handicap-card#issueAlice> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/handicap-card#CivicOffice>
- [may issue] <http://www.w3.org/ns/odrl/2/action> <https://example.org/handicap-card#issueHandicapCard>
- <https://example.org/handicap-card#issueAlice> <http://www.w3.org/ns/odrl/2/action> <https://example.org/handicap-card#issueHandicapCard>
- [may issue] <http://www.w3.org/ns/odrl/2/target> <https://example.org/handicap-card#HandicapCardService>
- <https://example.org/handicap-card#issueAlice> <http://www.w3.org/ns/odrl/2/target> <https://example.org/handicap-card#HandicapCardService>

### `odrl_rule(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`

Clause 331:

`E` = <https://example.org/handicap-card#evaluation>, `P` = <https://example.org/handicap-card#eligibility>, `R` = [may issue]

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#eligibility'), 'policy')`
- <https://example.org/handicap-card#eligibility> <http://www.w3.org/ns/odrl/2/permission> [may issue]

### `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#eligibility'), 'policy')`

Clause 329:

`E` = <https://example.org/handicap-card#evaluation>, `P` = <https://example.org/handicap-card#eligibility>

- `odrl_evaluation(iri('https://example.org/handicap-card#evaluation'))`
- <https://example.org/handicap-card#evaluation> <https://eyereasoner.github.io/eyemind/odrl#policy> <https://example.org/handicap-card#eligibility>

### `or(odrl_policy_strategy(iri('https://example.org/handicap-card#eligibility'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_has(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), 'prohibition')))`

By its parts:

- `not(odrl_has(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), 'prohibition'))`

### `or(odrl_input(iri('https://example.org/handicap-card#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_retained_kind(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), 'prohibition')))`

By its parts:

- `not(odrl_retained_kind(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), 'prohibition'))`

### permitted(<https://example.org/handicap-card#issueAlice>, [may issue])

Clause 256, line 14:

`S` = <https://example.org/handicap-card#issueAlice>, `O` = [may issue], `V` = [may issue]

- <https://example.org/handicap-card#issueAlice> [permission] [may issue]
- md:resource(<https://example.org/handicap-card#issueAlice>)
- md:value([may issue], [may issue])

### <https://example.org/handicap-card#issueAlice> [permission] [may issue]

Clause 567:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `P` = <https://example.org/handicap-card#eligibility>, `R` = [may issue]

- `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), applies(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission'))`

### `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), applies(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission'))`

Clause 557:

`E` = <https://example.org/handicap-card#evaluation>, `A` = <https://example.org/handicap-card#issueAlice>, `Finding` = `applies(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`, `Q` = <https://example.org/handicap-card#issueAlice>, `_0` = "\[\]"

- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#issueAlice'), [])`
- `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), applies(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission'))`
- not `odrl_lacks(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), applies(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission'))`

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), applies(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission'))`

Clause 552:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `P` = <https://example.org/handicap-card#eligibility>, `R` = [may issue], `K` = permission

- `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`

### subject(<https://example.org/handicap-card#aliceState>, [Alice])

Clause 251, line 12:

`S` = <https://example.org/handicap-card#aliceState>, `O` = [Alice], `V` = [Alice]

- <https://example.org/handicap-card#aliceState> [subject] [Alice]
- md:resource(<https://example.org/handicap-card#aliceState>)
- md:value([Alice], [Alice])

### subject(<https://example.org/handicap-card#issueBob>, [Bob])

Clause 251, line 12:

`S` = <https://example.org/handicap-card#issueBob>, `O` = [Bob], `V` = [Bob]

- <https://example.org/handicap-card#issueBob> [subject] [Bob]
- md:resource(<https://example.org/handicap-card#issueBob>)
- md:value([Bob], [Bob])

### subject(<https://example.org/handicap-card#bobState>, [Bob])

Clause 251, line 12:

`S` = <https://example.org/handicap-card#bobState>, `O` = [Bob], `V` = [Bob]

- <https://example.org/handicap-card#bobState> [subject] [Bob]
- md:resource(<https://example.org/handicap-card#bobState>)
- md:value([Bob], [Bob])

### decision(<https://example.org/handicap-card#issueBob>, [prohibited])

Clause 254, line 13:

`S` = <https://example.org/handicap-card#issueBob>, `O` = [prohibited], `V` = [prohibited]

- <https://example.org/handicap-card#issueBob> [decision] [prohibited]
- md:resource(<https://example.org/handicap-card#issueBob>)
- md:value([prohibited], [prohibited])

### <https://example.org/handicap-card#issueBob> [decision] [prohibited]

Clause 564:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `Status` = [prohibited]

- `odrl_decision(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`
- `odrl_resource(iri('https://example.org/handicap-card#issueBob'))`

### `odrl_decision(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

Clause 549:

`E` = <https://example.org/handicap-card#evaluation>, `A` = <https://example.org/handicap-card#issueBob>, `Status` = [prohibited]

- `odrl_result(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`
- not `odrl_open(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'))`

### `odrl_result(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

Clause 547:

`E` = <https://example.org/handicap-card#evaluation>, `A` = <https://example.org/handicap-card#issueBob>, `Status` = [prohibited], `Q` = <https://example.org/handicap-card#issueBob>, `_0` = "\[\]"

- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#issueBob'), [])`
- `odrl_outcome(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#issueBob'), [])`

Clause 482:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>

- `odrl_choices(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), [])`

### `odrl_choices(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), [])`

Clause 475:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `P` = ?A, `N` = ?B, `Values` = ?C, `S` = ?D, `Choices` = "\[\]"

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), 'request')`
- `findall_sorted(choice(A, B, C), and(odrl_alternatives(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), D, A, B), odrl_tested(iri('https://example.org/handicap-card#evaluation'), A), odrl_one_of(B, C)), [])`

### `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), 'request')`

Clause 330:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>

- `odrl_evaluation(iri('https://example.org/handicap-card#evaluation'))`
- <https://example.org/handicap-card#evaluation> [request] <https://example.org/handicap-card#issueBob>

### `odrl_outcome(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

Clause 545:

`E` = <https://example.org/handicap-card#evaluation>, `_0` = <https://example.org/handicap-card#issueBob>, `Q` = <https://example.org/handicap-card#issueBob>, `_1` = "\[\]"

- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#issueBob'), [])`
- not `odrl_blocked(iri('https://example.org/handicap-card#evaluation'))`
- not `odrl_uncertain(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'))`
- `odrl_retained_kind(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), 'prohibition')`
- `or(odrl_input(iri('https://example.org/handicap-card#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/prohibit')), not(odrl_retained_kind(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), 'permission')))`

### `odrl_retained_kind(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), 'prohibition')`

Clause 537:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `K` = prohibition, `_0` = <https://example.org/handicap-card#administrativeHold>, `_1` = [must wait]

- `odrl_retained(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

### `odrl_retained(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

Clause 536:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `P` = <https://example.org/handicap-card#administrativeHold>, `R` = [must wait]

- `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`
- not `odrl_void_policy(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#administrativeHold'))`
- `or(odrl_policy_strategy(iri('https://example.org/handicap-card#administrativeHold'), iri('http://www.w3.org/ns/odrl/2/prohibit')), not(odrl_has(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), 'permission')))`

### `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

Clause 528:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `P` = <https://example.org/handicap-card#administrativeHold>, `R` = [must wait], `K` = prohibition

- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`
- not `odrl_failed(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'))`
- not `odrl_unknown(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'))`

### `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

Clause 502:

`E` = <https://example.org/handicap-card#evaluation>, `P` = <https://example.org/handicap-card#administrativeHold>, `R` = [must wait], `K` = prohibition, `A` = <https://example.org/handicap-card#issueBob>, `Q` = <https://example.org/handicap-card#issueBob>, `_0` = "\[\]", `Who` = <https://example.org/handicap-card#CivicOffice>, `Act` = <https://example.org/handicap-card#issueHandicapCard>, `Target` = <https://example.org/handicap-card#HandicapCardService>

- `odrl_rule(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`
- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#issueBob'), [])`
- not `odrl_syntax_error(iri('https://example.org/handicap-card#evaluation'))`
- [must wait] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/handicap-card#CivicOffice>
- <https://example.org/handicap-card#issueBob> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/handicap-card#CivicOffice>
- [must wait] <http://www.w3.org/ns/odrl/2/action> <https://example.org/handicap-card#issueHandicapCard>
- <https://example.org/handicap-card#issueBob> <http://www.w3.org/ns/odrl/2/action> <https://example.org/handicap-card#issueHandicapCard>
- [must wait] <http://www.w3.org/ns/odrl/2/target> <https://example.org/handicap-card#HandicapCardService>
- <https://example.org/handicap-card#issueBob> <http://www.w3.org/ns/odrl/2/target> <https://example.org/handicap-card#HandicapCardService>

### `odrl_rule(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

Clause 332:

`E` = <https://example.org/handicap-card#evaluation>, `P` = <https://example.org/handicap-card#administrativeHold>, `R` = [must wait]

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#administrativeHold'), 'policy')`
- <https://example.org/handicap-card#administrativeHold> <http://www.w3.org/ns/odrl/2/prohibition> [must wait]

### `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#administrativeHold'), 'policy')`

Clause 329:

`E` = <https://example.org/handicap-card#evaluation>, `P` = <https://example.org/handicap-card#administrativeHold>

- `odrl_evaluation(iri('https://example.org/handicap-card#evaluation'))`
- <https://example.org/handicap-card#evaluation> <https://eyereasoner.github.io/eyemind/odrl#policy> <https://example.org/handicap-card#administrativeHold>

### `or(odrl_policy_strategy(iri('https://example.org/handicap-card#administrativeHold'), iri('http://www.w3.org/ns/odrl/2/prohibit')), not(odrl_has(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), 'permission')))`

By its parts:

- `not(odrl_has(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), 'permission'))`

### `or(odrl_input(iri('https://example.org/handicap-card#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/prohibit')), not(odrl_retained_kind(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), 'permission')))`

By its parts:

- `odrl_input(iri('https://example.org/handicap-card#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/prohibit'))`

### permitted(<https://example.org/handicap-card#issueBob>, [may issue])

Clause 256, line 14:

`S` = <https://example.org/handicap-card#issueBob>, `O` = [may issue], `V` = [may issue]

- <https://example.org/handicap-card#issueBob> [permission] [may issue]
- md:resource(<https://example.org/handicap-card#issueBob>)
- md:value([may issue], [may issue])

### <https://example.org/handicap-card#issueBob> [permission] [may issue]

Clause 567:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `P` = <https://example.org/handicap-card#eligibility>, `R` = [may issue]

- `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), applies(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission'))`

### `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), applies(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission'))`

Clause 557:

`E` = <https://example.org/handicap-card#evaluation>, `A` = <https://example.org/handicap-card#issueBob>, `Finding` = `applies(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`, `Q` = <https://example.org/handicap-card#issueBob>, `_0` = "\[\]"

- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#issueBob'), [])`
- `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), applies(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission'))`
- not `odrl_lacks(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), applies(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission'))`

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), applies(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission'))`

Clause 552:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `P` = <https://example.org/handicap-card#eligibility>, `R` = [may issue], `K` = permission

- `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`

### `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`

Clause 528:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `P` = <https://example.org/handicap-card#eligibility>, `R` = [may issue], `K` = permission

- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- not `odrl_failed(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'))`
- not `odrl_unknown(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'))`

### `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`

Clause 502:

`E` = <https://example.org/handicap-card#evaluation>, `P` = <https://example.org/handicap-card#eligibility>, `R` = [may issue], `K` = permission, `A` = <https://example.org/handicap-card#issueBob>, `Q` = <https://example.org/handicap-card#issueBob>, `_0` = "\[\]", `Who` = <https://example.org/handicap-card#CivicOffice>, `Act` = <https://example.org/handicap-card#issueHandicapCard>, `Target` = <https://example.org/handicap-card#HandicapCardService>

- `odrl_rule(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#issueBob'), [])`
- not `odrl_syntax_error(iri('https://example.org/handicap-card#evaluation'))`
- [may issue] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/handicap-card#CivicOffice>
- <https://example.org/handicap-card#issueBob> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/handicap-card#CivicOffice>
- [may issue] <http://www.w3.org/ns/odrl/2/action> <https://example.org/handicap-card#issueHandicapCard>
- <https://example.org/handicap-card#issueBob> <http://www.w3.org/ns/odrl/2/action> <https://example.org/handicap-card#issueHandicapCard>
- [may issue] <http://www.w3.org/ns/odrl/2/target> <https://example.org/handicap-card#HandicapCardService>
- <https://example.org/handicap-card#issueBob> <http://www.w3.org/ns/odrl/2/target> <https://example.org/handicap-card#HandicapCardService>

### <https://example.org/handicap-card#evaluation> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://eyereasoner.github.io/eyemind/odrl#EvaluationReport>

Clause 559:

`E` = <https://example.org/handicap-card#evaluation>

- `odrl_evaluation(iri('https://example.org/handicap-card#evaluation'))`

### <https://example.org/handicap-card#evaluation> <https://eyereasoner.github.io/eyemind/odrl#policy> <https://example.org/handicap-card#eligibility>

Clause 560:

`E` = <https://example.org/handicap-card#evaluation>, `P` = <https://example.org/handicap-card#eligibility>

- `odrl_evaluation(iri('https://example.org/handicap-card#evaluation'))`
- <https://example.org/handicap-card#evaluation> <https://eyereasoner.github.io/eyemind/odrl#policy> <https://example.org/handicap-card#eligibility>

### <https://example.org/handicap-card#evaluation> <https://eyereasoner.github.io/eyemind/odrl#policy> <https://example.org/handicap-card#administrativeHold>

Clause 560:

`E` = <https://example.org/handicap-card#evaluation>, `P` = <https://example.org/handicap-card#administrativeHold>

- `odrl_evaluation(iri('https://example.org/handicap-card#evaluation'))`
- <https://example.org/handicap-card#evaluation> <https://eyereasoner.github.io/eyemind/odrl#policy> <https://example.org/handicap-card#administrativeHold>

### <https://example.org/handicap-card#evaluation> <https://eyereasoner.github.io/eyemind/odrl#conflictStrategy> <http://www.w3.org/ns/odrl/2/prohibit>

Clause 561:

`E` = <https://example.org/handicap-card#evaluation>, `S` = <http://www.w3.org/ns/odrl/2/prohibit>

- `odrl_evaluation(iri('https://example.org/handicap-card#evaluation'))`
- <https://example.org/handicap-card#evaluation> <https://eyereasoner.github.io/eyemind/odrl#conflictStrategy> <http://www.w3.org/ns/odrl/2/prohibit>

### <https://example.org/handicap-card#issueAlice> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://eyereasoner.github.io/eyemind/odrl#Request>

Clause 566:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `V` = <https://eyereasoner.github.io/eyemind/odrl#Request>

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), 'request')`
- `odrl_resource(iri('https://example.org/handicap-card#issueAlice'))`
- <https://example.org/handicap-card#issueAlice> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://eyereasoner.github.io/eyemind/odrl#Request>

### <https://example.org/handicap-card#issueAlice> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/handicap-card#CivicOffice>

Clause 566:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `P` = <http://www.w3.org/ns/odrl/2/assignee>, `V` = <https://example.org/handicap-card#CivicOffice>

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), 'request')`
- `odrl_resource(iri('https://example.org/handicap-card#issueAlice'))`
- <https://example.org/handicap-card#issueAlice> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/handicap-card#CivicOffice>

### <https://example.org/handicap-card#issueAlice> <http://www.w3.org/ns/odrl/2/action> <https://example.org/handicap-card#issueHandicapCard>

Clause 566:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `P` = <http://www.w3.org/ns/odrl/2/action>, `V` = <https://example.org/handicap-card#issueHandicapCard>

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), 'request')`
- `odrl_resource(iri('https://example.org/handicap-card#issueAlice'))`
- <https://example.org/handicap-card#issueAlice> <http://www.w3.org/ns/odrl/2/action> <https://example.org/handicap-card#issueHandicapCard>

### <https://example.org/handicap-card#issueAlice> <http://www.w3.org/ns/odrl/2/target> <https://example.org/handicap-card#HandicapCardService>

Clause 566:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `P` = <http://www.w3.org/ns/odrl/2/target>, `V` = <https://example.org/handicap-card#HandicapCardService>

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), 'request')`
- `odrl_resource(iri('https://example.org/handicap-card#issueAlice'))`
- <https://example.org/handicap-card#issueAlice> <http://www.w3.org/ns/odrl/2/target> <https://example.org/handicap-card#HandicapCardService>

### <https://example.org/handicap-card#issueAlice> [subject] [Alice]

Clause 566:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `P` = [subject], `V` = [Alice]

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), 'request')`
- `odrl_resource(iri('https://example.org/handicap-card#issueAlice'))`
- <https://example.org/handicap-card#issueAlice> [subject] [Alice]

### <https://example.org/handicap-card#issueAlice> <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/handicap-card#aliceState>

Clause 566:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `P` = <https://eyereasoner.github.io/eyemind/odrl#state>, `V` = <https://example.org/handicap-card#aliceState>

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), 'request')`
- `odrl_resource(iri('https://example.org/handicap-card#issueAlice'))`
- <https://example.org/handicap-card#issueAlice> <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/handicap-card#aliceState>

### <https://example.org/handicap-card#issueBob> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://eyereasoner.github.io/eyemind/odrl#Request>

Clause 566:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `V` = <https://eyereasoner.github.io/eyemind/odrl#Request>

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), 'request')`
- `odrl_resource(iri('https://example.org/handicap-card#issueBob'))`
- <https://example.org/handicap-card#issueBob> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://eyereasoner.github.io/eyemind/odrl#Request>

### <https://example.org/handicap-card#issueBob> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/handicap-card#CivicOffice>

Clause 566:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `P` = <http://www.w3.org/ns/odrl/2/assignee>, `V` = <https://example.org/handicap-card#CivicOffice>

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), 'request')`
- `odrl_resource(iri('https://example.org/handicap-card#issueBob'))`
- <https://example.org/handicap-card#issueBob> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/handicap-card#CivicOffice>

### <https://example.org/handicap-card#issueBob> <http://www.w3.org/ns/odrl/2/action> <https://example.org/handicap-card#issueHandicapCard>

Clause 566:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `P` = <http://www.w3.org/ns/odrl/2/action>, `V` = <https://example.org/handicap-card#issueHandicapCard>

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), 'request')`
- `odrl_resource(iri('https://example.org/handicap-card#issueBob'))`
- <https://example.org/handicap-card#issueBob> <http://www.w3.org/ns/odrl/2/action> <https://example.org/handicap-card#issueHandicapCard>

### <https://example.org/handicap-card#issueBob> <http://www.w3.org/ns/odrl/2/target> <https://example.org/handicap-card#HandicapCardService>

Clause 566:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `P` = <http://www.w3.org/ns/odrl/2/target>, `V` = <https://example.org/handicap-card#HandicapCardService>

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), 'request')`
- `odrl_resource(iri('https://example.org/handicap-card#issueBob'))`
- <https://example.org/handicap-card#issueBob> <http://www.w3.org/ns/odrl/2/target> <https://example.org/handicap-card#HandicapCardService>

### <https://example.org/handicap-card#issueBob> [subject] [Bob]

Clause 566:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `P` = [subject], `V` = [Bob]

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), 'request')`
- `odrl_resource(iri('https://example.org/handicap-card#issueBob'))`
- <https://example.org/handicap-card#issueBob> [subject] [Bob]

### <https://example.org/handicap-card#issueBob> <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/handicap-card#bobState>

Clause 566:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `P` = <https://eyereasoner.github.io/eyemind/odrl#state>, `V` = <https://example.org/handicap-card#bobState>

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), 'request')`
- `odrl_resource(iri('https://example.org/handicap-card#issueBob'))`
- <https://example.org/handicap-card#issueBob> <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/handicap-card#bobState>

### <https://example.org/handicap-card#evaluation> <https://eyereasoner.github.io/eyemind/odrl#validationStatus> <https://eyereasoner.github.io/eyemind/odrl#Valid>

Clause 562:

`E` = <https://example.org/handicap-card#evaluation>

- `odrl_evaluation(iri('https://example.org/handicap-card#evaluation'))`
- not `odrl_syntax_error(iri('https://example.org/handicap-card#evaluation'))`

### <https://example.org/handicap-card#issueBob> [prohibition] [must wait]

Clause 568:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `P` = <https://example.org/handicap-card#administrativeHold>, `R` = [must wait]

- `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), applies(iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition'))`

### `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), applies(iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition'))`

Clause 557:

`E` = <https://example.org/handicap-card#evaluation>, `A` = <https://example.org/handicap-card#issueBob>, `Finding` = `applies(iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`, `Q` = <https://example.org/handicap-card#issueBob>, `_0` = "\[\]"

- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#issueBob'), [])`
- `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), applies(iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition'))`
- not `odrl_lacks(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), applies(iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition'))`

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), applies(iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition'))`

Clause 552:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `P` = <https://example.org/handicap-card#administrativeHold>, `R` = [must wait], `K` = prohibition

- `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

### <https://example.org/handicap-card#issueAlice> <https://eyereasoner.github.io/eyemind/odrl#unmetConstraint> <https://example.org/handicap-card#held>

Clause 571:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `R` = [must wait], `C` = <https://example.org/handicap-card#held>, `Why` = <https://eyereasoner.github.io/eyemind/odrl#Unsatisfied>, `Left` = <https://example.org/handicap-card#administrativeHold>

- `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), condition(iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('https://example.org/handicap-card#administrativeHold')))`

### `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), condition(iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('https://example.org/handicap-card#administrativeHold')))`

Clause 557:

`E` = <https://example.org/handicap-card#evaluation>, `A` = <https://example.org/handicap-card#issueAlice>, `Finding` = `condition(iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('https://example.org/handicap-card#administrativeHold'))`, `Q` = <https://example.org/handicap-card#issueAlice>, `_0` = "\[\]"

- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#issueAlice'), [])`
- `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), condition(iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('https://example.org/handicap-card#administrativeHold')))`
- not `odrl_lacks(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), condition(iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('https://example.org/handicap-card#administrativeHold')))`

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), condition(iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('https://example.org/handicap-card#administrativeHold')))`

Clause 554:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `R` = [must wait], `C` = <https://example.org/handicap-card#held>, `Status` = unmet, `Why` = <https://eyereasoner.github.io/eyemind/odrl#Unsatisfied>, `Left` = <https://example.org/handicap-card#administrativeHold>

- `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('https://example.org/handicap-card#administrativeHold'))`

### `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('https://example.org/handicap-card#administrativeHold'))`

Clause 519:

`R` = [must wait], `C` = <https://example.org/handicap-card#held>, `E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `Status` = unmet, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Unsatisfied>, `Left` = <https://example.org/handicap-card#administrativeHold>

- [must wait] <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/handicap-card#held>
- `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`
- <https://example.org/handicap-card#held> <http://www.w3.org/ns/odrl/2/leftOperand> <https://example.org/handicap-card#administrativeHold>

### `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`

Clause 511:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `R` = [must wait], `C` = <https://example.org/handicap-card#held>, `V` = `literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`, `K` = boolean, `VN` = false, `W` = `literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`, `WN` = true, `Op` = <http://www.w3.org/ns/odrl/2/eq>

- `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), [literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`
- `odrl_scalar(literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'boolean', 'false')`
- <https://example.org/handicap-card#held> <http://www.w3.org/ns/odrl/2/rightOperand> `literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`
- `odrl_scalar(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'boolean', 'true')`
- <https://example.org/handicap-card#held> <http://www.w3.org/ns/odrl/2/operator> <http://www.w3.org/ns/odrl/2/eq>
- not `odrl_compare(iri('http://www.w3.org/ns/odrl/2/eq'), 'boolean', 'false', 'true')`

### `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), [literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`

Clause 505:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `R` = [must wait], `C` = <https://example.org/handicap-card#held>, `Left` = <https://example.org/handicap-card#administrativeHold>, `A` = <https://example.org/handicap-card#issueAlice>, `Chosen` = "\[\]", `S` = <https://example.org/handicap-card#aliceState>, `V` = ?E, `Values` = \[`literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`\]

- `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'))`
- <https://example.org/handicap-card#held> <http://www.w3.org/ns/odrl/2/leftOperand> <https://example.org/handicap-card#administrativeHold>
- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#issueAlice'), [])`
- <https://example.org/handicap-card#issueAlice> <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/handicap-card#aliceState>
- `findall_sorted(E, odrl_observed(iri('https://example.org/handicap-card#aliceState'), iri('https://example.org/handicap-card#administrativeHold'), [], E), [literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`

### `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'))`

Clause 503:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `P` = <https://example.org/handicap-card#administrativeHold>, `R` = [must wait], `K` = prohibition, `C` = <https://example.org/handicap-card#held>

- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`
- [must wait] <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/handicap-card#held>
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#held'), 'constraint')`

### `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

Clause 502:

`E` = <https://example.org/handicap-card#evaluation>, `P` = <https://example.org/handicap-card#administrativeHold>, `R` = [must wait], `K` = prohibition, `A` = <https://example.org/handicap-card#issueAlice>, `Q` = <https://example.org/handicap-card#issueAlice>, `_0` = "\[\]", `Who` = <https://example.org/handicap-card#CivicOffice>, `Act` = <https://example.org/handicap-card#issueHandicapCard>, `Target` = <https://example.org/handicap-card#HandicapCardService>

- `odrl_rule(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`
- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#issueAlice'), [])`
- not `odrl_syntax_error(iri('https://example.org/handicap-card#evaluation'))`
- [must wait] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/handicap-card#CivicOffice>
- <https://example.org/handicap-card#issueAlice> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/handicap-card#CivicOffice>
- [must wait] <http://www.w3.org/ns/odrl/2/action> <https://example.org/handicap-card#issueHandicapCard>
- <https://example.org/handicap-card#issueAlice> <http://www.w3.org/ns/odrl/2/action> <https://example.org/handicap-card#issueHandicapCard>
- [must wait] <http://www.w3.org/ns/odrl/2/target> <https://example.org/handicap-card#HandicapCardService>
- <https://example.org/handicap-card#issueAlice> <http://www.w3.org/ns/odrl/2/target> <https://example.org/handicap-card#HandicapCardService>

### `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#held'), 'constraint')`

Clause 336:

`E` = <https://example.org/handicap-card#evaluation>, `C` = <https://example.org/handicap-card#held>

- `odrl_root_constraint(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#held'))`
- not <https://example.org/handicap-card#held> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/ns/odrl/2/LogicalConstraint>

### `odrl_root_constraint(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#held'))`

Clause 334:

`E` = <https://example.org/handicap-card#evaluation>, `P` = <https://example.org/handicap-card#administrativeHold>, `R` = [must wait], `K` = prohibition, `C` = <https://example.org/handicap-card#held>

- `odrl_rule(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`
- [must wait] <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/handicap-card#held>

### <https://example.org/handicap-card#evaluation> <https://eyereasoner.github.io/eyemind/odrl#conflict> `skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`

Clause 576:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `PP` = <https://example.org/handicap-card#eligibility>, `PR` = [may issue], `NP` = <https://example.org/handicap-card#administrativeHold>, `NR` = [must wait], `Conflict` = `skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`

- `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), conflict(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')))`

### `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), conflict(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')))`

Clause 557:

`E` = <https://example.org/handicap-card#evaluation>, `A` = <https://example.org/handicap-card#issueBob>, `Finding` = `conflict(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'))`, `Q` = <https://example.org/handicap-card#issueBob>, `_0` = "\[\]"

- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#issueBob'), [])`
- `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), conflict(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')))`
- not `odrl_lacks(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), conflict(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')))`

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), conflict(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')))`

Clause 553:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `PP` = <https://example.org/handicap-card#eligibility>, `PR` = [may issue], `NP` = <https://example.org/handicap-card#administrativeHold>, `NR` = [must wait]

- `odrl_conflict(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'))`

### `odrl_conflict(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'))`

Clause 530:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `PP` = <https://example.org/handicap-card#eligibility>, `PR` = [may issue], `NP` = <https://example.org/handicap-card#administrativeHold>, `NR` = [must wait]

- `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

### `skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Conflict]

Clause 576:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `PP` = <https://example.org/handicap-card#eligibility>, `PR` = [may issue], `NP` = <https://example.org/handicap-card#administrativeHold>, `NR` = [must wait], `Conflict` = `skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`

- `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), conflict(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')))`

### `skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])` [request] <https://example.org/handicap-card#issueBob>

Clause 576:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `PP` = <https://example.org/handicap-card#eligibility>, `PR` = [may issue], `NP` = <https://example.org/handicap-card#administrativeHold>, `NR` = [must wait], `Conflict` = `skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`

- `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), conflict(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')))`

### `skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])` <https://eyereasoner.github.io/eyemind/odrl#permissionPolicy> <https://example.org/handicap-card#eligibility>

Clause 576:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `PP` = <https://example.org/handicap-card#eligibility>, `PR` = [may issue], `NP` = <https://example.org/handicap-card#administrativeHold>, `NR` = [must wait], `Conflict` = `skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`

- `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), conflict(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')))`

### `skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])` <https://eyereasoner.github.io/eyemind/odrl#permissionRule> [may issue]

Clause 576:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `PP` = <https://example.org/handicap-card#eligibility>, `PR` = [may issue], `NP` = <https://example.org/handicap-card#administrativeHold>, `NR` = [must wait], `Conflict` = `skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`

- `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), conflict(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')))`

### `skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])` <https://eyereasoner.github.io/eyemind/odrl#prohibitionPolicy> <https://example.org/handicap-card#administrativeHold>

Clause 576:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `PP` = <https://example.org/handicap-card#eligibility>, `PR` = [may issue], `NP` = <https://example.org/handicap-card#administrativeHold>, `NR` = [must wait], `Conflict` = `skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`

- `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), conflict(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')))`

### `skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])` <https://eyereasoner.github.io/eyemind/odrl#prohibitionRule> [must wait]

Clause 576:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `PP` = <https://example.org/handicap-card#eligibility>, `PR` = [may issue], `NP` = <https://example.org/handicap-card#administrativeHold>, `NR` = [must wait], `Conflict` = `skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`

- `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), conflict(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')))`

### <https://example.org/handicap-card#evaluation> [request] <https://example.org/handicap-card#issueAlice>

Clause 564:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `Status` = [allowed]

- `odrl_decision(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_resource(iri('https://example.org/handicap-card#issueAlice'))`

### <https://example.org/handicap-card#evaluation> [request] <https://example.org/handicap-card#issueBob>

Clause 564:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `Status` = [prohibited]

- `odrl_decision(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`
- `odrl_resource(iri('https://example.org/handicap-card#issueBob'))`

### <https://example.org/handicap-card#evaluation> <https://eyereasoner.github.io/eyemind/odrl#canHappen> <https://example.org/handicap-card#issueAlice>

Clause 565:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>

- `odrl_decision(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### <https://example.org/handicap-card#evaluation> <https://eyereasoner.github.io/eyemind/odrl#conflictCount> 1

Clause 577:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = ?F, `PP` = ?G, `PR` = ?H, `NP` = ?I, `NR` = ?J, `Cs` = \[`conflict(iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'))`\], `N` = 1

- `odrl_evaluation(iri('https://example.org/handicap-card#evaluation'))`
- `findall_sorted(conflict(F, G, H, I, J), odrl_shared(iri('https://example.org/handicap-card#evaluation'), F, conflict(G, H, I, J)), [conflict(iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'))])`
- `odrl_count([conflict(iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'))], 1)`

### `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#evaluation'), 'evaluation')`

Clause 328:

`E` = <https://example.org/handicap-card#evaluation>

- `odrl_evaluation(iri('https://example.org/handicap-card#evaluation'))`

### `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`

Clause 333:

`E` = <https://example.org/handicap-card#evaluation>, `P` = <https://example.org/handicap-card#eligibility>, `R` = [may issue], `K` = permission

- `odrl_rule(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`

### `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

Clause 333:

`E` = <https://example.org/handicap-card#evaluation>, `P` = <https://example.org/handicap-card#administrativeHold>, `R` = [must wait], `K` = prohibition

- `odrl_rule(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

### `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#approved'), 'constraint')`

Clause 336:

`E` = <https://example.org/handicap-card#evaluation>, `C` = <https://example.org/handicap-card#approved>

- `odrl_root_constraint(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#approved'))`
- not <https://example.org/handicap-card#approved> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/ns/odrl/2/LogicalConstraint>

### `odrl_root_constraint(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#approved'))`

Clause 334:

`E` = <https://example.org/handicap-card#evaluation>, `P` = <https://example.org/handicap-card#eligibility>, `R` = [may issue], `K` = permission, `C` = <https://example.org/handicap-card#approved>

- `odrl_rule(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- [may issue] <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/handicap-card#approved>

### `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#resident'), 'constraint')`

Clause 336:

`E` = <https://example.org/handicap-card#evaluation>, `C` = <https://example.org/handicap-card#resident>

- `odrl_root_constraint(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#resident'))`
- not <https://example.org/handicap-card#resident> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/ns/odrl/2/LogicalConstraint>

### `odrl_root_constraint(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#resident'))`

Clause 334:

`E` = <https://example.org/handicap-card#evaluation>, `P` = <https://example.org/handicap-card#eligibility>, `R` = [may issue], `K` = permission, `C` = <https://example.org/handicap-card#resident>

- `odrl_rule(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- [may issue] <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/handicap-card#resident>

### `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#aliceState'), 'state')`

Clause 339:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `S` = <https://example.org/handicap-card#aliceState>

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), 'request')`
- <https://example.org/handicap-card#issueAlice> <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/handicap-card#aliceState>

### `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#bobState'), 'state')`

Clause 339:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `S` = <https://example.org/handicap-card#bobState>

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), 'request')`
- <https://example.org/handicap-card#issueBob> <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/handicap-card#bobState>

### `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueHandicapCard'), 'action')`

Clause 340:

`E` = <https://example.org/handicap-card#evaluation>, `P` = <https://example.org/handicap-card#eligibility>, `R` = [may issue], `K` = permission, `A` = <https://example.org/handicap-card#issueHandicapCard>

- `odrl_rule(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- [may issue] <http://www.w3.org/ns/odrl/2/action> <https://example.org/handicap-card#issueHandicapCard>

### `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('https://example.org/handicap-card#assessmentApproved'))`

Clause 519:

`R` = [may issue], `C` = <https://example.org/handicap-card#approved>, `E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `Status` = met, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Satisfied>, `Left` = <https://example.org/handicap-card#assessmentApproved>

- [may issue] <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/handicap-card#approved>
- `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- <https://example.org/handicap-card#approved> <http://www.w3.org/ns/odrl/2/leftOperand> <https://example.org/handicap-card#assessmentApproved>

### `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

Clause 510:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `R` = [may issue], `C` = <https://example.org/handicap-card#approved>, `V` = `literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`, `K` = boolean, `VN` = true, `W` = `literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`, `WN` = true, `Op` = <http://www.w3.org/ns/odrl/2/eq>

- `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`
- `odrl_scalar(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'boolean', 'true')`
- <https://example.org/handicap-card#approved> <http://www.w3.org/ns/odrl/2/rightOperand> `literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`
- `odrl_scalar(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'boolean', 'true')`
- <https://example.org/handicap-card#approved> <http://www.w3.org/ns/odrl/2/operator> <http://www.w3.org/ns/odrl/2/eq>
- `odrl_compare(iri('http://www.w3.org/ns/odrl/2/eq'), 'boolean', 'true', 'true')`

### `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`

Clause 505:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `R` = [may issue], `C` = <https://example.org/handicap-card#approved>, `Left` = <https://example.org/handicap-card#assessmentApproved>, `A` = <https://example.org/handicap-card#issueAlice>, `Chosen` = "\[\]", `S` = <https://example.org/handicap-card#aliceState>, `V` = ?E, `Values` = \[`literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`\]

- `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'))`
- <https://example.org/handicap-card#approved> <http://www.w3.org/ns/odrl/2/leftOperand> <https://example.org/handicap-card#assessmentApproved>
- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#issueAlice'), [])`
- <https://example.org/handicap-card#issueAlice> <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/handicap-card#aliceState>
- `findall_sorted(E, odrl_observed(iri('https://example.org/handicap-card#aliceState'), iri('https://example.org/handicap-card#assessmentApproved'), [], E), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`

### `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'))`

Clause 503:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `P` = <https://example.org/handicap-card#eligibility>, `R` = [may issue], `K` = permission, `C` = <https://example.org/handicap-card#approved>

- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- [may issue] <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/handicap-card#approved>
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#approved'), 'constraint')`

### `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('https://example.org/handicap-card#assessmentApproved'))`

Clause 519:

`R` = [may issue], `C` = <https://example.org/handicap-card#approved>, `E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `Status` = met, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Satisfied>, `Left` = <https://example.org/handicap-card#assessmentApproved>

- [may issue] <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/handicap-card#approved>
- `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- <https://example.org/handicap-card#approved> <http://www.w3.org/ns/odrl/2/leftOperand> <https://example.org/handicap-card#assessmentApproved>

### `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

Clause 510:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `R` = [may issue], `C` = <https://example.org/handicap-card#approved>, `V` = `literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`, `K` = boolean, `VN` = true, `W` = `literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`, `WN` = true, `Op` = <http://www.w3.org/ns/odrl/2/eq>

- `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`
- `odrl_scalar(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'boolean', 'true')`
- <https://example.org/handicap-card#approved> <http://www.w3.org/ns/odrl/2/rightOperand> `literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`
- `odrl_scalar(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'boolean', 'true')`
- <https://example.org/handicap-card#approved> <http://www.w3.org/ns/odrl/2/operator> <http://www.w3.org/ns/odrl/2/eq>
- `odrl_compare(iri('http://www.w3.org/ns/odrl/2/eq'), 'boolean', 'true', 'true')`

### `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`

Clause 505:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `R` = [may issue], `C` = <https://example.org/handicap-card#approved>, `Left` = <https://example.org/handicap-card#assessmentApproved>, `A` = <https://example.org/handicap-card#issueBob>, `Chosen` = "\[\]", `S` = <https://example.org/handicap-card#bobState>, `V` = ?E, `Values` = \[`literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`\]

- `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'))`
- <https://example.org/handicap-card#approved> <http://www.w3.org/ns/odrl/2/leftOperand> <https://example.org/handicap-card#assessmentApproved>
- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#issueBob'), [])`
- <https://example.org/handicap-card#issueBob> <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/handicap-card#bobState>
- `findall_sorted(E, odrl_observed(iri('https://example.org/handicap-card#bobState'), iri('https://example.org/handicap-card#assessmentApproved'), [], E), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`

### `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'))`

Clause 503:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `P` = <https://example.org/handicap-card#eligibility>, `R` = [may issue], `K` = permission, `C` = <https://example.org/handicap-card#approved>

- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- [may issue] <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/handicap-card#approved>
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#approved'), 'constraint')`

### `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('https://example.org/handicap-card#residenceVerified'))`

Clause 519:

`R` = [may issue], `C` = <https://example.org/handicap-card#resident>, `E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `Status` = met, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Satisfied>, `Left` = <https://example.org/handicap-card#residenceVerified>

- [may issue] <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/handicap-card#resident>
- `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- <https://example.org/handicap-card#resident> <http://www.w3.org/ns/odrl/2/leftOperand> <https://example.org/handicap-card#residenceVerified>

### `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

Clause 510:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `R` = [may issue], `C` = <https://example.org/handicap-card#resident>, `V` = `literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`, `K` = boolean, `VN` = true, `W` = `literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`, `WN` = true, `Op` = <http://www.w3.org/ns/odrl/2/eq>

- `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`
- `odrl_scalar(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'boolean', 'true')`
- <https://example.org/handicap-card#resident> <http://www.w3.org/ns/odrl/2/rightOperand> `literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`
- `odrl_scalar(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'boolean', 'true')`
- <https://example.org/handicap-card#resident> <http://www.w3.org/ns/odrl/2/operator> <http://www.w3.org/ns/odrl/2/eq>
- `odrl_compare(iri('http://www.w3.org/ns/odrl/2/eq'), 'boolean', 'true', 'true')`

### `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`

Clause 505:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `R` = [may issue], `C` = <https://example.org/handicap-card#resident>, `Left` = <https://example.org/handicap-card#residenceVerified>, `A` = <https://example.org/handicap-card#issueAlice>, `Chosen` = "\[\]", `S` = <https://example.org/handicap-card#aliceState>, `V` = ?E, `Values` = \[`literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`\]

- `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'))`
- <https://example.org/handicap-card#resident> <http://www.w3.org/ns/odrl/2/leftOperand> <https://example.org/handicap-card#residenceVerified>
- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#issueAlice'), [])`
- <https://example.org/handicap-card#issueAlice> <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/handicap-card#aliceState>
- `findall_sorted(E, odrl_observed(iri('https://example.org/handicap-card#aliceState'), iri('https://example.org/handicap-card#residenceVerified'), [], E), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`

### `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'))`

Clause 503:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueAlice>, `P` = <https://example.org/handicap-card#eligibility>, `R` = [may issue], `K` = permission, `C` = <https://example.org/handicap-card#resident>

- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- [may issue] <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/handicap-card#resident>
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#resident'), 'constraint')`

### `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('https://example.org/handicap-card#residenceVerified'))`

Clause 519:

`R` = [may issue], `C` = <https://example.org/handicap-card#resident>, `E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `Status` = met, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Satisfied>, `Left` = <https://example.org/handicap-card#residenceVerified>

- [may issue] <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/handicap-card#resident>
- `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- <https://example.org/handicap-card#resident> <http://www.w3.org/ns/odrl/2/leftOperand> <https://example.org/handicap-card#residenceVerified>

### `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

Clause 510:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `R` = [may issue], `C` = <https://example.org/handicap-card#resident>, `V` = `literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`, `K` = boolean, `VN` = true, `W` = `literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`, `WN` = true, `Op` = <http://www.w3.org/ns/odrl/2/eq>

- `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`
- `odrl_scalar(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'boolean', 'true')`
- <https://example.org/handicap-card#resident> <http://www.w3.org/ns/odrl/2/rightOperand> `literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`
- `odrl_scalar(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'boolean', 'true')`
- <https://example.org/handicap-card#resident> <http://www.w3.org/ns/odrl/2/operator> <http://www.w3.org/ns/odrl/2/eq>
- `odrl_compare(iri('http://www.w3.org/ns/odrl/2/eq'), 'boolean', 'true', 'true')`

### `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`

Clause 505:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `R` = [may issue], `C` = <https://example.org/handicap-card#resident>, `Left` = <https://example.org/handicap-card#residenceVerified>, `A` = <https://example.org/handicap-card#issueBob>, `Chosen` = "\[\]", `S` = <https://example.org/handicap-card#bobState>, `V` = ?E, `Values` = \[`literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`\]

- `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'))`
- <https://example.org/handicap-card#resident> <http://www.w3.org/ns/odrl/2/leftOperand> <https://example.org/handicap-card#residenceVerified>
- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#issueBob'), [])`
- <https://example.org/handicap-card#issueBob> <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/handicap-card#bobState>
- `findall_sorted(E, odrl_observed(iri('https://example.org/handicap-card#bobState'), iri('https://example.org/handicap-card#residenceVerified'), [], E), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`

### `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'))`

Clause 503:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `P` = <https://example.org/handicap-card#eligibility>, `R` = [may issue], `K` = permission, `C` = <https://example.org/handicap-card#resident>

- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- [may issue] <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/handicap-card#resident>
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#resident'), 'constraint')`

### `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('https://example.org/handicap-card#administrativeHold'))`

Clause 519:

`R` = [must wait], `C` = <https://example.org/handicap-card#held>, `E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `Status` = met, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Satisfied>, `Left` = <https://example.org/handicap-card#administrativeHold>

- [must wait] <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/handicap-card#held>
- `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- <https://example.org/handicap-card#held> <http://www.w3.org/ns/odrl/2/leftOperand> <https://example.org/handicap-card#administrativeHold>

### `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

Clause 510:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `R` = [must wait], `C` = <https://example.org/handicap-card#held>, `V` = `literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`, `K` = boolean, `VN` = true, `W` = `literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`, `WN` = true, `Op` = <http://www.w3.org/ns/odrl/2/eq>

- `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`
- `odrl_scalar(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'boolean', 'true')`
- <https://example.org/handicap-card#held> <http://www.w3.org/ns/odrl/2/rightOperand> `literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`
- `odrl_scalar(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'boolean', 'true')`
- <https://example.org/handicap-card#held> <http://www.w3.org/ns/odrl/2/operator> <http://www.w3.org/ns/odrl/2/eq>
- `odrl_compare(iri('http://www.w3.org/ns/odrl/2/eq'), 'boolean', 'true', 'true')`

### `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`

Clause 505:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `R` = [must wait], `C` = <https://example.org/handicap-card#held>, `Left` = <https://example.org/handicap-card#administrativeHold>, `A` = <https://example.org/handicap-card#issueBob>, `Chosen` = "\[\]", `S` = <https://example.org/handicap-card#bobState>, `V` = ?E, `Values` = \[`literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`\]

- `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'))`
- <https://example.org/handicap-card#held> <http://www.w3.org/ns/odrl/2/leftOperand> <https://example.org/handicap-card#administrativeHold>
- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#issueBob'), [])`
- <https://example.org/handicap-card#issueBob> <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/handicap-card#bobState>
- `findall_sorted(E, odrl_observed(iri('https://example.org/handicap-card#bobState'), iri('https://example.org/handicap-card#administrativeHold'), [], E), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`

### `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'))`

Clause 503:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `P` = <https://example.org/handicap-card#administrativeHold>, `R` = [must wait], `K` = prohibition, `C` = <https://example.org/handicap-card#held>

- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`
- [must wait] <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/handicap-card#held>
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#held'), 'constraint')`

### `odrl_entity(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#CivicOffice'))`

Clause 342:

`E` = <https://example.org/handicap-card#evaluation>, `P` = <https://example.org/handicap-card#eligibility>, `R` = [may issue], `K` = permission, `S` = <https://example.org/handicap-card#CivicOffice>

- `odrl_rule(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- [may issue] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/handicap-card#CivicOffice>

### `odrl_entity(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#HandicapCardService'))`

Clause 344:

`E` = <https://example.org/handicap-card#evaluation>, `P` = <https://example.org/handicap-card#eligibility>, `R` = [may issue], `K` = permission, `S` = <https://example.org/handicap-card#HandicapCardService>

- `odrl_rule(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- [may issue] <http://www.w3.org/ns/odrl/2/target> <https://example.org/handicap-card#HandicapCardService>

### `odrl_retained(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`

Clause 535:

`E` = <https://example.org/handicap-card#evaluation>, `Q` = <https://example.org/handicap-card#issueBob>, `P` = <https://example.org/handicap-card#eligibility>, `R` = [may issue]

- `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- not `odrl_void_policy(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#eligibility'))`
- `or(odrl_policy_strategy(iri('https://example.org/handicap-card#eligibility'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_has(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), 'prohibition')))`

### `or(odrl_policy_strategy(iri('https://example.org/handicap-card#eligibility'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_has(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), 'prohibition')))`

By its parts:

- `not(odrl_has(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), 'prohibition'))`

### question 2([Bob], [must wait])

Clause 6, line 44:

?person = [Bob], ?rule = [must wait]

- refused([Bob], [must wait])

### refused([Bob], [must wait])

Clause 2, line 27:

?request = <https://example.org/handicap-card#issueBob>, ?person = [Bob], ?rule = [must wait]

- subject(<https://example.org/handicap-card#issueBob>, [Bob])
- decision(<https://example.org/handicap-card#issueBob>, [prohibited])
- forbidden(<https://example.org/handicap-card#issueBob>, [must wait])

### forbidden(<https://example.org/handicap-card#issueBob>, [must wait])

Clause 258, line 15:

`S` = <https://example.org/handicap-card#issueBob>, `O` = [must wait], `V` = [must wait]

- <https://example.org/handicap-card#issueBob> [prohibition] [must wait]
- md:resource(<https://example.org/handicap-card#issueBob>)
- md:value([must wait], [must wait])

### question 3([Bob], [may issue], [must wait])

Clause 8, line 45:

?person = [Bob], ?may = [may issue], ?wait = [must wait]

- conflict([Bob], [may issue], [must wait])

### conflict([Bob], [may issue], [must wait])

Clause 3, line 33:

?conflict = `skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`, ?request = <https://example.org/handicap-card#issueBob>, ?person = [Bob], ?may = [may issue], ?wait = [must wait]

- clash(`skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`)
- about(`skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`, <https://example.org/handicap-card#issueBob>)
- subject(<https://example.org/handicap-card#issueBob>, [Bob])
- permitted(<https://example.org/handicap-card#issueBob>, [may issue])
- forbidden(<https://example.org/handicap-card#issueBob>, [must wait])

### clash(`skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`)

Clause 262, line 17:

`S` = `skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`

- `skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Conflict]
- md:resource(`skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`)

### about(`skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`, <https://example.org/handicap-card#issueBob>)

Clause 260, line 16:

`S` = `skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`, `O` = <https://example.org/handicap-card#issueBob>, `V` = <https://example.org/handicap-card#issueBob>

- `skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])` [request] <https://example.org/handicap-card#issueBob>
- md:resource(`skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`)
- md:value(<https://example.org/handicap-card#issueBob>, <https://example.org/handicap-card#issueBob>)

### about(<https://example.org/handicap-card#evaluation>, <https://example.org/handicap-card#issueAlice>)

Clause 259, line 16:

`S` = <https://example.org/handicap-card#evaluation>, `O` = <https://example.org/handicap-card#issueAlice>, `V` = <https://example.org/handicap-card#issueAlice>

- <https://example.org/handicap-card#evaluation> [request] <https://example.org/handicap-card#issueAlice>
- md:resource(<https://example.org/handicap-card#evaluation>)
- md:value(<https://example.org/handicap-card#issueAlice>, <https://example.org/handicap-card#issueAlice>)

### about(<https://example.org/handicap-card#evaluation>, <https://example.org/handicap-card#issueBob>)

Clause 259, line 16:

`S` = <https://example.org/handicap-card#evaluation>, `O` = <https://example.org/handicap-card#issueBob>, `V` = <https://example.org/handicap-card#issueBob>

- <https://example.org/handicap-card#evaluation> [request] <https://example.org/handicap-card#issueBob>
- md:resource(<https://example.org/handicap-card#evaluation>)
- md:value(<https://example.org/handicap-card#issueBob>, <https://example.org/handicap-card#issueBob>)

### check 1 holds([Alice], [may issue])

Clause 10, line 51:

?person = [Alice], ?rule = [may issue], ?any = ?K, `List0` = "\[\]", `Total0` = 0, ?may = ?L, ?wait = ?M, `List1` = "\[\]", `Total1` = 0

- issued([Alice], [may issue])
- every ?K for refused([Alice], ?K): \[\]
- 0 = count(\[\])
- 0 = 0
- every \[?L, ?M\] for conflict([Alice], ?L, ?M): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds([Bob], [may issue], [must wait])

Clause 14, line 58:

?person = [Bob], ?may = [may issue], ?wait = [must wait]

- conflict([Bob], [may issue], [must wait])
- refused([Bob], [must wait])

### check 3 holds([Bob], [must wait])

Clause 18, line 62:

?person = [Bob], ?rule = [must wait], ?request = ?N, `List0` = \[<https://example.org/handicap-card#issueBob>\], `Total0` = 1, ?any = ?O, ?other = ?P, `List1` = \[\[[Bob], [must wait]\]\]

- refused([Bob], [must wait])
- every ?N for decision(?N, [prohibited]): \[<https://example.org/handicap-card#issueBob>\]
- 1 = count(\[<https://example.org/handicap-card#issueBob>\])
- every \[?O, ?P\] for refused(?O, ?P): \[\[[Bob], [must wait]\]\]
- 1 = count(\[\[[Bob], [must wait]\]\])

## Derived facts

### question 1(?Q, ?R)

- question 1([Alice], [may issue])

### issued(?Q, ?R)

- issued([Alice], [may issue])

### subject(?Q, ?R)

- subject(<https://example.org/handicap-card#issueAlice>, [Alice])
- subject(<https://example.org/handicap-card#aliceState>, [Alice])
- subject(<https://example.org/handicap-card#issueBob>, [Bob])
- subject(<https://example.org/handicap-card#bobState>, [Bob])

### decision(?Q, ?R)

- decision(<https://example.org/handicap-card#issueAlice>, [allowed])
- decision(<https://example.org/handicap-card#issueBob>, [prohibited])

### permitted(?Q, ?R)

- permitted(<https://example.org/handicap-card#issueAlice>, [may issue])
- permitted(<https://example.org/handicap-card#issueBob>, [may issue])

### `rdf(Q, R, S)`

- `rdf(iri('https://example.org/handicap-card#evaluation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#EvaluationReport'))`
- `rdf(iri('https://example.org/handicap-card#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#policy'), iri('https://example.org/handicap-card#eligibility'))`
- `rdf(iri('https://example.org/handicap-card#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#policy'), iri('https://example.org/handicap-card#administrativeHold'))`
- `rdf(iri('https://example.org/handicap-card#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/prohibit'))`
- `rdf(iri('https://example.org/handicap-card#issueAlice'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Request'))`
- `rdf(iri('https://example.org/handicap-card#issueAlice'), iri('http://www.w3.org/ns/odrl/2/assignee'), iri('https://example.org/handicap-card#CivicOffice'))`
- `rdf(iri('https://example.org/handicap-card#issueAlice'), iri('http://www.w3.org/ns/odrl/2/action'), iri('https://example.org/handicap-card#issueHandicapCard'))`
- `rdf(iri('https://example.org/handicap-card#issueAlice'), iri('http://www.w3.org/ns/odrl/2/target'), iri('https://example.org/handicap-card#HandicapCardService'))`
- `rdf(iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#subject'), iri('https://example.org/handicap-card#Alice'))`
- `rdf(iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#state'), iri('https://example.org/handicap-card#aliceState'))`
- `rdf(iri('https://example.org/handicap-card#issueBob'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Request'))`
- `rdf(iri('https://example.org/handicap-card#issueBob'), iri('http://www.w3.org/ns/odrl/2/assignee'), iri('https://example.org/handicap-card#CivicOffice'))`
- `rdf(iri('https://example.org/handicap-card#issueBob'), iri('http://www.w3.org/ns/odrl/2/action'), iri('https://example.org/handicap-card#issueHandicapCard'))`
- `rdf(iri('https://example.org/handicap-card#issueBob'), iri('http://www.w3.org/ns/odrl/2/target'), iri('https://example.org/handicap-card#HandicapCardService'))`
- `rdf(iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#subject'), iri('https://example.org/handicap-card#Bob'))`
- `rdf(iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#state'), iri('https://example.org/handicap-card#bobState'))`
- `rdf(iri('https://example.org/handicap-card#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#validationStatus'), iri('https://eyereasoner.github.io/eyemind/odrl#Valid'))`
- `rdf(iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#permission'), iri('https://example.org/handicap-card#mayIssue'))`
- `rdf(iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#permission'), iri('https://example.org/handicap-card#mayIssue'))`
- `rdf(iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#prohibition'), iri('https://example.org/handicap-card#mustWait'))`
- `rdf(iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#unmetConstraint'), iri('https://example.org/handicap-card#held'))`
- `rdf(iri('https://example.org/handicap-card#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflict'), skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')]))`
- `rdf(skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Conflict'))`
- `rdf(skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')]), iri('https://eyereasoner.github.io/eyemind/odrl#request'), iri('https://example.org/handicap-card#issueBob'))`
- `rdf(skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')]), iri('https://eyereasoner.github.io/eyemind/odrl#permissionPolicy'), iri('https://example.org/handicap-card#eligibility'))`
- `rdf(skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')]), iri('https://eyereasoner.github.io/eyemind/odrl#permissionRule'), iri('https://example.org/handicap-card#mayIssue'))`
- `rdf(skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')]), iri('https://eyereasoner.github.io/eyemind/odrl#prohibitionPolicy'), iri('https://example.org/handicap-card#administrativeHold'))`
- `rdf(skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')]), iri('https://eyereasoner.github.io/eyemind/odrl#prohibitionRule'), iri('https://example.org/handicap-card#mustWait'))`
- `rdf(iri('https://example.org/handicap-card#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#request'), iri('https://example.org/handicap-card#issueAlice'))`
- `rdf(iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `rdf(iri('https://example.org/handicap-card#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#request'), iri('https://example.org/handicap-card#issueBob'))`
- `rdf(iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`
- `rdf(iri('https://example.org/handicap-card#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#canHappen'), iri('https://example.org/handicap-card#issueAlice'))`
- `rdf(iri('https://example.org/handicap-card#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictCount'), 1)`

### `odrl_evaluation(Q)`

- `odrl_evaluation(iri('https://example.org/handicap-card#evaluation'))`

### `odrl_problem(Q, R, S, T)`

No answers.

### `odrl_decision(Q, R, S)`

- `odrl_decision(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_decision(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### `odrl_node(Q, R, S)`

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#evaluation'), 'evaluation')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#eligibility'), 'policy')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#administrativeHold'), 'policy')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), 'request')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), 'request')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#approved'), 'constraint')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#resident'), 'constraint')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#held'), 'constraint')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#aliceState'), 'state')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#bobState'), 'state')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueHandicapCard'), 'action')`

### `odrl_case(Q, R, S, T)`

- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#issueAlice'), [])`
- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#issueBob'), [])`

### `odrl_applies(Q, R, S, T, U)`

- `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

### `odrl_conflict(Q, R, S, T, U, V)`

- `odrl_conflict(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'))`

### `odrl_rule_condition(Q, R, S, T, U, V, W)`

- `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('https://example.org/handicap-card#assessmentApproved'))`
- `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('https://example.org/handicap-card#assessmentApproved'))`
- `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('https://example.org/handicap-card#residenceVerified'))`
- `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('https://example.org/handicap-card#residenceVerified'))`
- `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('https://example.org/handicap-card#administrativeHold'))`
- `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('https://example.org/handicap-card#administrativeHold'))`

### `odrl_unmet_duty(Q, R, S, T)`

No answers.

### `odrl_unknown_duty(Q, R, S, T, U)`

No answers.

### `odrl_open(Q, R)`

No answers.

### `odrl_case_node(Q, R, S)`

No answers.

### `odrl_rule(Q, R, S, T)`

- `odrl_rule(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- `odrl_rule(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

### `odrl_entity(Q, R)`

- `odrl_entity(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#CivicOffice'))`
- `odrl_entity(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#HandicapCardService'))`

### `odrl_alternatives(Q, R, S, T, U)`

No answers.

### `odrl_choices(Q, R, S)`

- `odrl_choices(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), [])`
- `odrl_choices(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), [])`

### `odrl_root_constraint(Q, R)`

- `odrl_root_constraint(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#approved'))`
- `odrl_root_constraint(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#resident'))`
- `odrl_root_constraint(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#held'))`

### `odrl_outcome(Q, R, S)`

- `odrl_outcome(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_outcome(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### `odrl_candidate(Q, R, S, T, U)`

- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`
- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

### `odrl_retained(Q, R, S, T, U)`

- `odrl_retained(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- `odrl_retained(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- `odrl_retained(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

### `odrl_condition(Q, R, S, T, U, V)`

- `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`

### `odrl_observation(Q, R, S, T, U)`

- `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`
- `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`
- `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`
- `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`
- `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), [literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`
- `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`

### `odrl_atomic(Q, R, S, T)`

- `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'))`
- `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'))`
- `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'))`
- `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'))`
- `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'))`
- `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'))`

### `odrl_required_duty(Q, R, S, T)`

No answers.

### question 2(?Q, ?R)

- question 2([Bob], [must wait])

### refused(?Q, ?R)

- refused([Bob], [must wait])

### forbidden(?Q, ?R)

- forbidden(<https://example.org/handicap-card#issueBob>, [must wait])

### question 3(?Q, ?R, ?S)

- question 3([Bob], [may issue], [must wait])

### conflict(?Q, ?R, ?S)

- conflict([Bob], [may issue], [must wait])

### clash(?Q)

- clash(`skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`)

### about(?Q, ?R)

- about(<https://example.org/handicap-card#evaluation>, <https://example.org/handicap-card#issueAlice>)
- about(<https://example.org/handicap-card#evaluation>, <https://example.org/handicap-card#issueBob>)
- about(`skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`, <https://example.org/handicap-card#issueBob>)

### check 1 holds(?Q, ?R)

- check 1 holds([Alice], [may issue])

### check 1 fails(?Q, ?R)

No answers.

### check 2 holds(?Q, ?R, ?S)

- check 2 holds([Bob], [may issue], [must wait])

### check 2 fails(?Q, ?R, ?S)

No answers.

### check 3 holds(?Q, ?R)

- check 3 holds([Bob], [must wait])

### check 3 fails(?Q, ?R)

No answers.

## Calls

### question 1(?A, ?B)

- question 1([Alice], [may issue])

### issued(?C, ?D)

- issued([Alice], [may issue])

### subject(?E, ?F)

- subject(<https://example.org/handicap-card#issueAlice>, [Alice])
- subject(<https://example.org/handicap-card#aliceState>, [Alice])
- subject(<https://example.org/handicap-card#issueBob>, [Bob])
- subject(<https://example.org/handicap-card#bobState>, [Bob])

### decision(<https://example.org/handicap-card#issueAlice>, [allowed])

Yes.

### permitted(<https://example.org/handicap-card#issueAlice>, ?G)

- permitted(<https://example.org/handicap-card#issueAlice>, [may issue])

### decision(<https://example.org/handicap-card#aliceState>, [allowed])

No.

### decision(<https://example.org/handicap-card#issueBob>, [allowed])

No.

### decision(<https://example.org/handicap-card#bobState>, [allowed])

No.

### md:resource(<https://example.org/handicap-card#issueAlice>)

Yes.

### md:value([Alice], ?H)

- md:value([Alice], [Alice])

### md:made([Alice], ?I)

- md:made([Alice], [Alice])

### md:resource(<https://example.org/handicap-card#aliceState>)

Yes.

### md:resource(<https://example.org/handicap-card#issueBob>)

Yes.

### md:value([Bob], ?H)

- md:value([Bob], [Bob])

### md:made([Bob], ?J)

- md:made([Bob], [Bob])

### md:resource(<https://example.org/handicap-card#bobState>)

Yes.

### `rdf(K, iri('https://eyereasoner.github.io/eyemind/odrl#subject'), L)`

- `rdf(iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#subject'), iri('https://example.org/handicap-card#Alice'))`
- `rdf(iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#subject'), iri('https://example.org/handicap-card#Bob'))`

### `odrl_evaluation(M)`

- `odrl_evaluation(iri('https://example.org/handicap-card#evaluation'))`

### `odrl_syntax_error(iri('https://example.org/handicap-card#evaluation'))`

No.

### `odrl_problem(iri('https://example.org/handicap-card#evaluation'), _13, _14, _15)`

No answers.

### `odrl_syntax_error(Q)`

No answers.

### `odrl_problem(R, _18, _19, _20)`

No answers.

### `odrl_decision(V, W, X)`

- `odrl_decision(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_decision(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### `odrl_resource(iri('https://example.org/handicap-card#issueAlice'))`

Yes.

### `odrl_resource(iri('https://example.org/handicap-card#issueBob'))`

Yes.

### `odrl_decision(Y, Z, iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

- `odrl_decision(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### `odrl_node(A1, B1, 'request')`

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), 'request')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), 'request')`

### `odrl_shared(C1, D1, applies(E1, F1, 'permission'))`

- `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), applies(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission'))`
- `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), applies(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission'))`

### `odrl_case(G1, H1, I1, _35)`

- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#issueAlice'), [])`
- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#issueBob'), [])`

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), applies(K1, L1, 'permission'))`

- `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), applies(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission'))`

### `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), M1, N1, 'permission')`

- `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`

### `odrl_lacks(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), applies(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission'))`

No.

### `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), O1, _41)`

- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#issueAlice'), [])`

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), applies(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission'))`

Yes.

### `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`

Yes.

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), applies(K1, L1, 'permission'))`

- `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), applies(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission'))`

### `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), Q1, R1, 'permission')`

- `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`

### `odrl_lacks(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), applies(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission'))`

No.

### `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), S1, _45)`

- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#issueBob'), [])`

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), applies(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission'))`

Yes.

### `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`

Yes.

### `odrl_shared(U1, V1, applies(W1, X1, 'prohibition'))`

- `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), applies(iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition'))`

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), applies(Y1, Z1, 'prohibition'))`

No answers.

### `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), A2, B2, 'prohibition')`

No answers.

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), applies(Y1, Z1, 'prohibition'))`

- `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), applies(iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition'))`

### `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), C2, D2, 'prohibition')`

- `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

### `odrl_lacks(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), applies(iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition'))`

No.

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), applies(iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition'))`

Yes.

### `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

Yes.

### `odrl_void_policy(E2, F2)`

No answers.

### `odrl_conflict(G2, H2, I2, J2, I2, K2)`

No answers.

### `odrl_shared(L2, M2, condition(N2, O2, 'unmet', P2, Q2))`

- `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), condition(iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('https://example.org/handicap-card#administrativeHold')))`

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), condition(R2, S2, 'unmet', T2, U2))`

- `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), condition(iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('https://example.org/handicap-card#administrativeHold')))`

### `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), V2, W2, 'unmet', X2, Y2)`

- `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('https://example.org/handicap-card#administrativeHold'))`

### `odrl_lacks(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), condition(iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('https://example.org/handicap-card#administrativeHold')))`

No.

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), condition(iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('https://example.org/handicap-card#administrativeHold')))`

Yes.

### `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('https://example.org/handicap-card#administrativeHold'))`

Yes.

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), condition(R2, S2, 'unmet', T2, U2))`

No answers.

### `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), Z2, A3, 'unmet', B3, C3)`

No answers.

### `odrl_shared(D3, E3, condition(F3, G3, 'unknown', H3, I3))`

No answers.

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), condition(J3, K3, 'unknown', L3, M3))`

No answers.

### `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), N3, O3, 'unknown', P3, Q3)`

No answers.

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), condition(J3, K3, 'unknown', L3, M3))`

No answers.

### `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), R3, S3, 'unknown', T3, U3)`

No answers.

### `odrl_shared(V3, W3, unmet_duty(X3, Y3))`

No answers.

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), unmet_duty(Z3, A4))`

No answers.

### `odrl_unmet_duty(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), B4, C4)`

No answers.

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), unmet_duty(Z3, A4))`

No answers.

### `odrl_unmet_duty(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), D4, E4)`

No answers.

### `odrl_shared(F4, G4, unknown_duty(H4, I4, J4))`

No answers.

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), unknown_duty(K4, L4, M4))`

No answers.

### `odrl_unknown_duty(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), N4, O4, P4)`

No answers.

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), unknown_duty(K4, L4, M4))`

No answers.

### `odrl_unknown_duty(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), Q4, R4, S4)`

No answers.

### `odrl_problem(T4, U4, V4, W4)`

No answers.

### `odrl_shared(X4, Y4, conflict(Z4, A5, B5, C5))`

- `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), conflict(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')))`

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), conflict(D5, E5, F5, G5))`

No answers.

### `odrl_conflict(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), H5, I5, J5, K5)`

No answers.

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), conflict(D5, E5, F5, G5))`

- `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), conflict(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')))`

### `odrl_conflict(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), L5, M5, N5, O5)`

- `odrl_conflict(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'))`

### `odrl_lacks(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), conflict(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')))`

No.

### `odrl_finding(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), conflict(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')))`

Yes.

### `odrl_conflict(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'))`

Yes.

### `odrl_shared(iri('https://example.org/handicap-card#evaluation'), P5, conflict(Q5, R5, S5, T5))`

- `odrl_shared(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), conflict(iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')))`

### `odrl_case(iri('https://example.org/handicap-card#evaluation'), U5, V5, _152)`

- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#issueAlice'), [])`
- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#issueBob'), [])`

### `odrl_count([conflict(iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'))], X5)`

- `odrl_count([conflict(iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'))], 1)`

### `odrl_count([], Y5)`

- `odrl_count([], 0)`

### `odrl_open(Z5, A6)`

No answers.

### `odrl_case_node(B6, C6, D6)`

No answers.

### `odrl_node(E6, F6, G6)`

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#evaluation'), 'evaluation')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#eligibility'), 'policy')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#administrativeHold'), 'policy')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), 'request')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), 'request')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#approved'), 'constraint')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#resident'), 'constraint')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#held'), 'constraint')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#aliceState'), 'state')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#bobState'), 'state')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueHandicapCard'), 'action')`

### `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#Evaluation')], H6)`

- `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#Evaluation')], 1)`

### `odrl_count([iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#eligibility')], H6)`

- `odrl_count([iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#eligibility')], 2)`

### `odrl_count([iri('https://example.org/handicap-card#eligibility')], I6)`

- `odrl_count([iri('https://example.org/handicap-card#eligibility')], 1)`

### `odrl_count([iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#issueBob')], H6)`

- `odrl_count([iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#issueBob')], 2)`

### `odrl_count([iri('https://example.org/handicap-card#issueBob')], J6)`

- `odrl_count([iri('https://example.org/handicap-card#issueBob')], 1)`

### `odrl_count([iri('http://www.w3.org/ns/odrl/2/prohibit')], H6)`

- `odrl_count([iri('http://www.w3.org/ns/odrl/2/prohibit')], 1)`

### `odrl_count([iri('http://www.w3.org/ns/odrl/2/Set')], H6)`

- `odrl_count([iri('http://www.w3.org/ns/odrl/2/Set')], 1)`

### `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#SnapshotProfile')], H6)`

- `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#SnapshotProfile')], 1)`

### `odrl_count([iri('https://example.org/handicap-card#mayIssue')], H6)`

- `odrl_count([iri('https://example.org/handicap-card#mayIssue')], 1)`

### `odrl_count([iri('https://example.org/handicap-card#mustWait')], H6)`

- `odrl_count([iri('https://example.org/handicap-card#mustWait')], 1)`

### `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#Request')], H6)`

- `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#Request')], 1)`

### `odrl_count([iri('https://example.org/handicap-card#CivicOffice')], H6)`

- `odrl_count([iri('https://example.org/handicap-card#CivicOffice')], 1)`

### `odrl_count([iri('https://example.org/handicap-card#issueHandicapCard')], H6)`

- `odrl_count([iri('https://example.org/handicap-card#issueHandicapCard')], 1)`

### `odrl_count([iri('https://example.org/handicap-card#HandicapCardService')], H6)`

- `odrl_count([iri('https://example.org/handicap-card#HandicapCardService')], 1)`

### `odrl_count([iri('https://example.org/handicap-card#Alice')], H6)`

- `odrl_count([iri('https://example.org/handicap-card#Alice')], 1)`

### `odrl_count([iri('https://example.org/handicap-card#aliceState')], H6)`

- `odrl_count([iri('https://example.org/handicap-card#aliceState')], 1)`

### `odrl_count([iri('https://example.org/handicap-card#Bob')], H6)`

- `odrl_count([iri('https://example.org/handicap-card#Bob')], 1)`

### `odrl_count([iri('https://example.org/handicap-card#bobState')], H6)`

- `odrl_count([iri('https://example.org/handicap-card#bobState')], 1)`

### `odrl_count([iri('http://www.w3.org/ns/odrl/2/Permission')], H6)`

- `odrl_count([iri('http://www.w3.org/ns/odrl/2/Permission')], 1)`

### `odrl_count([iri('https://example.org/handicap-card#approved'), iri('https://example.org/handicap-card#resident')], H6)`

- `odrl_count([iri('https://example.org/handicap-card#approved'), iri('https://example.org/handicap-card#resident')], 2)`

### `odrl_count([iri('https://example.org/handicap-card#resident')], K6)`

- `odrl_count([iri('https://example.org/handicap-card#resident')], 1)`

### `odrl_count([iri('http://www.w3.org/ns/odrl/2/Prohibition')], H6)`

- `odrl_count([iri('http://www.w3.org/ns/odrl/2/Prohibition')], 1)`

### `odrl_count([iri('https://example.org/handicap-card#held')], H6)`

- `odrl_count([iri('https://example.org/handicap-card#held')], 1)`

### `odrl_count([iri('http://www.w3.org/ns/odrl/2/Constraint')], H6)`

- `odrl_count([iri('http://www.w3.org/ns/odrl/2/Constraint')], 1)`

### `odrl_count([iri('https://example.org/handicap-card#assessmentApproved')], H6)`

- `odrl_count([iri('https://example.org/handicap-card#assessmentApproved')], 1)`

### `odrl_count([iri('http://www.w3.org/ns/odrl/2/eq')], H6)`

- `odrl_count([iri('http://www.w3.org/ns/odrl/2/eq')], 1)`

### `odrl_count([literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))], H6)`

- `odrl_count([literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))], 1)`

### `odrl_count([iri('https://example.org/handicap-card#residenceVerified')], H6)`

- `odrl_count([iri('https://example.org/handicap-card#residenceVerified')], 1)`

### `odrl_count([iri('https://example.org/handicap-card#administrativeHold')], H6)`

- `odrl_count([iri('https://example.org/handicap-card#administrativeHold')], 1)`

### `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#State')], H6)`

- `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#State')], 1)`

### `odrl_value('type', iri('https://eyereasoner.github.io/eyemind/odrl#Evaluation'))`

Yes.

### `odrl_value('resource', iri('https://example.org/handicap-card#eligibility'))`

Yes.

### `odrl_resource(iri('https://example.org/handicap-card#eligibility'))`

Yes.

### `odrl_value('resource', iri('https://example.org/handicap-card#administrativeHold'))`

Yes.

### `odrl_resource(iri('https://example.org/handicap-card#administrativeHold'))`

Yes.

### `odrl_value('resource', iri('https://example.org/handicap-card#issueAlice'))`

Yes.

### `odrl_value('resource', iri('https://example.org/handicap-card#issueBob'))`

Yes.

### `odrl_value('strategy', iri('http://www.w3.org/ns/odrl/2/prohibit'))`

Yes.

### `odrl_value('type', iri('http://www.w3.org/ns/odrl/2/Set'))`

Yes.

### `odrl_value('profile', iri('https://eyereasoner.github.io/eyemind/odrl#SnapshotProfile'))`

Yes.

### `odrl_value('resource', iri('https://example.org/handicap-card#mayIssue'))`

Yes.

### `odrl_resource(iri('https://example.org/handicap-card#mayIssue'))`

Yes.

### `odrl_value('resource', iri('https://example.org/handicap-card#mustWait'))`

Yes.

### `odrl_resource(iri('https://example.org/handicap-card#mustWait'))`

Yes.

### `odrl_value('type', iri('https://eyereasoner.github.io/eyemind/odrl#Request'))`

Yes.

### `odrl_value('resource', iri('https://example.org/handicap-card#CivicOffice'))`

Yes.

### `odrl_resource(iri('https://example.org/handicap-card#CivicOffice'))`

Yes.

### `odrl_value('iri', iri('https://example.org/handicap-card#issueHandicapCard'))`

Yes.

### `odrl_value('resource', iri('https://example.org/handicap-card#HandicapCardService'))`

Yes.

### `odrl_resource(iri('https://example.org/handicap-card#HandicapCardService'))`

Yes.

### `odrl_value('resource', iri('https://example.org/handicap-card#Alice'))`

Yes.

### `odrl_resource(iri('https://example.org/handicap-card#Alice'))`

Yes.

### `odrl_value('resource', iri('https://example.org/handicap-card#aliceState'))`

Yes.

### `odrl_resource(iri('https://example.org/handicap-card#aliceState'))`

Yes.

### `odrl_value('resource', iri('https://example.org/handicap-card#Bob'))`

Yes.

### `odrl_resource(iri('https://example.org/handicap-card#Bob'))`

Yes.

### `odrl_value('resource', iri('https://example.org/handicap-card#bobState'))`

Yes.

### `odrl_resource(iri('https://example.org/handicap-card#bobState'))`

Yes.

### `odrl_value('type', iri('http://www.w3.org/ns/odrl/2/Permission'))`

Yes.

### `odrl_value('resource', iri('https://example.org/handicap-card#approved'))`

Yes.

### `odrl_resource(iri('https://example.org/handicap-card#approved'))`

Yes.

### `odrl_value('resource', iri('https://example.org/handicap-card#resident'))`

Yes.

### `odrl_resource(iri('https://example.org/handicap-card#resident'))`

Yes.

### `odrl_value('type', iri('http://www.w3.org/ns/odrl/2/Prohibition'))`

Yes.

### `odrl_value('resource', iri('https://example.org/handicap-card#held'))`

Yes.

### `odrl_resource(iri('https://example.org/handicap-card#held'))`

Yes.

### `odrl_value('type', iri('http://www.w3.org/ns/odrl/2/Constraint'))`

Yes.

### `odrl_value('iri', iri('https://example.org/handicap-card#assessmentApproved'))`

Yes.

### `odrl_value('operator', iri('http://www.w3.org/ns/odrl/2/eq'))`

Yes.

### `odrl_value('scalar', literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))`

Yes.

### `odrl_scalar(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), _167, _168)`

- `odrl_scalar(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'boolean', 'true')`

### `odrl_value('iri', iri('https://example.org/handicap-card#residenceVerified'))`

Yes.

### `odrl_value('iri', iri('https://example.org/handicap-card#administrativeHold'))`

Yes.

### `odrl_value('type', iri('https://eyereasoner.github.io/eyemind/odrl#State'))`

Yes.

### `odrl_known_field('evaluation', iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'))`

Yes.

### `odrl_known_field('evaluation', iri('https://eyereasoner.github.io/eyemind/odrl#policy'))`

Yes.

### `odrl_known_field('evaluation', iri('https://eyereasoner.github.io/eyemind/odrl#request'))`

Yes.

### `odrl_known_field('evaluation', iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'))`

Yes.

### `odrl_known_field('policy', iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'))`

Yes.

### `odrl_known_field('policy', iri('http://www.w3.org/ns/odrl/2/profile'))`

Yes.

### `odrl_known_field('policy', iri('http://www.w3.org/ns/odrl/2/permission'))`

Yes.

### `odrl_known_field('policy', iri('http://www.w3.org/ns/odrl/2/prohibition'))`

Yes.

### `odrl_known_field('request', iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'))`

Yes.

### `odrl_known_field('request', iri('http://www.w3.org/ns/odrl/2/assignee'))`

Yes.

### `odrl_known_field('request', iri('http://www.w3.org/ns/odrl/2/action'))`

Yes.

### `odrl_known_field('request', iri('http://www.w3.org/ns/odrl/2/target'))`

Yes.

### `odrl_known_field('request', iri('https://eyereasoner.github.io/eyemind/odrl#subject'))`

Yes.

### `odrl_known_field('request', iri('https://eyereasoner.github.io/eyemind/odrl#state'))`

Yes.

### `odrl_known_field('permission', iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'))`

Yes.

### `odrl_known_field('permission', iri('http://www.w3.org/ns/odrl/2/assignee'))`

Yes.

### `odrl_known_field('permission', iri('http://www.w3.org/ns/odrl/2/action'))`

Yes.

### `odrl_known_field('permission', iri('http://www.w3.org/ns/odrl/2/target'))`

Yes.

### `odrl_known_field('permission', iri('http://www.w3.org/ns/odrl/2/constraint'))`

Yes.

### `odrl_known_field('prohibition', iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'))`

Yes.

### `odrl_known_field('prohibition', iri('http://www.w3.org/ns/odrl/2/assignee'))`

Yes.

### `odrl_known_field('prohibition', iri('http://www.w3.org/ns/odrl/2/action'))`

Yes.

### `odrl_known_field('prohibition', iri('http://www.w3.org/ns/odrl/2/target'))`

Yes.

### `odrl_known_field('prohibition', iri('http://www.w3.org/ns/odrl/2/constraint'))`

Yes.

### `odrl_known_field('constraint', iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'))`

Yes.

### `odrl_known_field('constraint', iri('http://www.w3.org/ns/odrl/2/leftOperand'))`

Yes.

### `odrl_known_field('constraint', iri('http://www.w3.org/ns/odrl/2/operator'))`

Yes.

### `odrl_known_field('constraint', iri('http://www.w3.org/ns/odrl/2/rightOperand'))`

Yes.

### `odrl_known_field('state', iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'))`

Yes.
Yes.

### `odrl_known_field('state', iri('https://eyereasoner.github.io/eyemind/odrl#subject'))`

Yes.
Yes.

### `odrl_known_field('state', iri('https://example.org/handicap-card#assessmentApproved'))`

Yes.

### `odrl_known_field('state', iri('https://example.org/handicap-card#residenceVerified'))`

Yes.

### `odrl_known_field('state', iri('https://example.org/handicap-card#administrativeHold'))`

Yes.

### `odrl_node(N6, O6, 'policy')`

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#eligibility'), 'policy')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#administrativeHold'), 'policy')`

### `odrl_has_rule(iri('https://example.org/handicap-card#eligibility'))`

Yes.

### `odrl_has_rule(iri('https://example.org/handicap-card#administrativeHold'))`

Yes.

### `odrl_node(P6, Q6, 'logical')`

No answers.

### `odrl_count([iri('https://example.org/handicap-card#evaluation')], R6)`

- `odrl_count([iri('https://example.org/handicap-card#evaluation')], 1)`

### `odrl_rule(S6, T6, U6, 'permission')`

- `odrl_rule(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`

### `odrl_rule(iri('https://example.org/handicap-card#evaluation'), V6, iri('https://example.org/handicap-card#mayIssue'), 'prohibition')`

No answers.

### `odrl_entity(W6, X6)`

- `odrl_entity(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#CivicOffice'))`
- `odrl_entity(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#HandicapCardService'))`

### `odrl_alternatives(Y6, Z6, A7, B7, C7)`

No answers.

### `odrl_choices(D7, E7, F7)`

- `odrl_choices(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), [])`
- `odrl_choices(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), [])`

### `odrl_cases([], G7)`

- `odrl_cases([], 1)`

### `odrl_node(H7, I7, 'constraint')`

- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#approved'), 'constraint')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#resident'), 'constraint')`
- `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#held'), 'constraint')`

### `odrl_scalar(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), J7, K7)`

- `odrl_scalar(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'boolean', 'true')`

### `odrl_order_kind(iri('http://www.w3.org/ns/odrl/2/eq'), 'boolean')`

Yes.

### `odrl_rule(L7, M7, N7, O7)`

- `odrl_rule(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- `odrl_rule(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

### `odrl_root_constraint(P7, Q7)`

- `odrl_root_constraint(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#approved'))`
- `odrl_root_constraint(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#resident'))`
- `odrl_root_constraint(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#held'))`

### `odrl_alternatives(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), R7, S7, T7)`

No answers.

### `odrl_alternatives(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), R7, S7, T7)`

No answers.

### `odrl_result(U7, V7, W7)`

- `odrl_result(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_result(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### `odrl_outcome(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), X7)`

- `odrl_outcome(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### `odrl_outcome(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), X7)`

- `odrl_outcome(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### `odrl_open(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'))`

No.

### `odrl_open(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'))`

No.

### `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), _206, _207)`

- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#issueAlice'), [])`

### `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), _206, _207)`

- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#issueBob'), [])`

### `odrl_case(A8, _209, C8, _211)`

- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#issueAlice'), [])`
- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#issueBob'), [])`

### `odrl_blocked(iri('https://example.org/handicap-card#evaluation'))`

No.

### `odrl_void_policy(iri('https://example.org/handicap-card#evaluation'), _212)`

No answers.

### `odrl_conflict(iri('https://example.org/handicap-card#evaluation'), F8, G8, H8, G8, I8)`

No answers.

### `odrl_uncertain(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'))`

No.

### `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), J8, K8, L8)`

- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

### `odrl_failed(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'))`

No.

### `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), _220, 'unmet', _221, _222)`

No answers.

### `odrl_unmet_duty(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), _223)`

No answers.

### `odrl_unknown(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'))`

No.

### `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), _224, 'unknown', _225, _226)`

No answers.

### `odrl_unknown_duty(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), _227, _228)`

No answers.

### `odrl_failed(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mustWait'))`

Yes.

### `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mustWait'), _229, 'unmet', _230, _231)`

- `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('https://example.org/handicap-card#administrativeHold'))`

### `odrl_unmet_duty(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mustWait'), _232)`

No answers.

### `odrl_uncertain(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'))`

No.

### `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), Z8, A9, B9)`

- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

### `odrl_failed(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'))`

No.

### `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), _236, 'unmet', _237, _238)`

No answers.

### `odrl_unmet_duty(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), _239)`

No answers.

### `odrl_unknown(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'))`

No.

### `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), _240, 'unknown', _241, _242)`

No answers.

### `odrl_unknown_duty(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), _243, _244)`

No answers.

### `odrl_failed(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'))`

No.

### `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'), _245, 'unmet', _246, _247)`

No answers.

### `odrl_unmet_duty(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'), _248)`

No answers.

### `odrl_unknown(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'))`

No.

### `odrl_rule_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'), _249, 'unknown', _250, _251)`

No answers.

### `odrl_unknown_duty(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'), _252, _253)`

No answers.

### `odrl_retained_kind(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), 'permission')`

Yes.

### `odrl_retained(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), _254, _255, 'permission')`

- `odrl_retained(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`

### `odrl_retained_kind(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), 'prohibition')`

No.

### `odrl_retained(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), _256, _257, 'prohibition')`

No answers.

### `odrl_retained_kind(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), 'permission')`

Yes.

### `odrl_retained(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), _258, _259, 'permission')`

- `odrl_retained(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`

### `odrl_retained_kind(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), 'prohibition')`

Yes.

### `odrl_retained(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), _260, _261, 'prohibition')`

- `odrl_retained(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

### `odrl_choices(C10, D10, [])`

- `odrl_choices(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), [])`
- `odrl_choices(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), [])`

### `odrl_choices(E10, F10, [G10, ...H10])`

No answers.

### `odrl_applies(I10, J10, K10, L10, 'permission')`

- `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`

### `odrl_candidate(M10, N10, O10, P10, Q10)`

- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`
- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

### `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#approved'), 'logical')`

No.

### `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#resident'), 'logical')`

No.

### `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#held'), 'logical')`

No.

### `odrl_condition(R10, S10, iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'), T10, U10)`

- `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

### `odrl_condition(R10, S10, iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'), T10, U10)`

- `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

### `odrl_condition(R10, S10, iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), T10, U10)`

- `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`

### `odrl_observation(V10, W10, X10, Y10, [])`

No answers.

### `odrl_observation(Z10, A11, B11, C11, [D11, E11, ...F11])`

No answers.

### `odrl_observation(G11, H11, I11, J11, [K11])`

- `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`
- `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`
- `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`
- `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`
- `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), [literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`
- `odrl_observation(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'), [literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean'))])`

### `odrl_scalar(literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), _297, _298)`

- `odrl_scalar(literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'boolean', 'false')`

### `odrl_scalar(literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), N11, O11)`

- `odrl_scalar(literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'boolean', 'false')`

### `odrl_scalar(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'boolean', P11)`

- `odrl_scalar(literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'boolean', 'true')`

### `odrl_compare(iri('http://www.w3.org/ns/odrl/2/eq'), 'boolean', 'true', 'true')`

Yes.

### `odrl_compare(iri('http://www.w3.org/ns/odrl/2/eq'), 'boolean', 'false', 'true')`

No.

### `odrl_atomic(Q11, R11, S11, T11)`

- `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'))`
- `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'))`
- `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#approved'))`
- `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#resident'))`
- `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'))`
- `odrl_atomic(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#mustWait'), iri('https://example.org/handicap-card#held'))`

### `odrl_case(iri('https://example.org/handicap-card#evaluation'), U11, iri('https://example.org/handicap-card#issueAlice'), V11)`

- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#issueAlice'), [])`

### `odrl_observed(iri('https://example.org/handicap-card#aliceState'), iri('https://example.org/handicap-card#assessmentApproved'), [], W11)`

- `odrl_observed(iri('https://example.org/handicap-card#aliceState'), iri('https://example.org/handicap-card#assessmentApproved'), [], literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))`

### `odrl_member(chosen(iri('https://example.org/handicap-card#assessmentApproved'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), _309), [])`

No answers.

### `odrl_member(chosen(iri('https://example.org/handicap-card#assessmentApproved'), Y11, Z11), [])`

No answers.

### `odrl_observed(iri('https://example.org/handicap-card#aliceState'), iri('https://example.org/handicap-card#residenceVerified'), [], W11)`

- `odrl_observed(iri('https://example.org/handicap-card#aliceState'), iri('https://example.org/handicap-card#residenceVerified'), [], literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))`

### `odrl_member(chosen(iri('https://example.org/handicap-card#residenceVerified'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), _312), [])`

No answers.

### `odrl_member(chosen(iri('https://example.org/handicap-card#residenceVerified'), B12, C12), [])`

No answers.

### `odrl_case(iri('https://example.org/handicap-card#evaluation'), U11, iri('https://example.org/handicap-card#issueBob'), V11)`

- `odrl_case(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#issueBob'), [])`

### `odrl_observed(iri('https://example.org/handicap-card#bobState'), iri('https://example.org/handicap-card#assessmentApproved'), [], W11)`

- `odrl_observed(iri('https://example.org/handicap-card#bobState'), iri('https://example.org/handicap-card#assessmentApproved'), [], literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))`

### `odrl_observed(iri('https://example.org/handicap-card#bobState'), iri('https://example.org/handicap-card#residenceVerified'), [], W11)`

- `odrl_observed(iri('https://example.org/handicap-card#bobState'), iri('https://example.org/handicap-card#residenceVerified'), [], literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))`

### `odrl_observed(iri('https://example.org/handicap-card#aliceState'), iri('https://example.org/handicap-card#administrativeHold'), [], W11)`

- `odrl_observed(iri('https://example.org/handicap-card#aliceState'), iri('https://example.org/handicap-card#administrativeHold'), [], literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))`

### `odrl_member(chosen(iri('https://example.org/handicap-card#administrativeHold'), literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), _315), [])`

No answers.

### `odrl_member(chosen(iri('https://example.org/handicap-card#administrativeHold'), E12, F12), [])`

No answers.

### `odrl_observed(iri('https://example.org/handicap-card#bobState'), iri('https://example.org/handicap-card#administrativeHold'), [], W11)`

- `odrl_observed(iri('https://example.org/handicap-card#bobState'), iri('https://example.org/handicap-card#administrativeHold'), [], literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))`

### `odrl_member(chosen(iri('https://example.org/handicap-card#administrativeHold'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), _318), [])`

No answers.

### `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#approved'), 'constraint')`

Yes.

### `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#resident'), 'constraint')`

Yes.

### `odrl_node(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#held'), 'constraint')`

Yes.

### `odrl_required_duty(H12, I12, J12, K12)`

No answers.

### `odrl_candidate(L12, M12, N12, O12, 'permission')`

- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`
- `odrl_candidate(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), 'permission')`

### `odrl_void_policy(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#eligibility'))`

No.

### `odrl_conflict(iri('https://example.org/handicap-card#evaluation'), P12, iri('https://example.org/handicap-card#eligibility'), Q12, iri('https://example.org/handicap-card#eligibility'), R12)`

No answers.

### `odrl_policy_strategy(iri('https://example.org/handicap-card#eligibility'), iri('http://www.w3.org/ns/odrl/2/perm'))`

No.

### `odrl_has(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), 'prohibition')`

No.

### `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://example.org/handicap-card#eligibility'), _330, 'prohibition')`

No answers.

### `odrl_has(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), 'prohibition')`

No.

### `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), _331, 'prohibition')`

No answers.

### `odrl_applies(U12, V12, W12, X12, 'prohibition')`

- `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait'), 'prohibition')`

### `odrl_void_policy(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#administrativeHold'))`

No.

### `odrl_conflict(iri('https://example.org/handicap-card#evaluation'), Y12, iri('https://example.org/handicap-card#administrativeHold'), Z12, iri('https://example.org/handicap-card#administrativeHold'), A13)`

No answers.

### `odrl_policy_strategy(iri('https://example.org/handicap-card#administrativeHold'), iri('http://www.w3.org/ns/odrl/2/prohibit'))`

No.

### `odrl_has(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), 'permission')`

No.

### `odrl_applies(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#administrativeHold'), _339, 'permission')`

No answers.

### `odrl_result(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), C13)`

- `odrl_result(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### `odrl_result(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), C13)`

- `odrl_result(iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### `rdf(D13, iri('https://eyereasoner.github.io/eyemind/odrl#decision'), E13)`

- `rdf(iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `rdf(iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### md:value([allowed], ?F13)

- md:value([allowed], [allowed])

### md:made([allowed], ?G13)

- md:made([allowed], [allowed])

### md:value([prohibited], ?F13)

- md:value([prohibited], [prohibited])

### md:made([prohibited], ?H13)

- md:made([prohibited], [prohibited])

### `rdf(I13, iri('https://eyereasoner.github.io/eyemind/odrl#permission'), J13)`

- `rdf(iri('https://example.org/handicap-card#issueAlice'), iri('https://eyereasoner.github.io/eyemind/odrl#permission'), iri('https://example.org/handicap-card#mayIssue'))`
- `rdf(iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#permission'), iri('https://example.org/handicap-card#mayIssue'))`

### md:value([may issue], ?K13)

- md:value([may issue], [may issue])

### md:made([may issue], ?L13)

- md:made([may issue], [may issue])

### question 2(?M13, ?N13)

- question 2([Bob], [must wait])

### refused(?O13, ?P13)

- refused([Bob], [must wait])

### decision(<https://example.org/handicap-card#issueAlice>, [prohibited])

No.

### decision(<https://example.org/handicap-card#aliceState>, [prohibited])

No.

### decision(<https://example.org/handicap-card#issueBob>, [prohibited])

Yes.

### forbidden(<https://example.org/handicap-card#issueBob>, ?Q13)

- forbidden(<https://example.org/handicap-card#issueBob>, [must wait])

### decision(<https://example.org/handicap-card#bobState>, [prohibited])

No.

### `rdf(R13, iri('https://eyereasoner.github.io/eyemind/odrl#prohibition'), S13)`

- `rdf(iri('https://example.org/handicap-card#issueBob'), iri('https://eyereasoner.github.io/eyemind/odrl#prohibition'), iri('https://example.org/handicap-card#mustWait'))`

### md:value([must wait], ?T13)

- md:value([must wait], [must wait])

### md:made([must wait], ?U13)

- md:made([must wait], [must wait])

### question 3(?V13, ?W13, ?X13)

- question 3([Bob], [may issue], [must wait])

### conflict(?Y13, ?Z13, ?A14)

- conflict([Bob], [may issue], [must wait])

### clash(?B14)

- clash(`skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`)

### about(`skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`, ?C14)

- about(`skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`, <https://example.org/handicap-card#issueBob>)

### subject(<https://example.org/handicap-card#issueBob>, ?D14)

- subject(<https://example.org/handicap-card#issueBob>, [Bob])

### permitted(<https://example.org/handicap-card#issueBob>, ?E14)

- permitted(<https://example.org/handicap-card#issueBob>, [may issue])

### `rdf(F14, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Conflict'))`

- `rdf(skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Conflict'))`

### md:resource(`skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')])`)

Yes.

### md:resource(<https://example.org/handicap-card#evaluation>)

Yes.

### md:value(<https://example.org/handicap-card#issueAlice>, ?G14)

- md:value(<https://example.org/handicap-card#issueAlice>, <https://example.org/handicap-card#issueAlice>)

### md:made(<https://example.org/handicap-card#issueAlice>, ?H14)

- md:made(<https://example.org/handicap-card#issueAlice>, <https://example.org/handicap-card#issueAlice>)

### md:value(<https://example.org/handicap-card#issueBob>, ?G14)

- md:value(<https://example.org/handicap-card#issueBob>, <https://example.org/handicap-card#issueBob>)

### md:made(<https://example.org/handicap-card#issueBob>, ?I14)

- md:made(<https://example.org/handicap-card#issueBob>, <https://example.org/handicap-card#issueBob>)

### `rdf(J14, iri('https://eyereasoner.github.io/eyemind/odrl#request'), K14)`

- `rdf(skolem(576, 'Conflict', [iri('https://example.org/handicap-card#evaluation'), iri('https://example.org/handicap-card#issueBob'), iri('https://example.org/handicap-card#eligibility'), iri('https://example.org/handicap-card#mayIssue'), iri('https://example.org/handicap-card#administrativeHold'), iri('https://example.org/handicap-card#mustWait')]), iri('https://eyereasoner.github.io/eyemind/odrl#request'), iri('https://example.org/handicap-card#issueBob'))`
- `rdf(iri('https://example.org/handicap-card#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#request'), iri('https://example.org/handicap-card#issueAlice'))`
- `rdf(iri('https://example.org/handicap-card#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#request'), iri('https://example.org/handicap-card#issueBob'))`

### check 1 holds(?L14, ?M14)

- check 1 holds([Alice], [may issue])

### refused([Alice], ?N14)

No answers.

### md:count("\[\]", ?O14)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?P14)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?Q14)

- md:srl\_compare(0, 0, "=")

### conflict([Alice], ?R14, ?S14)

No answers.

### check 1 fails(?T14, ?U14)

No answers.

### check 1 holds([Alice], [may issue])

Yes.

### check 2 holds(?V14, ?W14, ?X14)

- check 2 holds([Bob], [may issue], [must wait])

### refused([Bob], [must wait])

Yes.

### check 2 fails(?Y14, ?Z14, ?A15)

No answers.

### check 2 holds([Bob], [may issue], [must wait])

Yes.

### check 3 holds(?B15, ?C15)

- check 3 holds([Bob], [must wait])

### decision(?D15, [prohibited])

- decision(<https://example.org/handicap-card#issueBob>, [prohibited])

### md:count(\[<https://example.org/handicap-card#issueBob>\], ?E15)

- md:count(\[<https://example.org/handicap-card#issueBob>\], 1)

### md:count(\[\[[Bob], [must wait]\]\], 1)

Yes.

### check 3 fails(?F15, ?G15)

No answers.

### check 3 holds([Bob], [must wait])

Yes.

### issued([Alice], [may issue])

Yes.

### conflict([Bob], [may issue], [must wait])

Yes.

### conflict([Alice], [may issue], [must wait])

No.

[Alice]: https://example.org/handicap-card#Alice
[may issue]: https://example.org/handicap-card#mayIssue
[Bob]: https://example.org/handicap-card#Bob
[must wait]: https://example.org/handicap-card#mustWait
[allowed]: https://eyereasoner.github.io/eyemind/odrl#Allowed
[subject]: https://eyereasoner.github.io/eyemind/odrl#subject
[decision]: https://eyereasoner.github.io/eyemind/odrl#decision
[request]: https://eyereasoner.github.io/eyemind/odrl#request
[permission]: https://eyereasoner.github.io/eyemind/odrl#permission
[prohibited]: https://eyereasoner.github.io/eyemind/odrl#Prohibited
[prohibition]: https://eyereasoner.github.io/eyemind/odrl#prohibition
[Conflict]: https://eyereasoner.github.io/eyemind/odrl#Conflict
