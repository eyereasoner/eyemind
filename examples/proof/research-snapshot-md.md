# Proof in Logic Markdown

## Answers

### go(?request)

- go([ready])

### bring(?request, ?duty)

- bring([pending], [credit])

### outside(?request, ?constraint)

- outside([marketing], [scope])

## Check results

### go(?request)

- [x] go([ready])

### bring(?request, ?duty)

- [x] bring([pending], [credit])

## Steps

### question 1([ready])

Clause 4, line 38:

?request = [ready]

- go([ready])

### go([ready])

Clause 1, line 19:

?request = [ready]

- request([ready])
- decision([ready], [allowed])

### request([ready])

Clause 244, line 10:

`S` = [ready]

- [ready] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Request]
- md:resource([ready])

### decision([ready], [allowed])

Clause 247, line 11:

`S` = [ready], `O` = [allowed], `V` = [allowed]

- [ready] [decision] [allowed]
- md:resource([ready])
- md:value([allowed], [allowed])

### [ready] [decision] [allowed]

Clause 563:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `Status` = [allowed]

- `odrl_decision(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_resource(iri('https://example.org/research-snapshot#ready'))`

### `odrl_decision(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

Clause 548:

`E` = <https://example.org/research-snapshot#evaluation>, `A` = [ready], `Status` = [allowed]

- `odrl_result(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- not `odrl_open(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'))`

### `odrl_result(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

Clause 546:

`E` = <https://example.org/research-snapshot#evaluation>, `A` = [ready], `Status` = [allowed], `Q` = [ready], `_0` = "\[\]"

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#ready'), [])`
- `odrl_outcome(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#ready'), [])`

Clause 481:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready]

- `odrl_choices(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), [])`

### `odrl_choices(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), [])`

Clause 474:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `P` = ?A, `N` = ?B, `Values` = ?C, `S` = ?D, `Choices` = "\[\]"

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), 'request')`
- `findall_sorted(choice(A, B, C), and(odrl_alternatives(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), D, A, B), odrl_tested(iri('https://example.org/research-snapshot#evaluation'), A), odrl_one_of(B, C)), [])`

### `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), 'request')`

Clause 329:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready]

- `odrl_evaluation(iri('https://example.org/research-snapshot#evaluation'))`
- <https://example.org/research-snapshot#evaluation> <https://eyereasoner.github.io/eyemind/odrl#request> [ready]

### `odrl_evaluation(iri('https://example.org/research-snapshot#evaluation'))`

Clause 326:

`E` = <https://example.org/research-snapshot#evaluation>

- <https://example.org/research-snapshot#evaluation> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://eyereasoner.github.io/eyemind/odrl#Evaluation>

### `odrl_outcome(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

Clause 543:

`E` = <https://example.org/research-snapshot#evaluation>, `_0` = [ready], `Q` = [ready], `_1` = "\[\]"

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#ready'), [])`
- not `odrl_blocked(iri('https://example.org/research-snapshot#evaluation'))`
- not `odrl_uncertain(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'))`
- `odrl_retained_kind(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), 'permission')`
- `or(odrl_input(iri('https://example.org/research-snapshot#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_retained_kind(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), 'prohibition')))`

### `odrl_retained_kind(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), 'permission')`

Clause 536:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `K` = permission, `_0` = <https://example.org/research-snapshot#agreement1>, `_1` = <https://example.org/research-snapshot#researchUse>

- `odrl_retained(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

### `odrl_retained(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

Clause 534:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>

- `odrl_applies(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- not `odrl_void_policy(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#agreement1'))`
- `or(odrl_policy_strategy(iri('https://example.org/research-snapshot#agreement1'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_has(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), 'prohibition')))`

### `odrl_applies(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

Clause 527:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `K` = permission

- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- not `odrl_failed(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'))`
- not `odrl_unknown(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'))`

### `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

Clause 501:

`E` = <https://example.org/research-snapshot#evaluation>, `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `K` = permission, `A` = [ready], `Q` = [ready], `_0` = "\[\]", `Who` = <https://example.org/research-snapshot#researcher>, `Act` = <http://www.w3.org/ns/odrl/2/use>, `Target` = <https://example.org/research-snapshot#directory>

- `odrl_rule(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#ready'), [])`
- not `odrl_syntax_error(iri('https://example.org/research-snapshot#evaluation'))`
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/research-snapshot#researcher>
- [ready] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/research-snapshot#researcher>
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- [ready] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/target> <https://example.org/research-snapshot#directory>
- [ready] <http://www.w3.org/ns/odrl/2/target> <https://example.org/research-snapshot#directory>

### `odrl_rule(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

Clause 330:

`E` = <https://example.org/research-snapshot#evaluation>, `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#agreement1'), 'policy')`
- <https://example.org/research-snapshot#agreement1> <http://www.w3.org/ns/odrl/2/permission> <https://example.org/research-snapshot#researchUse>

### `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#agreement1'), 'policy')`

Clause 328:

`E` = <https://example.org/research-snapshot#evaluation>, `P` = <https://example.org/research-snapshot#agreement1>

- `odrl_evaluation(iri('https://example.org/research-snapshot#evaluation'))`
- <https://example.org/research-snapshot#evaluation> <https://eyereasoner.github.io/eyemind/odrl#policy> <https://example.org/research-snapshot#agreement1>

### `or(odrl_policy_strategy(iri('https://example.org/research-snapshot#agreement1'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_has(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), 'prohibition')))`

By its parts:

- `not(odrl_has(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), 'prohibition'))`

### `or(odrl_input(iri('https://example.org/research-snapshot#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_retained_kind(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), 'prohibition')))`

By its parts:

- `not(odrl_retained_kind(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), 'prohibition'))`

### request([pending])

Clause 244, line 10:

`S` = [pending]

- [pending] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Request]
- md:resource([pending])

### request([marketing])

Clause 244, line 10:

`S` = [marketing]

- [marketing] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Request]
- md:resource([marketing])

### decision([pending], [undetermined])

Clause 247, line 11:

`S` = [pending], `O` = [undetermined], `V` = [undetermined]

- [pending] [decision] [undetermined]
- md:resource([pending])
- md:value([undetermined], [undetermined])

### [pending] [decision] [undetermined]

Clause 563:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `Status` = [undetermined]

- `odrl_decision(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`
- `odrl_resource(iri('https://example.org/research-snapshot#pending'))`

### `odrl_decision(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`

Clause 548:

`E` = <https://example.org/research-snapshot#evaluation>, `A` = [pending], `Status` = [undetermined]

- `odrl_result(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`
- not `odrl_open(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'))`

### `odrl_result(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`

Clause 546:

`E` = <https://example.org/research-snapshot#evaluation>, `A` = [pending], `Status` = [undetermined], `Q` = [pending], `_0` = "\[\]"

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#pending'), [])`
- `odrl_outcome(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`

### `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#pending'), [])`

Clause 481:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending]

- `odrl_choices(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), [])`

### `odrl_choices(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), [])`

Clause 474:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `P` = ?A, `N` = ?B, `Values` = ?C, `S` = ?D, `Choices` = "\[\]"

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), 'request')`
- `findall_sorted(choice(A, B, C), and(odrl_alternatives(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), D, A, B), odrl_tested(iri('https://example.org/research-snapshot#evaluation'), A), odrl_one_of(B, C)), [])`

### `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), 'request')`

Clause 329:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending]

- `odrl_evaluation(iri('https://example.org/research-snapshot#evaluation'))`
- <https://example.org/research-snapshot#evaluation> <https://eyereasoner.github.io/eyemind/odrl#request> [pending]

### `odrl_outcome(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`

Clause 542:

`E` = <https://example.org/research-snapshot#evaluation>, `_0` = [pending], `Q` = [pending], `_1` = "\[\]"

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#pending'), [])`
- not `odrl_blocked(iri('https://example.org/research-snapshot#evaluation'))`
- `odrl_uncertain(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'))`

### `odrl_uncertain(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'))`

Clause 528:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `K` = permission

- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- not `odrl_failed(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'))`
- `odrl_unknown(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'))`

### `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

Clause 501:

`E` = <https://example.org/research-snapshot#evaluation>, `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `K` = permission, `A` = [pending], `Q` = [pending], `_0` = "\[\]", `Who` = <https://example.org/research-snapshot#researcher>, `Act` = <http://www.w3.org/ns/odrl/2/use>, `Target` = <https://example.org/research-snapshot#directory>

- `odrl_rule(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#pending'), [])`
- not `odrl_syntax_error(iri('https://example.org/research-snapshot#evaluation'))`
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/research-snapshot#researcher>
- [pending] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/research-snapshot#researcher>
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- [pending] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/target> <https://example.org/research-snapshot#directory>
- [pending] <http://www.w3.org/ns/odrl/2/target> <https://example.org/research-snapshot#directory>

### `odrl_unknown(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'))`

Clause 526:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `R` = <https://example.org/research-snapshot#researchUse>, `_0` = [credit], `_1` = [missing evidence]

- `odrl_unknown_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence'))`

### `odrl_unknown_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence'))`

Clause 521:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `R` = <https://example.org/research-snapshot#researchUse>, `D` = [credit], `A` = [pending], `_0` = "\[\]"

- `odrl_required_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'))`
- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#pending'), [])`
- not [pending] <https://eyereasoner.github.io/eyemind/odrl#fulfilledDuty> [credit]
- not [pending] <https://eyereasoner.github.io/eyemind/odrl#unfulfilledDuty> [credit]

### `odrl_required_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'))`

Clause 519:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `D` = [credit]

- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/duty> [credit]

### decision([marketing], [not applicable])

Clause 247, line 11:

`S` = [marketing], `O` = [not applicable], `V` = [not applicable]

- [marketing] [decision] [not applicable]
- md:resource([marketing])
- md:value([not applicable], [not applicable])

### [marketing] [decision] [not applicable]

Clause 563:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing], `Status` = [not applicable]

- `odrl_decision(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://eyereasoner.github.io/eyemind/odrl#NotApplicable'))`
- `odrl_resource(iri('https://example.org/research-snapshot#marketing'))`

### `odrl_decision(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://eyereasoner.github.io/eyemind/odrl#NotApplicable'))`

Clause 548:

`E` = <https://example.org/research-snapshot#evaluation>, `A` = [marketing], `Status` = [not applicable]

- `odrl_result(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://eyereasoner.github.io/eyemind/odrl#NotApplicable'))`
- not `odrl_open(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'))`

### `odrl_result(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://eyereasoner.github.io/eyemind/odrl#NotApplicable'))`

Clause 546:

`E` = <https://example.org/research-snapshot#evaluation>, `A` = [marketing], `Status` = [not applicable], `Q` = [marketing], `_0` = "\[\]"

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#marketing'), [])`
- `odrl_outcome(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://eyereasoner.github.io/eyemind/odrl#NotApplicable'))`

### `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#marketing'), [])`

Clause 481:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing]

- `odrl_choices(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), [])`

### `odrl_choices(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), [])`

Clause 474:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing], `P` = ?A, `N` = ?B, `Values` = ?C, `S` = ?D, `Choices` = "\[\]"

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), 'request')`
- `findall_sorted(choice(A, B, C), and(odrl_alternatives(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), D, A, B), odrl_tested(iri('https://example.org/research-snapshot#evaluation'), A), odrl_one_of(B, C)), [])`

### `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), 'request')`

Clause 329:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing]

- `odrl_evaluation(iri('https://example.org/research-snapshot#evaluation'))`
- <https://example.org/research-snapshot#evaluation> <https://eyereasoner.github.io/eyemind/odrl#request> [marketing]

### `odrl_outcome(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://eyereasoner.github.io/eyemind/odrl#NotApplicable'))`

Clause 545:

`E` = <https://example.org/research-snapshot#evaluation>, `_0` = [marketing], `Q` = [marketing], `_1` = "\[\]"

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#marketing'), [])`
- not `odrl_blocked(iri('https://example.org/research-snapshot#evaluation'))`
- not `odrl_uncertain(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'))`
- not `odrl_retained_kind(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), 'permission')`
- not `odrl_retained_kind(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), 'prohibition')`

### <https://example.org/research-snapshot#evaluation> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://eyereasoner.github.io/eyemind/odrl#EvaluationReport>

Clause 558:

`E` = <https://example.org/research-snapshot#evaluation>

- `odrl_evaluation(iri('https://example.org/research-snapshot#evaluation'))`

### <https://example.org/research-snapshot#evaluation> <https://eyereasoner.github.io/eyemind/odrl#policy> <https://example.org/research-snapshot#agreement1>

Clause 559:

`E` = <https://example.org/research-snapshot#evaluation>, `P` = <https://example.org/research-snapshot#agreement1>

- `odrl_evaluation(iri('https://example.org/research-snapshot#evaluation'))`
- <https://example.org/research-snapshot#evaluation> <https://eyereasoner.github.io/eyemind/odrl#policy> <https://example.org/research-snapshot#agreement1>

### <https://example.org/research-snapshot#evaluation> <https://eyereasoner.github.io/eyemind/odrl#conflictStrategy> <http://www.w3.org/ns/odrl/2/prohibit>

Clause 560:

`E` = <https://example.org/research-snapshot#evaluation>, `S` = <http://www.w3.org/ns/odrl/2/prohibit>

- `odrl_evaluation(iri('https://example.org/research-snapshot#evaluation'))`
- <https://example.org/research-snapshot#evaluation> <https://eyereasoner.github.io/eyemind/odrl#conflictStrategy> <http://www.w3.org/ns/odrl/2/prohibit>

### [ready] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Request]

Clause 565:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `V` = [Request]

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), 'request')`
- `odrl_resource(iri('https://example.org/research-snapshot#ready'))`
- [ready] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Request]

### [ready] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/research-snapshot#researcher>

Clause 565:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `P` = <http://www.w3.org/ns/odrl/2/assignee>, `V` = <https://example.org/research-snapshot#researcher>

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), 'request')`
- `odrl_resource(iri('https://example.org/research-snapshot#ready'))`
- [ready] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/research-snapshot#researcher>

### [ready] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>

Clause 565:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `P` = <http://www.w3.org/ns/odrl/2/action>, `V` = <http://www.w3.org/ns/odrl/2/use>

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), 'request')`
- `odrl_resource(iri('https://example.org/research-snapshot#ready'))`
- [ready] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>

### [ready] <http://www.w3.org/ns/odrl/2/target> <https://example.org/research-snapshot#directory>

Clause 565:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `P` = <http://www.w3.org/ns/odrl/2/target>, `V` = <https://example.org/research-snapshot#directory>

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), 'request')`
- `odrl_resource(iri('https://example.org/research-snapshot#ready'))`
- [ready] <http://www.w3.org/ns/odrl/2/target> <https://example.org/research-snapshot#directory>

### [ready] <https://eyereasoner.github.io/eyemind/odrl#subject> <https://example.org/research-snapshot#visitor>

Clause 565:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `P` = <https://eyereasoner.github.io/eyemind/odrl#subject>, `V` = <https://example.org/research-snapshot#visitor>

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), 'request')`
- `odrl_resource(iri('https://example.org/research-snapshot#ready'))`
- [ready] <https://eyereasoner.github.io/eyemind/odrl#subject> <https://example.org/research-snapshot#visitor>

### [ready] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/research-snapshot#researchState>

Clause 565:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `P` = <https://eyereasoner.github.io/eyemind/odrl#state>, `V` = <https://example.org/research-snapshot#researchState>

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), 'request')`
- `odrl_resource(iri('https://example.org/research-snapshot#ready'))`
- [ready] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/research-snapshot#researchState>

### [ready] <https://eyereasoner.github.io/eyemind/odrl#fulfilledDuty> [credit]

Clause 565:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `P` = <https://eyereasoner.github.io/eyemind/odrl#fulfilledDuty>, `V` = [credit]

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), 'request')`
- `odrl_resource(iri('https://example.org/research-snapshot#ready'))`
- [ready] <https://eyereasoner.github.io/eyemind/odrl#fulfilledDuty> [credit]

### [pending] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Request]

Clause 565:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `V` = [Request]

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), 'request')`
- `odrl_resource(iri('https://example.org/research-snapshot#pending'))`
- [pending] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Request]

### [pending] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/research-snapshot#researcher>

Clause 565:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `P` = <http://www.w3.org/ns/odrl/2/assignee>, `V` = <https://example.org/research-snapshot#researcher>

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), 'request')`
- `odrl_resource(iri('https://example.org/research-snapshot#pending'))`
- [pending] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/research-snapshot#researcher>

### [pending] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>

Clause 565:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `P` = <http://www.w3.org/ns/odrl/2/action>, `V` = <http://www.w3.org/ns/odrl/2/use>

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), 'request')`
- `odrl_resource(iri('https://example.org/research-snapshot#pending'))`
- [pending] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>

### [pending] <http://www.w3.org/ns/odrl/2/target> <https://example.org/research-snapshot#directory>

Clause 565:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `P` = <http://www.w3.org/ns/odrl/2/target>, `V` = <https://example.org/research-snapshot#directory>

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), 'request')`
- `odrl_resource(iri('https://example.org/research-snapshot#pending'))`
- [pending] <http://www.w3.org/ns/odrl/2/target> <https://example.org/research-snapshot#directory>

### [pending] <https://eyereasoner.github.io/eyemind/odrl#subject> <https://example.org/research-snapshot#visitor>

Clause 565:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `P` = <https://eyereasoner.github.io/eyemind/odrl#subject>, `V` = <https://example.org/research-snapshot#visitor>

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), 'request')`
- `odrl_resource(iri('https://example.org/research-snapshot#pending'))`
- [pending] <https://eyereasoner.github.io/eyemind/odrl#subject> <https://example.org/research-snapshot#visitor>

### [pending] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/research-snapshot#researchState>

Clause 565:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `P` = <https://eyereasoner.github.io/eyemind/odrl#state>, `V` = <https://example.org/research-snapshot#researchState>

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), 'request')`
- `odrl_resource(iri('https://example.org/research-snapshot#pending'))`
- [pending] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/research-snapshot#researchState>

### [marketing] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Request]

Clause 565:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `V` = [Request]

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), 'request')`
- `odrl_resource(iri('https://example.org/research-snapshot#marketing'))`
- [marketing] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Request]

### [marketing] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/research-snapshot#researcher>

Clause 565:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing], `P` = <http://www.w3.org/ns/odrl/2/assignee>, `V` = <https://example.org/research-snapshot#researcher>

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), 'request')`
- `odrl_resource(iri('https://example.org/research-snapshot#marketing'))`
- [marketing] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/research-snapshot#researcher>

### [marketing] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>

Clause 565:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing], `P` = <http://www.w3.org/ns/odrl/2/action>, `V` = <http://www.w3.org/ns/odrl/2/use>

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), 'request')`
- `odrl_resource(iri('https://example.org/research-snapshot#marketing'))`
- [marketing] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>

### [marketing] <http://www.w3.org/ns/odrl/2/target> <https://example.org/research-snapshot#directory>

Clause 565:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing], `P` = <http://www.w3.org/ns/odrl/2/target>, `V` = <https://example.org/research-snapshot#directory>

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), 'request')`
- `odrl_resource(iri('https://example.org/research-snapshot#marketing'))`
- [marketing] <http://www.w3.org/ns/odrl/2/target> <https://example.org/research-snapshot#directory>

### [marketing] <https://eyereasoner.github.io/eyemind/odrl#subject> <https://example.org/research-snapshot#visitor>

Clause 565:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing], `P` = <https://eyereasoner.github.io/eyemind/odrl#subject>, `V` = <https://example.org/research-snapshot#visitor>

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), 'request')`
- `odrl_resource(iri('https://example.org/research-snapshot#marketing'))`
- [marketing] <https://eyereasoner.github.io/eyemind/odrl#subject> <https://example.org/research-snapshot#visitor>

### [marketing] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/research-snapshot#marketingState>

Clause 565:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing], `P` = <https://eyereasoner.github.io/eyemind/odrl#state>, `V` = <https://example.org/research-snapshot#marketingState>

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), 'request')`
- `odrl_resource(iri('https://example.org/research-snapshot#marketing'))`
- [marketing] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/research-snapshot#marketingState>

### [marketing] <https://eyereasoner.github.io/eyemind/odrl#fulfilledDuty> [credit]

Clause 565:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing], `P` = <https://eyereasoner.github.io/eyemind/odrl#fulfilledDuty>, `V` = [credit]

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), 'request')`
- `odrl_resource(iri('https://example.org/research-snapshot#marketing'))`
- [marketing] <https://eyereasoner.github.io/eyemind/odrl#fulfilledDuty> [credit]

### <https://example.org/research-snapshot#evaluation> <https://eyereasoner.github.io/eyemind/odrl#validationStatus> <https://eyereasoner.github.io/eyemind/odrl#Valid>

Clause 561:

`E` = <https://example.org/research-snapshot#evaluation>

- `odrl_evaluation(iri('https://example.org/research-snapshot#evaluation'))`
- not `odrl_syntax_error(iri('https://example.org/research-snapshot#evaluation'))`

### [ready] <https://eyereasoner.github.io/eyemind/odrl#permission> <https://example.org/research-snapshot#researchUse>

Clause 566:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>

- `odrl_shared(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), applies(iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission'))`

### `odrl_shared(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), applies(iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission'))`

Clause 556:

`E` = <https://example.org/research-snapshot#evaluation>, `A` = [ready], `Finding` = `applies(iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`, `Q` = [ready], `_0` = "\[\]"

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#ready'), [])`
- `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), applies(iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission'))`
- not `odrl_lacks(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), applies(iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission'))`

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), applies(iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission'))`

Clause 551:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `K` = permission

- `odrl_applies(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

### [marketing] [unmet constraint] [scope]

Clause 570:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing], `R` = <https://example.org/research-snapshot#researchUse>, `C` = [scope], `Why` = <https://eyereasoner.github.io/eyemind/odrl#UnsatisfiedLogicalConstraint>, `Left` = <http://www.w3.org/ns/odrl/2/and>

- `odrl_shared(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), condition(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#scope'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#UnsatisfiedLogicalConstraint'), iri('http://www.w3.org/ns/odrl/2/and')))`

### `odrl_shared(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), condition(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#scope'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#UnsatisfiedLogicalConstraint'), iri('http://www.w3.org/ns/odrl/2/and')))`

Clause 556:

`E` = <https://example.org/research-snapshot#evaluation>, `A` = [marketing], `Finding` = `condition(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#scope'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#UnsatisfiedLogicalConstraint'), iri('http://www.w3.org/ns/odrl/2/and'))`, `Q` = [marketing], `_0` = "\[\]"

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#marketing'), [])`
- `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), condition(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#scope'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#UnsatisfiedLogicalConstraint'), iri('http://www.w3.org/ns/odrl/2/and')))`
- not `odrl_lacks(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), condition(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#scope'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#UnsatisfiedLogicalConstraint'), iri('http://www.w3.org/ns/odrl/2/and')))`

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), condition(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#scope'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#UnsatisfiedLogicalConstraint'), iri('http://www.w3.org/ns/odrl/2/and')))`

Clause 553:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing], `R` = <https://example.org/research-snapshot#researchUse>, `C` = [scope], `Status` = unmet, `Why` = <https://eyereasoner.github.io/eyemind/odrl#UnsatisfiedLogicalConstraint>, `Left` = <http://www.w3.org/ns/odrl/2/and>

- `odrl_rule_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#scope'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#UnsatisfiedLogicalConstraint'), iri('http://www.w3.org/ns/odrl/2/and'))`

### `odrl_rule_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#scope'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#UnsatisfiedLogicalConstraint'), iri('http://www.w3.org/ns/odrl/2/and'))`

Clause 517:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing], `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `K` = permission, `C` = [scope], `Op` = <http://www.w3.org/ns/odrl/2/and>, `Members` = \[<https://example.org/research-snapshot#research>, <https://example.org/research-snapshot#contactData>\], `Total` = 2, `Min` = 2, `Max` = 2, `A` = ?E, `_0` = ?F, `Yes` = \[<https://example.org/research-snapshot#contactData>\], `L` = 1, `_1` = ?G, `Maybe` = "\[\]", `U` = 0, `H` = 1, `Status` = unmet, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#UnsatisfiedLogicalConstraint>

- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/constraint> [scope]
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#scope'), 'logical')`
- `odrl_logical(iri('https://example.org/research-snapshot#scope'), iri('http://www.w3.org/ns/odrl/2/and'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`
- `odrl_count([iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')], 2)`
- `odrl_group_bounds(iri('http://www.w3.org/ns/odrl/2/and'), 2, 2, 2)`
- `findall_sorted(E, and(odrl_member(E, [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')]), odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), E, 'met', F)), [iri('https://example.org/research-snapshot#contactData')])`
- `odrl_count([iri('https://example.org/research-snapshot#contactData')], 1)`
- `findall_sorted(E, and(odrl_member(E, [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')]), odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), E, 'unknown', G)), [])`
- `odrl_count([], 0)`
- 1 = 1 + 0
- `odrl_group_status(1, 1, 2, 2, 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#UnsatisfiedLogicalConstraint'))`

### `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

Clause 501:

`E` = <https://example.org/research-snapshot#evaluation>, `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `K` = permission, `A` = [marketing], `Q` = [marketing], `_0` = "\[\]", `Who` = <https://example.org/research-snapshot#researcher>, `Act` = <http://www.w3.org/ns/odrl/2/use>, `Target` = <https://example.org/research-snapshot#directory>

- `odrl_rule(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#marketing'), [])`
- not `odrl_syntax_error(iri('https://example.org/research-snapshot#evaluation'))`
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/research-snapshot#researcher>
- [marketing] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/research-snapshot#researcher>
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- [marketing] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/target> <https://example.org/research-snapshot#directory>
- [marketing] <http://www.w3.org/ns/odrl/2/target> <https://example.org/research-snapshot#directory>

### `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#scope'), 'logical')`

Clause 334:

`E` = <https://example.org/research-snapshot#evaluation>, `C` = [scope]

- `odrl_root_constraint(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#scope'))`
- [scope] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/ns/odrl/2/LogicalConstraint>

### `odrl_root_constraint(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#scope'))`

Clause 333:

`E` = <https://example.org/research-snapshot#evaluation>, `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `K` = permission, `C` = [scope]

- `odrl_rule(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/constraint> [scope]

### [pending] [uncertainty] `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`

Clause 573:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `R` = <https://example.org/research-snapshot#researchUse>, `D` = [credit], `Why` = [missing evidence], `Issue` = `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`

- `odrl_shared(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), unknown_duty(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')))`

### `odrl_shared(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), unknown_duty(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')))`

Clause 556:

`E` = <https://example.org/research-snapshot#evaluation>, `A` = [pending], `Finding` = `unknown_duty(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence'))`, `Q` = [pending], `_0` = "\[\]"

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#pending'), [])`
- `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), unknown_duty(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')))`
- not `odrl_lacks(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), unknown_duty(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')))`

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), unknown_duty(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')))`

Clause 555:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `R` = <https://example.org/research-snapshot#researchUse>, `D` = [credit], `Why` = [missing evidence]

- `odrl_unknown_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence'))`
- not `odrl_failed(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'))`

### `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://eyereasoner.github.io/eyemind/odrl#Uncertainty>

Clause 573:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `R` = <https://example.org/research-snapshot#researchUse>, `D` = [credit], `Why` = [missing evidence], `Issue` = `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`

- `odrl_shared(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), unknown_duty(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')))`

### `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])` [duty] [credit]

Clause 573:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `R` = <https://example.org/research-snapshot#researchUse>, `D` = [credit], `Why` = [missing evidence], `Issue` = `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`

- `odrl_shared(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), unknown_duty(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')))`

### `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])` <https://eyereasoner.github.io/eyemind/odrl#rule> <https://example.org/research-snapshot#researchUse>

Clause 573:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `R` = <https://example.org/research-snapshot#researchUse>, `D` = [credit], `Why` = [missing evidence], `Issue` = `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`

- `odrl_shared(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), unknown_duty(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')))`

### `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])` [reason] [missing evidence]

Clause 573:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `R` = <https://example.org/research-snapshot#researchUse>, `D` = [credit], `Why` = [missing evidence], `Issue` = `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`

- `odrl_shared(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), unknown_duty(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')))`

### <https://example.org/research-snapshot#evaluation> <https://eyereasoner.github.io/eyemind/odrl#request> [ready]

Clause 563:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `Status` = [allowed]

- `odrl_decision(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_resource(iri('https://example.org/research-snapshot#ready'))`

### <https://example.org/research-snapshot#evaluation> <https://eyereasoner.github.io/eyemind/odrl#request> [pending]

Clause 563:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `Status` = [undetermined]

- `odrl_decision(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`
- `odrl_resource(iri('https://example.org/research-snapshot#pending'))`

### <https://example.org/research-snapshot#evaluation> <https://eyereasoner.github.io/eyemind/odrl#request> [marketing]

Clause 563:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing], `Status` = [not applicable]

- `odrl_decision(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://eyereasoner.github.io/eyemind/odrl#NotApplicable'))`
- `odrl_resource(iri('https://example.org/research-snapshot#marketing'))`

### <https://example.org/research-snapshot#evaluation> <https://eyereasoner.github.io/eyemind/odrl#canHappen> [ready]

Clause 564:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready]

- `odrl_decision(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### <https://example.org/research-snapshot#evaluation> <https://eyereasoner.github.io/eyemind/odrl#conflictCount> 0

Clause 576:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = ?H, `PP` = ?I, `PR` = ?J, `NP` = ?K, `NR` = ?L, `Cs` = "\[\]", `N` = 0

- `odrl_evaluation(iri('https://example.org/research-snapshot#evaluation'))`
- `findall_sorted(conflict(H, I, J, K, L), odrl_shared(iri('https://example.org/research-snapshot#evaluation'), H, conflict(I, J, K, L)), [])`
- `odrl_count([], 0)`

### `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#evaluation'), 'evaluation')`

Clause 327:

`E` = <https://example.org/research-snapshot#evaluation>

- `odrl_evaluation(iri('https://example.org/research-snapshot#evaluation'))`

### `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

Clause 332:

`E` = <https://example.org/research-snapshot#evaluation>, `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `K` = permission

- `odrl_rule(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

### `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#credit'), 'duty')`

Clause 337:

`E` = <https://example.org/research-snapshot#evaluation>, `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `D` = [credit]

- `odrl_rule(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/duty> [credit]

### `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#researchState'), 'state')`

Clause 338:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `S` = <https://example.org/research-snapshot#researchState>

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), 'request')`
- [ready] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/research-snapshot#researchState>

### `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketingState'), 'state')`

Clause 338:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing], `S` = <https://example.org/research-snapshot#marketingState>

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), 'request')`
- [marketing] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/research-snapshot#marketingState>

### `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('http://www.w3.org/ns/odrl/2/use'), 'action')`

Clause 339:

`E` = <https://example.org/research-snapshot#evaluation>, `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `K` = permission, `A` = <http://www.w3.org/ns/odrl/2/use>

- `odrl_rule(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>

### `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#research'), 'constraint')`

Clause 336:

`E` = <https://example.org/research-snapshot#evaluation>, `C` = [scope], `Op` = <http://www.w3.org/ns/odrl/2/and>, `Members` = \[<https://example.org/research-snapshot#research>, <https://example.org/research-snapshot#contactData>\], `A` = <https://example.org/research-snapshot#research>

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#scope'), 'logical')`
- `odrl_logical(iri('https://example.org/research-snapshot#scope'), iri('http://www.w3.org/ns/odrl/2/and'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`
- `odrl_member(iri('https://example.org/research-snapshot#research'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`

### `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#contactData'), 'constraint')`

Clause 336:

`E` = <https://example.org/research-snapshot#evaluation>, `C` = [scope], `Op` = <http://www.w3.org/ns/odrl/2/and>, `Members` = \[<https://example.org/research-snapshot#research>, <https://example.org/research-snapshot#contactData>\], `A` = <https://example.org/research-snapshot#contactData>

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#scope'), 'logical')`
- `odrl_logical(iri('https://example.org/research-snapshot#scope'), iri('http://www.w3.org/ns/odrl/2/and'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`
- `odrl_member(iri('https://example.org/research-snapshot#contactData'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`

### `odrl_rule_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#scope'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('http://www.w3.org/ns/odrl/2/and'))`

Clause 517:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `K` = permission, `C` = [scope], `Op` = <http://www.w3.org/ns/odrl/2/and>, `Members` = \[<https://example.org/research-snapshot#research>, <https://example.org/research-snapshot#contactData>\], `Total` = 2, `Min` = 2, `Max` = 2, `A` = ?E, `_0` = ?F, `Yes` = \[<https://example.org/research-snapshot#contactData>, <https://example.org/research-snapshot#research>\], `L` = 2, `_1` = ?G, `Maybe` = "\[\]", `U` = 0, `H` = 2, `Status` = met, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Satisfied>

- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/constraint> [scope]
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#scope'), 'logical')`
- `odrl_logical(iri('https://example.org/research-snapshot#scope'), iri('http://www.w3.org/ns/odrl/2/and'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`
- `odrl_count([iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')], 2)`
- `odrl_group_bounds(iri('http://www.w3.org/ns/odrl/2/and'), 2, 2, 2)`
- `findall_sorted(E, and(odrl_member(E, [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')]), odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), E, 'met', F)), [iri('https://example.org/research-snapshot#contactData'), iri('https://example.org/research-snapshot#research')])`
- `odrl_count([iri('https://example.org/research-snapshot#contactData'), iri('https://example.org/research-snapshot#research')], 2)`
- `findall_sorted(E, and(odrl_member(E, [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')]), odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), E, 'unknown', G)), [])`
- `odrl_count([], 0)`
- 2 = 2 + 0
- `odrl_group_status(2, 2, 2, 2, 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

### `odrl_rule_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#scope'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('http://www.w3.org/ns/odrl/2/and'))`

Clause 517:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `K` = permission, `C` = [scope], `Op` = <http://www.w3.org/ns/odrl/2/and>, `Members` = \[<https://example.org/research-snapshot#research>, <https://example.org/research-snapshot#contactData>\], `Total` = 2, `Min` = 2, `Max` = 2, `A` = ?E, `_0` = ?F, `Yes` = \[<https://example.org/research-snapshot#contactData>, <https://example.org/research-snapshot#research>\], `L` = 2, `_1` = ?G, `Maybe` = "\[\]", `U` = 0, `H` = 2, `Status` = met, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Satisfied>

- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/constraint> [scope]
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#scope'), 'logical')`
- `odrl_logical(iri('https://example.org/research-snapshot#scope'), iri('http://www.w3.org/ns/odrl/2/and'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`
- `odrl_count([iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')], 2)`
- `odrl_group_bounds(iri('http://www.w3.org/ns/odrl/2/and'), 2, 2, 2)`
- `findall_sorted(E, and(odrl_member(E, [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')]), odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), E, 'met', F)), [iri('https://example.org/research-snapshot#contactData'), iri('https://example.org/research-snapshot#research')])`
- `odrl_count([iri('https://example.org/research-snapshot#contactData'), iri('https://example.org/research-snapshot#research')], 2)`
- `findall_sorted(E, and(odrl_member(E, [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')]), odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), E, 'unknown', G)), [])`
- `odrl_count([], 0)`
- 2 = 2 + 0
- `odrl_group_status(2, 2, 2, 2, 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

### `odrl_entity(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#researcher'))`

Clause 341:

`E` = <https://example.org/research-snapshot#evaluation>, `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `K` = permission, `S` = <https://example.org/research-snapshot#researcher>

- `odrl_rule(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/research-snapshot#researcher>

### `odrl_entity(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#directory'))`

Clause 343:

`E` = <https://example.org/research-snapshot#evaluation>, `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `K` = permission, `S` = <https://example.org/research-snapshot#directory>

- `odrl_rule(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/target> <https://example.org/research-snapshot#directory>

### `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

Clause 509:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `R` = <https://example.org/research-snapshot#researchUse>, `C` = <https://example.org/research-snapshot#research>, `V` = <https://w3id.org/dpv#AcademicResearch>, `K` = iri, `VN` = "https://w3id.org/dpv#AcademicResearch", `W` = <https://w3id.org/dpv#ResearchAndDevelopment>, `WN` = "https://w3id.org/dpv#ResearchAndDevelopment", `Op` = <https://eyereasoner.github.io/eyemind/odrl#withinCategory>

- `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), [iri('https://w3id.org/dpv#AcademicResearch')])`
- `odrl_scalar(iri('https://w3id.org/dpv#AcademicResearch'), 'iri', 'https://w3id.org/dpv#AcademicResearch')`
- <https://example.org/research-snapshot#research> <http://www.w3.org/ns/odrl/2/rightOperand> <https://w3id.org/dpv#ResearchAndDevelopment>
- `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), 'iri', 'https://w3id.org/dpv#ResearchAndDevelopment')`
- <https://example.org/research-snapshot#research> <http://www.w3.org/ns/odrl/2/operator> <https://eyereasoner.github.io/eyemind/odrl#withinCategory>
- `odrl_compare(iri('https://eyereasoner.github.io/eyemind/odrl#withinCategory'), 'iri', 'https://w3id.org/dpv#AcademicResearch', 'https://w3id.org/dpv#ResearchAndDevelopment')`

### `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), [iri('https://w3id.org/dpv#AcademicResearch')])`

Clause 504:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `R` = <https://example.org/research-snapshot#researchUse>, `C` = <https://example.org/research-snapshot#research>, `Left` = <https://w3id.org/dpv#hasPurpose>, `A` = [ready], `Chosen` = "\[\]", `S` = <https://example.org/research-snapshot#researchState>, `V` = ?M, `Values` = \[<https://w3id.org/dpv#AcademicResearch>\]

- `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'))`
- <https://example.org/research-snapshot#research> <http://www.w3.org/ns/odrl/2/leftOperand> <https://w3id.org/dpv#hasPurpose>
- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#ready'), [])`
- [ready] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/research-snapshot#researchState>
- `findall_sorted(M, odrl_observed(iri('https://example.org/research-snapshot#researchState'), iri('https://w3id.org/dpv#hasPurpose'), [], M), [iri('https://w3id.org/dpv#AcademicResearch')])`

### `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'))`

Clause 503:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `K` = permission, `C` = [scope], `Op` = <http://www.w3.org/ns/odrl/2/and>, `Members` = \[<https://example.org/research-snapshot#research>, <https://example.org/research-snapshot#contactData>\], `A` = <https://example.org/research-snapshot#research>

- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/constraint> [scope]
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#scope'), 'logical')`
- `odrl_logical(iri('https://example.org/research-snapshot#scope'), iri('http://www.w3.org/ns/odrl/2/and'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`
- `odrl_member(iri('https://example.org/research-snapshot#research'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`

### `odrl_compare(iri('https://eyereasoner.github.io/eyemind/odrl#withinCategory'), 'iri', 'https://w3id.org/dpv#AcademicResearch', 'https://w3id.org/dpv#ResearchAndDevelopment')`

Clause 500:

`Op` = <https://eyereasoner.github.io/eyemind/odrl#withinCategory>, `V` = "https://w3id.org/dpv#AcademicResearch", `W` = "https://w3id.org/dpv#ResearchAndDevelopment"

- `odrl_category_operator(iri('https://eyereasoner.github.io/eyemind/odrl#withinCategory'))`
- dpv:within(<https://w3id.org/dpv#AcademicResearch>, <https://w3id.org/dpv#ResearchAndDevelopment>)

### dpv:within(<https://w3id.org/dpv#AcademicResearch>, <https://w3id.org/dpv#ResearchAndDevelopment>)

Clause 325:

`C` = <https://w3id.org/dpv#AcademicResearch>, `P` = <https://w3id.org/dpv#ResearchAndDevelopment>

- dpv:broader(<https://w3id.org/dpv#AcademicResearch>, <https://w3id.org/dpv#ResearchAndDevelopment>)

### dpv:broader(<https://w3id.org/dpv#AcademicResearch>, <https://w3id.org/dpv#ResearchAndDevelopment>)

Clause 319:

`C` = "https://w3id.org/dpv#AcademicResearch", `P` = "https://w3id.org/dpv#ResearchAndDevelopment"

- <https://w3id.org/dpv#AcademicResearch> <http://www.w3.org/2004/02/skos/core#broader> <https://w3id.org/dpv#ResearchAndDevelopment>

### `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

Clause 509:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `R` = <https://example.org/research-snapshot#researchUse>, `C` = <https://example.org/research-snapshot#contactData>, `V` = <https://w3id.org/dpv/pd#EmailAddressWork>, `K` = iri, `VN` = "https://w3id.org/dpv/pd#EmailAddressWork", `W` = <https://w3id.org/dpv/pd#Contact>, `WN` = "https://w3id.org/dpv/pd#Contact", `Op` = <https://eyereasoner.github.io/eyemind/odrl#withinCategory>

- `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), [iri('https://w3id.org/dpv/pd#EmailAddressWork')])`
- `odrl_scalar(iri('https://w3id.org/dpv/pd#EmailAddressWork'), 'iri', 'https://w3id.org/dpv/pd#EmailAddressWork')`
- <https://example.org/research-snapshot#contactData> <http://www.w3.org/ns/odrl/2/rightOperand> <https://w3id.org/dpv/pd#Contact>
- `odrl_scalar(iri('https://w3id.org/dpv/pd#Contact'), 'iri', 'https://w3id.org/dpv/pd#Contact')`
- <https://example.org/research-snapshot#contactData> <http://www.w3.org/ns/odrl/2/operator> <https://eyereasoner.github.io/eyemind/odrl#withinCategory>
- `odrl_compare(iri('https://eyereasoner.github.io/eyemind/odrl#withinCategory'), 'iri', 'https://w3id.org/dpv/pd#EmailAddressWork', 'https://w3id.org/dpv/pd#Contact')`

### `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), [iri('https://w3id.org/dpv/pd#EmailAddressWork')])`

Clause 504:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `R` = <https://example.org/research-snapshot#researchUse>, `C` = <https://example.org/research-snapshot#contactData>, `Left` = <https://w3id.org/dpv#hasPersonalData>, `A` = [ready], `Chosen` = "\[\]", `S` = <https://example.org/research-snapshot#researchState>, `V` = ?M, `Values` = \[<https://w3id.org/dpv/pd#EmailAddressWork>\]

- `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'))`
- <https://example.org/research-snapshot#contactData> <http://www.w3.org/ns/odrl/2/leftOperand> <https://w3id.org/dpv#hasPersonalData>
- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#ready'), [])`
- [ready] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/research-snapshot#researchState>
- `findall_sorted(M, odrl_observed(iri('https://example.org/research-snapshot#researchState'), iri('https://w3id.org/dpv#hasPersonalData'), [], M), [iri('https://w3id.org/dpv/pd#EmailAddressWork')])`

### `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'))`

Clause 503:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `K` = permission, `C` = [scope], `Op` = <http://www.w3.org/ns/odrl/2/and>, `Members` = \[<https://example.org/research-snapshot#research>, <https://example.org/research-snapshot#contactData>\], `A` = <https://example.org/research-snapshot#contactData>

- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/constraint> [scope]
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#scope'), 'logical')`
- `odrl_logical(iri('https://example.org/research-snapshot#scope'), iri('http://www.w3.org/ns/odrl/2/and'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`
- `odrl_member(iri('https://example.org/research-snapshot#contactData'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`

### `odrl_compare(iri('https://eyereasoner.github.io/eyemind/odrl#withinCategory'), 'iri', 'https://w3id.org/dpv/pd#EmailAddressWork', 'https://w3id.org/dpv/pd#Contact')`

Clause 500:

`Op` = <https://eyereasoner.github.io/eyemind/odrl#withinCategory>, `V` = "https://w3id.org/dpv/pd#EmailAddressWork", `W` = "https://w3id.org/dpv/pd#Contact"

- `odrl_category_operator(iri('https://eyereasoner.github.io/eyemind/odrl#withinCategory'))`
- dpv:within(<https://w3id.org/dpv/pd#EmailAddressWork>, <https://w3id.org/dpv/pd#Contact>)

### dpv:within(<https://w3id.org/dpv/pd#EmailAddressWork>, <https://w3id.org/dpv/pd#Contact>)

Clause 325:

`C` = <https://w3id.org/dpv/pd#EmailAddressWork>, `P` = <https://w3id.org/dpv/pd#Contact>

- dpv:broader(<https://w3id.org/dpv/pd#EmailAddressWork>, <https://w3id.org/dpv/pd#Contact>)

### dpv:broader(<https://w3id.org/dpv/pd#EmailAddressWork>, <https://w3id.org/dpv/pd#Contact>)

Clause 323:

`C` = <https://w3id.org/dpv/pd#EmailAddressWork>, `I` = <https://w3id.org/dpv/pd#EmailAddress>, `P` = <https://w3id.org/dpv/pd#Contact>

- dpv:broader(<https://w3id.org/dpv/pd#EmailAddressWork>, <https://w3id.org/dpv/pd#EmailAddress>)
- dpv:broader(<https://w3id.org/dpv/pd#EmailAddress>, <https://w3id.org/dpv/pd#Contact>)

### dpv:broader(<https://w3id.org/dpv/pd#EmailAddressWork>, <https://w3id.org/dpv/pd#EmailAddress>)

Clause 319:

`C` = "https://w3id.org/dpv/pd#EmailAddressWork", `P` = "https://w3id.org/dpv/pd#EmailAddress"

- <https://w3id.org/dpv/pd#EmailAddressWork> <http://www.w3.org/2004/02/skos/core#broader> <https://w3id.org/dpv/pd#EmailAddress>

### dpv:broader(<https://w3id.org/dpv/pd#EmailAddress>, <https://w3id.org/dpv/pd#Contact>)

Clause 319:

`C` = "https://w3id.org/dpv/pd#EmailAddress", `P` = "https://w3id.org/dpv/pd#Contact"

- <https://w3id.org/dpv/pd#EmailAddress> <http://www.w3.org/2004/02/skos/core#broader> <https://w3id.org/dpv/pd#Contact>

### `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

Clause 509:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `R` = <https://example.org/research-snapshot#researchUse>, `C` = <https://example.org/research-snapshot#research>, `V` = <https://w3id.org/dpv#AcademicResearch>, `K` = iri, `VN` = "https://w3id.org/dpv#AcademicResearch", `W` = <https://w3id.org/dpv#ResearchAndDevelopment>, `WN` = "https://w3id.org/dpv#ResearchAndDevelopment", `Op` = <https://eyereasoner.github.io/eyemind/odrl#withinCategory>

- `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), [iri('https://w3id.org/dpv#AcademicResearch')])`
- `odrl_scalar(iri('https://w3id.org/dpv#AcademicResearch'), 'iri', 'https://w3id.org/dpv#AcademicResearch')`
- <https://example.org/research-snapshot#research> <http://www.w3.org/ns/odrl/2/rightOperand> <https://w3id.org/dpv#ResearchAndDevelopment>
- `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), 'iri', 'https://w3id.org/dpv#ResearchAndDevelopment')`
- <https://example.org/research-snapshot#research> <http://www.w3.org/ns/odrl/2/operator> <https://eyereasoner.github.io/eyemind/odrl#withinCategory>
- `odrl_compare(iri('https://eyereasoner.github.io/eyemind/odrl#withinCategory'), 'iri', 'https://w3id.org/dpv#AcademicResearch', 'https://w3id.org/dpv#ResearchAndDevelopment')`

### `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), [iri('https://w3id.org/dpv#AcademicResearch')])`

Clause 504:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `R` = <https://example.org/research-snapshot#researchUse>, `C` = <https://example.org/research-snapshot#research>, `Left` = <https://w3id.org/dpv#hasPurpose>, `A` = [pending], `Chosen` = "\[\]", `S` = <https://example.org/research-snapshot#researchState>, `V` = ?M, `Values` = \[<https://w3id.org/dpv#AcademicResearch>\]

- `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'))`
- <https://example.org/research-snapshot#research> <http://www.w3.org/ns/odrl/2/leftOperand> <https://w3id.org/dpv#hasPurpose>
- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#pending'), [])`
- [pending] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/research-snapshot#researchState>
- `findall_sorted(M, odrl_observed(iri('https://example.org/research-snapshot#researchState'), iri('https://w3id.org/dpv#hasPurpose'), [], M), [iri('https://w3id.org/dpv#AcademicResearch')])`

### `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'))`

Clause 503:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `K` = permission, `C` = [scope], `Op` = <http://www.w3.org/ns/odrl/2/and>, `Members` = \[<https://example.org/research-snapshot#research>, <https://example.org/research-snapshot#contactData>\], `A` = <https://example.org/research-snapshot#research>

- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/constraint> [scope]
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#scope'), 'logical')`
- `odrl_logical(iri('https://example.org/research-snapshot#scope'), iri('http://www.w3.org/ns/odrl/2/and'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`
- `odrl_member(iri('https://example.org/research-snapshot#research'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`

### `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

Clause 509:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `R` = <https://example.org/research-snapshot#researchUse>, `C` = <https://example.org/research-snapshot#contactData>, `V` = <https://w3id.org/dpv/pd#EmailAddressWork>, `K` = iri, `VN` = "https://w3id.org/dpv/pd#EmailAddressWork", `W` = <https://w3id.org/dpv/pd#Contact>, `WN` = "https://w3id.org/dpv/pd#Contact", `Op` = <https://eyereasoner.github.io/eyemind/odrl#withinCategory>

- `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), [iri('https://w3id.org/dpv/pd#EmailAddressWork')])`
- `odrl_scalar(iri('https://w3id.org/dpv/pd#EmailAddressWork'), 'iri', 'https://w3id.org/dpv/pd#EmailAddressWork')`
- <https://example.org/research-snapshot#contactData> <http://www.w3.org/ns/odrl/2/rightOperand> <https://w3id.org/dpv/pd#Contact>
- `odrl_scalar(iri('https://w3id.org/dpv/pd#Contact'), 'iri', 'https://w3id.org/dpv/pd#Contact')`
- <https://example.org/research-snapshot#contactData> <http://www.w3.org/ns/odrl/2/operator> <https://eyereasoner.github.io/eyemind/odrl#withinCategory>
- `odrl_compare(iri('https://eyereasoner.github.io/eyemind/odrl#withinCategory'), 'iri', 'https://w3id.org/dpv/pd#EmailAddressWork', 'https://w3id.org/dpv/pd#Contact')`

### `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), [iri('https://w3id.org/dpv/pd#EmailAddressWork')])`

Clause 504:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `R` = <https://example.org/research-snapshot#researchUse>, `C` = <https://example.org/research-snapshot#contactData>, `Left` = <https://w3id.org/dpv#hasPersonalData>, `A` = [pending], `Chosen` = "\[\]", `S` = <https://example.org/research-snapshot#researchState>, `V` = ?M, `Values` = \[<https://w3id.org/dpv/pd#EmailAddressWork>\]

- `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'))`
- <https://example.org/research-snapshot#contactData> <http://www.w3.org/ns/odrl/2/leftOperand> <https://w3id.org/dpv#hasPersonalData>
- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#pending'), [])`
- [pending] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/research-snapshot#researchState>
- `findall_sorted(M, odrl_observed(iri('https://example.org/research-snapshot#researchState'), iri('https://w3id.org/dpv#hasPersonalData'), [], M), [iri('https://w3id.org/dpv/pd#EmailAddressWork')])`

### `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'))`

Clause 503:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [pending], `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `K` = permission, `C` = [scope], `Op` = <http://www.w3.org/ns/odrl/2/and>, `Members` = \[<https://example.org/research-snapshot#research>, <https://example.org/research-snapshot#contactData>\], `A` = <https://example.org/research-snapshot#contactData>

- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/constraint> [scope]
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#scope'), 'logical')`
- `odrl_logical(iri('https://example.org/research-snapshot#scope'), iri('http://www.w3.org/ns/odrl/2/and'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`
- `odrl_member(iri('https://example.org/research-snapshot#contactData'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`

### `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

Clause 509:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing], `R` = <https://example.org/research-snapshot#researchUse>, `C` = <https://example.org/research-snapshot#contactData>, `V` = <https://w3id.org/dpv/pd#EmailAddressWork>, `K` = iri, `VN` = "https://w3id.org/dpv/pd#EmailAddressWork", `W` = <https://w3id.org/dpv/pd#Contact>, `WN` = "https://w3id.org/dpv/pd#Contact", `Op` = <https://eyereasoner.github.io/eyemind/odrl#withinCategory>

- `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), [iri('https://w3id.org/dpv/pd#EmailAddressWork')])`
- `odrl_scalar(iri('https://w3id.org/dpv/pd#EmailAddressWork'), 'iri', 'https://w3id.org/dpv/pd#EmailAddressWork')`
- <https://example.org/research-snapshot#contactData> <http://www.w3.org/ns/odrl/2/rightOperand> <https://w3id.org/dpv/pd#Contact>
- `odrl_scalar(iri('https://w3id.org/dpv/pd#Contact'), 'iri', 'https://w3id.org/dpv/pd#Contact')`
- <https://example.org/research-snapshot#contactData> <http://www.w3.org/ns/odrl/2/operator> <https://eyereasoner.github.io/eyemind/odrl#withinCategory>
- `odrl_compare(iri('https://eyereasoner.github.io/eyemind/odrl#withinCategory'), 'iri', 'https://w3id.org/dpv/pd#EmailAddressWork', 'https://w3id.org/dpv/pd#Contact')`

### `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), [iri('https://w3id.org/dpv/pd#EmailAddressWork')])`

Clause 504:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing], `R` = <https://example.org/research-snapshot#researchUse>, `C` = <https://example.org/research-snapshot#contactData>, `Left` = <https://w3id.org/dpv#hasPersonalData>, `A` = [marketing], `Chosen` = "\[\]", `S` = <https://example.org/research-snapshot#marketingState>, `V` = ?M, `Values` = \[<https://w3id.org/dpv/pd#EmailAddressWork>\]

- `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'))`
- <https://example.org/research-snapshot#contactData> <http://www.w3.org/ns/odrl/2/leftOperand> <https://w3id.org/dpv#hasPersonalData>
- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#marketing'), [])`
- [marketing] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/research-snapshot#marketingState>
- `findall_sorted(M, odrl_observed(iri('https://example.org/research-snapshot#marketingState'), iri('https://w3id.org/dpv#hasPersonalData'), [], M), [iri('https://w3id.org/dpv/pd#EmailAddressWork')])`

### `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'))`

Clause 503:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing], `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `K` = permission, `C` = [scope], `Op` = <http://www.w3.org/ns/odrl/2/and>, `Members` = \[<https://example.org/research-snapshot#research>, <https://example.org/research-snapshot#contactData>\], `A` = <https://example.org/research-snapshot#contactData>

- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/constraint> [scope]
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#scope'), 'logical')`
- `odrl_logical(iri('https://example.org/research-snapshot#scope'), iri('http://www.w3.org/ns/odrl/2/and'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`
- `odrl_member(iri('https://example.org/research-snapshot#contactData'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`

### `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`

Clause 510:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing], `R` = <https://example.org/research-snapshot#researchUse>, `C` = <https://example.org/research-snapshot#research>, `V` = <https://w3id.org/dpv#Marketing>, `K` = iri, `VN` = "https://w3id.org/dpv#Marketing", `W` = <https://w3id.org/dpv#ResearchAndDevelopment>, `WN` = "https://w3id.org/dpv#ResearchAndDevelopment", `Op` = <https://eyereasoner.github.io/eyemind/odrl#withinCategory>

- `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), [iri('https://w3id.org/dpv#Marketing')])`
- `odrl_scalar(iri('https://w3id.org/dpv#Marketing'), 'iri', 'https://w3id.org/dpv#Marketing')`
- <https://example.org/research-snapshot#research> <http://www.w3.org/ns/odrl/2/rightOperand> <https://w3id.org/dpv#ResearchAndDevelopment>
- `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), 'iri', 'https://w3id.org/dpv#ResearchAndDevelopment')`
- <https://example.org/research-snapshot#research> <http://www.w3.org/ns/odrl/2/operator> <https://eyereasoner.github.io/eyemind/odrl#withinCategory>
- not `odrl_compare(iri('https://eyereasoner.github.io/eyemind/odrl#withinCategory'), 'iri', 'https://w3id.org/dpv#Marketing', 'https://w3id.org/dpv#ResearchAndDevelopment')`

### `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), [iri('https://w3id.org/dpv#Marketing')])`

Clause 504:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing], `R` = <https://example.org/research-snapshot#researchUse>, `C` = <https://example.org/research-snapshot#research>, `Left` = <https://w3id.org/dpv#hasPurpose>, `A` = [marketing], `Chosen` = "\[\]", `S` = <https://example.org/research-snapshot#marketingState>, `V` = ?M, `Values` = \[<https://w3id.org/dpv#Marketing>\]

- `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'))`
- <https://example.org/research-snapshot#research> <http://www.w3.org/ns/odrl/2/leftOperand> <https://w3id.org/dpv#hasPurpose>
- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#marketing'), [])`
- [marketing] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/research-snapshot#marketingState>
- `findall_sorted(M, odrl_observed(iri('https://example.org/research-snapshot#marketingState'), iri('https://w3id.org/dpv#hasPurpose'), [], M), [iri('https://w3id.org/dpv#Marketing')])`

### `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'))`

Clause 503:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing], `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `K` = permission, `C` = [scope], `Op` = <http://www.w3.org/ns/odrl/2/and>, `Members` = \[<https://example.org/research-snapshot#research>, <https://example.org/research-snapshot#contactData>\], `A` = <https://example.org/research-snapshot#research>

- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/constraint> [scope]
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#scope'), 'logical')`
- `odrl_logical(iri('https://example.org/research-snapshot#scope'), iri('http://www.w3.org/ns/odrl/2/and'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`
- `odrl_member(iri('https://example.org/research-snapshot#research'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`

### `odrl_required_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'))`

Clause 519:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [ready], `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `D` = [credit]

- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/duty> [credit]

### `odrl_required_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'))`

Clause 519:

`E` = <https://example.org/research-snapshot#evaluation>, `Q` = [marketing], `P` = <https://example.org/research-snapshot#agreement1>, `R` = <https://example.org/research-snapshot#researchUse>, `D` = [credit]

- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- <https://example.org/research-snapshot#researchUse> <http://www.w3.org/ns/odrl/2/duty> [credit]

### question 2([pending], [credit])

Clause 6, line 39:

?request = [pending], ?duty = [credit]

- bring([pending], [credit])

### bring([pending], [credit])

Clause 2, line 24:

?request = [pending], ?question = `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`, ?duty = [credit]

- decision([pending], [undetermined])
- open([pending], `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`)
- reason(`skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`, [missing evidence])
- duty(`skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`, [credit])

### open([pending], `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`)

Clause 249, line 12:

`S` = [pending], `O` = `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`, `V` = `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`

- [pending] [uncertainty] `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`
- md:resource([pending])
- md:value(`skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`, `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`)

### reason(`skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`, [missing evidence])

Clause 251, line 13:

`S` = `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`, `O` = [missing evidence], `V` = [missing evidence]

- `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])` [reason] [missing evidence]
- md:resource(`skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`)
- md:value([missing evidence], [missing evidence])

### duty(`skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`, [credit])

Clause 253, line 14:

`S` = `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`, `O` = [credit], `V` = [credit]

- `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])` [duty] [credit]
- md:resource(`skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`)
- md:value([credit], [credit])

### question 3([marketing], [scope])

Clause 8, line 40:

?request = [marketing], ?constraint = [scope]

- outside([marketing], [scope])

### outside([marketing], [scope])

Clause 3, line 31:

?request = [marketing], ?constraint = [scope]

- decision([marketing], [not applicable])
- unmet([marketing], [scope])

### unmet([marketing], [scope])

Clause 255, line 15:

`S` = [marketing], `O` = [scope], `V` = [scope]

- [marketing] [unmet constraint] [scope]
- md:resource([marketing])
- md:value([scope], [scope])

### check 1 holds([ready])

Clause 10, line 46:

?request = [ready], ?duty = ?N, `List0` = "\[\]", `Total0` = 0, ?constraint = ?O, `List1` = "\[\]", `Total1` = 0, ?a = ?P, `List2` = \[[ready]\], `Total2` = 1, ?b = ?Q, ?c = ?R, `List3` = \[\[[pending], [credit]\]\], `Total3` = 1, ?d = ?S, ?e = ?T, `List4` = \[\[[marketing], [scope]\]\], `Total4` = 1, ?any = ?U, `List5` = \[[marketing], [pending], [ready]\], `Total5` = 3

- go([ready])
- every ?N for bring([ready], ?N): \[\]
- 0 = count(\[\])
- every ?O for outside([ready], ?O): \[\]
- 0 = count(\[\])
- 0 + 0 = 0
- every ?P for go(?P): \[[ready]\]
- 1 = count(\[[ready]\])
- every \[?Q, ?R\] for bring(?Q, ?R): \[\[[pending], [credit]\]\]
- 1 = count(\[\[[pending], [credit]\]\])
- every \[?S, ?T\] for outside(?S, ?T): \[\[[marketing], [scope]\]\]
- 1 = count(\[\[[marketing], [scope]\]\])
- every ?U for request(?U): \[[marketing], [pending], [ready]\]
- 3 = count(\[[marketing], [pending], [ready]\])
- 1 + 1 + 1 = 3

### check 2 holds([pending], [credit])

Clause 14, line 51:

?request = [pending], ?duty = [credit], ?constraint = ?V, `List0` = "\[\]", `Total0` = 0

- bring([pending], [credit])
- every ?V for unmet([pending], ?V): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?W)

- question 1([ready])

### go(?W)

- go([ready])

### request(?W)

- request([ready])
- request([pending])
- request([marketing])

### decision(?W, ?X)

- decision([ready], [allowed])
- decision([pending], [undetermined])
- decision([marketing], [not applicable])

### `rdf(W, X, Y)`

- `rdf(iri('https://example.org/research-snapshot#evaluation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#EvaluationReport'))`
- `rdf(iri('https://example.org/research-snapshot#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#policy'), iri('https://example.org/research-snapshot#agreement1'))`
- `rdf(iri('https://example.org/research-snapshot#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/prohibit'))`
- `rdf(iri('https://example.org/research-snapshot#ready'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Request'))`
- `rdf(iri('https://example.org/research-snapshot#ready'), iri('http://www.w3.org/ns/odrl/2/assignee'), iri('https://example.org/research-snapshot#researcher'))`
- `rdf(iri('https://example.org/research-snapshot#ready'), iri('http://www.w3.org/ns/odrl/2/action'), iri('http://www.w3.org/ns/odrl/2/use'))`
- `rdf(iri('https://example.org/research-snapshot#ready'), iri('http://www.w3.org/ns/odrl/2/target'), iri('https://example.org/research-snapshot#directory'))`
- `rdf(iri('https://example.org/research-snapshot#ready'), iri('https://eyereasoner.github.io/eyemind/odrl#subject'), iri('https://example.org/research-snapshot#visitor'))`
- `rdf(iri('https://example.org/research-snapshot#ready'), iri('https://eyereasoner.github.io/eyemind/odrl#state'), iri('https://example.org/research-snapshot#researchState'))`
- `rdf(iri('https://example.org/research-snapshot#ready'), iri('https://eyereasoner.github.io/eyemind/odrl#fulfilledDuty'), iri('https://example.org/research-snapshot#credit'))`
- `rdf(iri('https://example.org/research-snapshot#pending'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Request'))`
- `rdf(iri('https://example.org/research-snapshot#pending'), iri('http://www.w3.org/ns/odrl/2/assignee'), iri('https://example.org/research-snapshot#researcher'))`
- `rdf(iri('https://example.org/research-snapshot#pending'), iri('http://www.w3.org/ns/odrl/2/action'), iri('http://www.w3.org/ns/odrl/2/use'))`
- `rdf(iri('https://example.org/research-snapshot#pending'), iri('http://www.w3.org/ns/odrl/2/target'), iri('https://example.org/research-snapshot#directory'))`
- `rdf(iri('https://example.org/research-snapshot#pending'), iri('https://eyereasoner.github.io/eyemind/odrl#subject'), iri('https://example.org/research-snapshot#visitor'))`
- `rdf(iri('https://example.org/research-snapshot#pending'), iri('https://eyereasoner.github.io/eyemind/odrl#state'), iri('https://example.org/research-snapshot#researchState'))`
- `rdf(iri('https://example.org/research-snapshot#marketing'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Request'))`
- `rdf(iri('https://example.org/research-snapshot#marketing'), iri('http://www.w3.org/ns/odrl/2/assignee'), iri('https://example.org/research-snapshot#researcher'))`
- `rdf(iri('https://example.org/research-snapshot#marketing'), iri('http://www.w3.org/ns/odrl/2/action'), iri('http://www.w3.org/ns/odrl/2/use'))`
- `rdf(iri('https://example.org/research-snapshot#marketing'), iri('http://www.w3.org/ns/odrl/2/target'), iri('https://example.org/research-snapshot#directory'))`
- `rdf(iri('https://example.org/research-snapshot#marketing'), iri('https://eyereasoner.github.io/eyemind/odrl#subject'), iri('https://example.org/research-snapshot#visitor'))`
- `rdf(iri('https://example.org/research-snapshot#marketing'), iri('https://eyereasoner.github.io/eyemind/odrl#state'), iri('https://example.org/research-snapshot#marketingState'))`
- `rdf(iri('https://example.org/research-snapshot#marketing'), iri('https://eyereasoner.github.io/eyemind/odrl#fulfilledDuty'), iri('https://example.org/research-snapshot#credit'))`
- `rdf(iri('https://example.org/research-snapshot#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#validationStatus'), iri('https://eyereasoner.github.io/eyemind/odrl#Valid'))`
- `rdf(iri('https://example.org/research-snapshot#ready'), iri('https://eyereasoner.github.io/eyemind/odrl#permission'), iri('https://example.org/research-snapshot#researchUse'))`
- `rdf(iri('https://example.org/research-snapshot#marketing'), iri('https://eyereasoner.github.io/eyemind/odrl#unmetConstraint'), iri('https://example.org/research-snapshot#scope'))`
- `rdf(iri('https://example.org/research-snapshot#pending'), iri('https://eyereasoner.github.io/eyemind/odrl#uncertainty'), skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')]))`
- `rdf(skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Uncertainty'))`
- `rdf(skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')]), iri('https://eyereasoner.github.io/eyemind/odrl#duty'), iri('https://example.org/research-snapshot#credit'))`
- `rdf(skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')]), iri('https://eyereasoner.github.io/eyemind/odrl#rule'), iri('https://example.org/research-snapshot#researchUse'))`
- `rdf(skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')]), iri('https://eyereasoner.github.io/eyemind/odrl#reason'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence'))`
- `rdf(iri('https://example.org/research-snapshot#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#request'), iri('https://example.org/research-snapshot#ready'))`
- `rdf(iri('https://example.org/research-snapshot#ready'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `rdf(iri('https://example.org/research-snapshot#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#request'), iri('https://example.org/research-snapshot#pending'))`
- `rdf(iri('https://example.org/research-snapshot#pending'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`
- `rdf(iri('https://example.org/research-snapshot#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#request'), iri('https://example.org/research-snapshot#marketing'))`
- `rdf(iri('https://example.org/research-snapshot#marketing'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#NotApplicable'))`
- `rdf(iri('https://example.org/research-snapshot#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#canHappen'), iri('https://example.org/research-snapshot#ready'))`
- `rdf(iri('https://example.org/research-snapshot#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictCount'), 0)`

### `odrl_evaluation(W)`

- `odrl_evaluation(iri('https://example.org/research-snapshot#evaluation'))`

### `odrl_problem(W, X, Y, Z)`

No answers.

### `odrl_decision(W, X, Y)`

- `odrl_decision(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_decision(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`
- `odrl_decision(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://eyereasoner.github.io/eyemind/odrl#NotApplicable'))`

### `odrl_node(W, X, Y)`

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#evaluation'), 'evaluation')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#agreement1'), 'policy')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), 'request')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), 'request')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), 'request')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#scope'), 'logical')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#credit'), 'duty')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#researchState'), 'state')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketingState'), 'state')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('http://www.w3.org/ns/odrl/2/use'), 'action')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#research'), 'constraint')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#contactData'), 'constraint')`

### `odrl_case(W, X, Y, Z)`

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#ready'), [])`
- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#pending'), [])`
- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#marketing'), [])`

### `odrl_applies(W, X, Y, Z, A1)`

- `odrl_applies(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

### `odrl_conflict(W, X, Y, Z, A1, B1)`

No answers.

### `odrl_rule_condition(W, X, Y, Z, A1, B1, C1)`

- `odrl_rule_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#scope'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('http://www.w3.org/ns/odrl/2/and'))`
- `odrl_rule_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#scope'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('http://www.w3.org/ns/odrl/2/and'))`
- `odrl_rule_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#scope'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#UnsatisfiedLogicalConstraint'), iri('http://www.w3.org/ns/odrl/2/and'))`

### `odrl_unmet_duty(W, X, Y, Z)`

No answers.

### `odrl_unknown_duty(W, X, Y, Z, A1)`

- `odrl_unknown_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence'))`

### `odrl_open(W, X)`

No answers.

### `odrl_case_node(W, X, Y)`

No answers.

### `odrl_rule(W, X, Y, Z)`

- `odrl_rule(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

### `odrl_entity(W, X)`

- `odrl_entity(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#researcher'))`
- `odrl_entity(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#directory'))`

### `odrl_alternatives(W, X, Y, Z, A1)`

No answers.

### `odrl_choices(W, X, Y)`

- `odrl_choices(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), [])`
- `odrl_choices(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), [])`
- `odrl_choices(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), [])`

### `odrl_root_constraint(W, X)`

- `odrl_root_constraint(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#scope'))`

### `odrl_outcome(W, X, Y)`

- `odrl_outcome(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`
- `odrl_outcome(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_outcome(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://eyereasoner.github.io/eyemind/odrl#NotApplicable'))`

### `odrl_candidate(W, X, Y, Z, A1)`

- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

### `odrl_retained(W, X, Y, Z, A1)`

- `odrl_retained(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

### `odrl_condition(W, X, Y, Z, A1, B1)`

- `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`

### `odrl_observation(W, X, Y, Z, A1)`

- `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), [iri('https://w3id.org/dpv#AcademicResearch')])`
- `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), [iri('https://w3id.org/dpv/pd#EmailAddressWork')])`
- `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), [iri('https://w3id.org/dpv#AcademicResearch')])`
- `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), [iri('https://w3id.org/dpv/pd#EmailAddressWork')])`
- `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), [iri('https://w3id.org/dpv#Marketing')])`
- `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), [iri('https://w3id.org/dpv/pd#EmailAddressWork')])`

### dpv:broader(?W, ?X)

- dpv:broader(<https://w3id.org/dpv#AcademicResearch>, <https://w3id.org/dpv#ResearchAndDevelopment>)
- dpv:broader(<https://w3id.org/dpv/pd#EmailAddressWork>, <https://w3id.org/dpv/pd#EmailAddress>)
- dpv:broader(<https://w3id.org/dpv/pd#EmailAddress>, <https://w3id.org/dpv/pd#Contact>)
- dpv:broader(<https://w3id.org/dpv/pd#EmailAddressWork>, <https://w3id.org/dpv/pd#Contact>)

### `odrl_atomic(W, X, Y, Z)`

- `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'))`
- `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'))`
- `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'))`
- `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'))`
- `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'))`
- `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'))`

### `odrl_required_duty(W, X, Y, Z)`

- `odrl_required_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'))`
- `odrl_required_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'))`
- `odrl_required_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'))`

### question 2(?W, ?X)

- question 2([pending], [credit])

### bring(?W, ?X)

- bring([pending], [credit])

### open(?W, ?X)

- open([pending], `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`)

### reason(?W, ?X)

- reason(`skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`, [missing evidence])

### duty(?W, ?X)

- duty(`skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`, [credit])

### question 3(?W, ?X)

- question 3([marketing], [scope])

### outside(?W, ?X)

- outside([marketing], [scope])

### unmet(?W, ?X)

- unmet([marketing], [scope])

### check 1 holds(?W)

- check 1 holds([ready])

### check 1 fails(?W)

No answers.

### check 2 holds(?W, ?X)

- check 2 holds([pending], [credit])

### check 2 fails(?W, ?X)

No answers.

## Calls

### question 1(?A)

- question 1([ready])

### go(?B)

- go([ready])

### request(?C)

- request([ready])
- request([pending])
- request([marketing])

### decision([ready], [allowed])

Yes.

### decision([pending], [allowed])

No.

### decision([marketing], [allowed])

No.

### md:resource([ready])

Yes.

### md:resource([pending])

Yes.

### md:resource([marketing])

Yes.

### `rdf(D, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Request'))`

- `rdf(iri('https://example.org/research-snapshot#ready'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Request'))`
- `rdf(iri('https://example.org/research-snapshot#pending'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Request'))`
- `rdf(iri('https://example.org/research-snapshot#marketing'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Request'))`

### `odrl_evaluation(E)`

- `odrl_evaluation(iri('https://example.org/research-snapshot#evaluation'))`

### `odrl_syntax_error(iri('https://example.org/research-snapshot#evaluation'))`

No.

### `odrl_problem(iri('https://example.org/research-snapshot#evaluation'), _5, _6, _7)`

No answers.

### `odrl_syntax_error(I)`

No answers.

### `odrl_problem(J, _10, _11, _12)`

No answers.

### `odrl_decision(N, O, P)`

- `odrl_decision(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_decision(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`
- `odrl_decision(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://eyereasoner.github.io/eyemind/odrl#NotApplicable'))`

### `odrl_resource(iri('https://example.org/research-snapshot#ready'))`

Yes.

### `odrl_resource(iri('https://example.org/research-snapshot#pending'))`

Yes.

### `odrl_resource(iri('https://example.org/research-snapshot#marketing'))`

Yes.

### `odrl_decision(Q, R, iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

- `odrl_decision(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### `odrl_node(S, T, 'request')`

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), 'request')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), 'request')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), 'request')`

### `odrl_shared(U, V, applies(W, X, 'permission'))`

- `odrl_shared(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), applies(iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission'))`

### `odrl_case(Y, Z, A1, _27)`

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#ready'), [])`
- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#pending'), [])`
- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#marketing'), [])`

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), applies(C1, D1, 'permission'))`

- `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), applies(iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission'))`

### `odrl_applies(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), E1, F1, 'permission')`

- `odrl_applies(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

### `odrl_lacks(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), applies(iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission'))`

No.

### `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), G1, _33)`

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#ready'), [])`

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), applies(iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission'))`

Yes.

### `odrl_applies(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

Yes.

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), applies(C1, D1, 'permission'))`

No answers.

### `odrl_applies(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), I1, J1, 'permission')`

No answers.

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), applies(C1, D1, 'permission'))`

No answers.

### `odrl_applies(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), K1, L1, 'permission')`

No answers.

### `odrl_shared(M1, N1, applies(O1, P1, 'prohibition'))`

No answers.

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), applies(Q1, R1, 'prohibition'))`

No answers.

### `odrl_applies(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), S1, T1, 'prohibition')`

No answers.

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), applies(Q1, R1, 'prohibition'))`

No answers.

### `odrl_applies(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), U1, V1, 'prohibition')`

No answers.

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), applies(Q1, R1, 'prohibition'))`

No answers.

### `odrl_applies(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), W1, X1, 'prohibition')`

No answers.

### `odrl_void_policy(Y1, Z1)`

No answers.

### `odrl_conflict(A2, B2, C2, D2, C2, E2)`

No answers.

### `odrl_shared(F2, G2, condition(H2, I2, 'unmet', J2, K2))`

- `odrl_shared(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), condition(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#scope'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#UnsatisfiedLogicalConstraint'), iri('http://www.w3.org/ns/odrl/2/and')))`

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), condition(L2, M2, 'unmet', N2, O2))`

No answers.

### `odrl_rule_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), P2, Q2, 'unmet', R2, S2)`

No answers.

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), condition(L2, M2, 'unmet', N2, O2))`

No answers.

### `odrl_rule_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), T2, U2, 'unmet', V2, W2)`

No answers.

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), condition(L2, M2, 'unmet', N2, O2))`

- `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), condition(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#scope'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#UnsatisfiedLogicalConstraint'), iri('http://www.w3.org/ns/odrl/2/and')))`

### `odrl_rule_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), X2, Y2, 'unmet', Z2, A3)`

- `odrl_rule_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#scope'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#UnsatisfiedLogicalConstraint'), iri('http://www.w3.org/ns/odrl/2/and'))`

### `odrl_lacks(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), condition(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#scope'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#UnsatisfiedLogicalConstraint'), iri('http://www.w3.org/ns/odrl/2/and')))`

No.

### `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), B3, _80)`

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#marketing'), [])`

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), condition(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#scope'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#UnsatisfiedLogicalConstraint'), iri('http://www.w3.org/ns/odrl/2/and')))`

Yes.

### `odrl_rule_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#scope'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#UnsatisfiedLogicalConstraint'), iri('http://www.w3.org/ns/odrl/2/and'))`

Yes.

### `odrl_shared(D3, E3, condition(F3, G3, 'unknown', H3, I3))`

No answers.

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), condition(J3, K3, 'unknown', L3, M3))`

No answers.

### `odrl_rule_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), N3, O3, 'unknown', P3, Q3)`

No answers.

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), condition(J3, K3, 'unknown', L3, M3))`

No answers.

### `odrl_rule_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), R3, S3, 'unknown', T3, U3)`

No answers.

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), condition(J3, K3, 'unknown', L3, M3))`

No answers.

### `odrl_rule_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), V3, W3, 'unknown', X3, Y3)`

No answers.

### `odrl_shared(Z3, A4, unmet_duty(B4, C4))`

No answers.

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), unmet_duty(D4, E4))`

No answers.

### `odrl_unmet_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), F4, G4)`

No answers.

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), unmet_duty(D4, E4))`

No answers.

### `odrl_unmet_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), H4, I4)`

No answers.

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), unmet_duty(D4, E4))`

No answers.

### `odrl_unmet_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), J4, K4)`

No answers.

### `odrl_shared(L4, M4, unknown_duty(N4, O4, P4))`

- `odrl_shared(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), unknown_duty(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')))`

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), unknown_duty(Q4, R4, S4))`

No answers.

### `odrl_unknown_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), T4, U4, V4)`

No answers.

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), unknown_duty(Q4, R4, S4))`

- `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), unknown_duty(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')))`

### `odrl_unknown_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), W4, X4, Y4)`

- `odrl_unknown_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence'))`

### `odrl_failed(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'))`

No.

### `odrl_rule_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), _129, 'unmet', _130, _131)`

No answers.

### `odrl_unmet_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), _132)`

No answers.

### `odrl_lacks(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), unknown_duty(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')))`

No.

### `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), D5, _134)`

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#pending'), [])`

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), unknown_duty(iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')))`

Yes.

### `odrl_unknown_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence'))`

Yes.

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), unknown_duty(Q4, R4, S4))`

No answers.

### `odrl_unknown_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), F5, G5, H5)`

No answers.

### `odrl_problem(I5, J5, K5, L5)`

No answers.

### `odrl_shared(M5, N5, conflict(O5, P5, Q5, R5))`

No answers.

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), conflict(S5, T5, U5, V5))`

No answers.

### `odrl_conflict(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), W5, X5, Y5, Z5)`

No answers.

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), conflict(S5, T5, U5, V5))`

No answers.

### `odrl_conflict(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), A6, B6, C6, D6)`

No answers.

### `odrl_finding(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), conflict(S5, T5, U5, V5))`

No answers.

### `odrl_conflict(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), E6, F6, G6, H6)`

No answers.

### `odrl_shared(iri('https://example.org/research-snapshot#evaluation'), I6, conflict(J6, K6, L6, M6))`

No answers.

### `odrl_case(iri('https://example.org/research-snapshot#evaluation'), N6, O6, _171)`

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#ready'), [])`
- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#pending'), [])`
- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#marketing'), [])`

### `odrl_count([], Q6)`

- `odrl_count([], 0)`

### `odrl_open(R6, S6)`

No answers.

### `odrl_case_node(T6, U6, V6)`

No answers.

### `odrl_node(W6, X6, Y6)`

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#evaluation'), 'evaluation')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#agreement1'), 'policy')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), 'request')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), 'request')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), 'request')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#scope'), 'logical')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#credit'), 'duty')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#researchState'), 'state')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketingState'), 'state')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('http://www.w3.org/ns/odrl/2/use'), 'action')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#research'), 'constraint')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#contactData'), 'constraint')`

### `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#Evaluation')], Z6)`

- `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#Evaluation')], 1)`

### `odrl_count([iri('https://example.org/research-snapshot#agreement1')], Z6)`

- `odrl_count([iri('https://example.org/research-snapshot#agreement1')], 1)`

### `odrl_count([iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#ready')], Z6)`

- `odrl_count([iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#ready')], 3)`

### `odrl_count([iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#ready')], A7)`

- `odrl_count([iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#ready')], 2)`

### `odrl_count([iri('https://example.org/research-snapshot#ready')], B7)`

- `odrl_count([iri('https://example.org/research-snapshot#ready')], 1)`

### `odrl_count([iri('http://www.w3.org/ns/odrl/2/prohibit')], Z6)`

- `odrl_count([iri('http://www.w3.org/ns/odrl/2/prohibit')], 1)`

### `odrl_count([iri('http://www.w3.org/ns/odrl/2/Agreement')], Z6)`

- `odrl_count([iri('http://www.w3.org/ns/odrl/2/Agreement')], 1)`

### `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#SnapshotProfile')], Z6)`

- `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#SnapshotProfile')], 1)`

### `odrl_count([iri('https://example.org/research-snapshot#researchUse')], Z6)`

- `odrl_count([iri('https://example.org/research-snapshot#researchUse')], 1)`

### `odrl_count([iri('https://example.org/research-snapshot#archive')], Z6)`

- `odrl_count([iri('https://example.org/research-snapshot#archive')], 1)`

### `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#Request')], Z6)`

- `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#Request')], 1)`

### `odrl_count([iri('https://example.org/research-snapshot#researcher')], Z6)`

- `odrl_count([iri('https://example.org/research-snapshot#researcher')], 1)`

### `odrl_count([iri('http://www.w3.org/ns/odrl/2/use')], Z6)`

- `odrl_count([iri('http://www.w3.org/ns/odrl/2/use')], 1)`

### `odrl_count([iri('https://example.org/research-snapshot#directory')], Z6)`

- `odrl_count([iri('https://example.org/research-snapshot#directory')], 1)`

### `odrl_count([iri('https://example.org/research-snapshot#visitor')], Z6)`

- `odrl_count([iri('https://example.org/research-snapshot#visitor')], 1)`

### `odrl_count([iri('https://example.org/research-snapshot#researchState')], Z6)`

- `odrl_count([iri('https://example.org/research-snapshot#researchState')], 1)`

### `odrl_count([iri('https://example.org/research-snapshot#credit')], Z6)`

- `odrl_count([iri('https://example.org/research-snapshot#credit')], 1)`

### `odrl_count([iri('https://example.org/research-snapshot#marketingState')], Z6)`

- `odrl_count([iri('https://example.org/research-snapshot#marketingState')], 1)`

### `odrl_count([iri('http://www.w3.org/ns/odrl/2/Permission')], Z6)`

- `odrl_count([iri('http://www.w3.org/ns/odrl/2/Permission')], 1)`

### `odrl_count([iri('https://example.org/research-snapshot#scope')], Z6)`

- `odrl_count([iri('https://example.org/research-snapshot#scope')], 1)`

### `odrl_count([iri('http://www.w3.org/ns/odrl/2/LogicalConstraint')], Z6)`

- `odrl_count([iri('http://www.w3.org/ns/odrl/2/LogicalConstraint')], 1)`

### `odrl_count([bnode('research-snapshot-md.ttl', 'list1')], Z6)`

- `odrl_count([bnode('research-snapshot-md.ttl', 'list1')], 1)`

### `odrl_count([iri('http://www.w3.org/ns/odrl/2/Duty')], Z6)`

- `odrl_count([iri('http://www.w3.org/ns/odrl/2/Duty')], 1)`

### `odrl_count([iri('http://www.w3.org/ns/odrl/2/attribute')], Z6)`

- `odrl_count([iri('http://www.w3.org/ns/odrl/2/attribute')], 1)`

### `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#State')], Z6)`

- `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#State')], 1)`

### `odrl_count([iri('http://www.w3.org/ns/odrl/2/Constraint')], Z6)`

- `odrl_count([iri('http://www.w3.org/ns/odrl/2/Constraint')], 1)`

### `odrl_count([iri('https://w3id.org/dpv#hasPurpose')], Z6)`

- `odrl_count([iri('https://w3id.org/dpv#hasPurpose')], 1)`

### `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#withinCategory')], Z6)`

- `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#withinCategory')], 1)`

### `odrl_count([iri('https://w3id.org/dpv#ResearchAndDevelopment')], Z6)`

- `odrl_count([iri('https://w3id.org/dpv#ResearchAndDevelopment')], 1)`

### `odrl_count([iri('https://w3id.org/dpv#hasPersonalData')], Z6)`

- `odrl_count([iri('https://w3id.org/dpv#hasPersonalData')], 1)`

### `odrl_count([iri('https://w3id.org/dpv/pd#Contact')], Z6)`

- `odrl_count([iri('https://w3id.org/dpv/pd#Contact')], 1)`

### `odrl_value('type', iri('https://eyereasoner.github.io/eyemind/odrl#Evaluation'))`

Yes.

### `odrl_value('resource', iri('https://example.org/research-snapshot#agreement1'))`

Yes.

### `odrl_resource(iri('https://example.org/research-snapshot#agreement1'))`

Yes.

### `odrl_value('resource', iri('https://example.org/research-snapshot#ready'))`

Yes.

### `odrl_value('resource', iri('https://example.org/research-snapshot#pending'))`

Yes.

### `odrl_value('resource', iri('https://example.org/research-snapshot#marketing'))`

Yes.

### `odrl_value('strategy', iri('http://www.w3.org/ns/odrl/2/prohibit'))`

Yes.

### `odrl_value('type', iri('http://www.w3.org/ns/odrl/2/Agreement'))`

Yes.

### `odrl_value('profile', iri('https://eyereasoner.github.io/eyemind/odrl#SnapshotProfile'))`

Yes.

### `odrl_value('resource', iri('https://example.org/research-snapshot#researchUse'))`

Yes.

### `odrl_resource(iri('https://example.org/research-snapshot#researchUse'))`

Yes.

### `odrl_value('resource', iri('https://example.org/research-snapshot#archive'))`

Yes.

### `odrl_resource(iri('https://example.org/research-snapshot#archive'))`

Yes.

### `odrl_value('type', iri('https://eyereasoner.github.io/eyemind/odrl#Request'))`

Yes.

### `odrl_value('resource', iri('https://example.org/research-snapshot#researcher'))`

Yes.

### `odrl_resource(iri('https://example.org/research-snapshot#researcher'))`

Yes.

### `odrl_value('iri', iri('http://www.w3.org/ns/odrl/2/use'))`

Yes.

### `odrl_value('resource', iri('https://example.org/research-snapshot#directory'))`

Yes.

### `odrl_resource(iri('https://example.org/research-snapshot#directory'))`

Yes.

### `odrl_value('resource', iri('https://example.org/research-snapshot#visitor'))`

Yes.

### `odrl_resource(iri('https://example.org/research-snapshot#visitor'))`

Yes.

### `odrl_value('resource', iri('https://example.org/research-snapshot#researchState'))`

Yes.

### `odrl_resource(iri('https://example.org/research-snapshot#researchState'))`

Yes.

### `odrl_value('resource', iri('https://example.org/research-snapshot#credit'))`

Yes.

### `odrl_resource(iri('https://example.org/research-snapshot#credit'))`

Yes.

### `odrl_value('resource', iri('https://example.org/research-snapshot#marketingState'))`

Yes.

### `odrl_resource(iri('https://example.org/research-snapshot#marketingState'))`

Yes.

### `odrl_value('type', iri('http://www.w3.org/ns/odrl/2/Permission'))`

Yes.

### `odrl_value('resource', iri('https://example.org/research-snapshot#scope'))`

Yes.

### `odrl_resource(iri('https://example.org/research-snapshot#scope'))`

Yes.

### `odrl_value('type', iri('http://www.w3.org/ns/odrl/2/LogicalConstraint'))`

Yes.

### `odrl_value('resource', bnode('research-snapshot-md.ttl', 'list1'))`

Yes.

### `odrl_resource(bnode('research-snapshot-md.ttl', 'list1'))`

Yes.

### `odrl_value('type', iri('http://www.w3.org/ns/odrl/2/Duty'))`

Yes.

### `odrl_value('iri', iri('http://www.w3.org/ns/odrl/2/attribute'))`

Yes.

### `odrl_value('type', iri('https://eyereasoner.github.io/eyemind/odrl#State'))`

Yes.

### `odrl_value('type', iri('http://www.w3.org/ns/odrl/2/Constraint'))`

Yes.

### `odrl_value('iri', iri('https://w3id.org/dpv#hasPurpose'))`

Yes.

### `odrl_value('operator', iri('https://eyereasoner.github.io/eyemind/odrl#withinCategory'))`

Yes.

### `odrl_value('scalar', iri('https://w3id.org/dpv#ResearchAndDevelopment'))`

Yes.

### `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), _184, _185)`

- `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), 'iri', 'https://w3id.org/dpv#ResearchAndDevelopment')`

### `odrl_value('iri', iri('https://w3id.org/dpv#hasPersonalData'))`

Yes.

### `odrl_value('scalar', iri('https://w3id.org/dpv/pd#Contact'))`

Yes.

### `odrl_scalar(iri('https://w3id.org/dpv/pd#Contact'), _186, _187)`

- `odrl_scalar(iri('https://w3id.org/dpv/pd#Contact'), 'iri', 'https://w3id.org/dpv/pd#Contact')`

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

### `odrl_known_field('policy', iri('http://www.w3.org/ns/odrl/2/assigner'))`

Yes.

### `odrl_known_field('policy', iri('http://www.w3.org/ns/odrl/2/permission'))`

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

### `odrl_known_field('request', iri('https://eyereasoner.github.io/eyemind/odrl#fulfilledDuty'))`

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

### `odrl_known_field('permission', iri('http://www.w3.org/ns/odrl/2/duty'))`

Yes.

### `odrl_known_field('logical', iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'))`

Yes.

### `odrl_known_field('logical', iri('http://www.w3.org/ns/odrl/2/and'))`

Yes.

### `odrl_known_field('duty', iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'))`

Yes.

### `odrl_known_field('duty', iri('http://www.w3.org/ns/odrl/2/action'))`

Yes.

### `odrl_known_field('state', iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'))`

Yes.
Yes.

### `odrl_known_field('state', iri('https://eyereasoner.github.io/eyemind/odrl#subject'))`

Yes.
Yes.

### `odrl_known_field('state', iri('https://w3id.org/dpv#hasPurpose'))`

Yes.

### `odrl_known_field('state', iri('https://w3id.org/dpv#hasPersonalData'))`

Yes.

### `odrl_known_field('constraint', iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'))`

Yes.

### `odrl_known_field('constraint', iri('http://www.w3.org/ns/odrl/2/leftOperand'))`

Yes.

### `odrl_known_field('constraint', iri('http://www.w3.org/ns/odrl/2/operator'))`

Yes.

### `odrl_known_field('constraint', iri('http://www.w3.org/ns/odrl/2/rightOperand'))`

Yes.

### `odrl_node(G7, H7, 'policy')`

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#agreement1'), 'policy')`

### `odrl_has_rule(iri('https://example.org/research-snapshot#agreement1'))`

Yes.

### `odrl_node(I7, J7, 'logical')`

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#scope'), 'logical')`

### `odrl_logical(iri('https://example.org/research-snapshot#scope'), _192, _193)`

- `odrl_logical(iri('https://example.org/research-snapshot#scope'), iri('http://www.w3.org/ns/odrl/2/and'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`

### `odrl_operand_value(iri('https://example.org/research-snapshot#scope'), M7, N7)`

- `odrl_operand_value(iri('https://example.org/research-snapshot#scope'), iri('http://www.w3.org/ns/odrl/2/and'), bnode('research-snapshot-md.ttl', 'list1'))`

### `odrl_list(bnode('research-snapshot-md.ttl', 'list1'), [], O7)`

- `odrl_list(bnode('research-snapshot-md.ttl', 'list1'), [], [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`

### `odrl_member(bnode('research-snapshot-md.ttl', 'list1'), [])`

No.

### `odrl_resource(iri('https://example.org/research-snapshot#research'))`

Yes.

### `odrl_list(bnode('research-snapshot-md.ttl', 'list2'), [bnode('research-snapshot-md.ttl', 'list1')], P7)`

- `odrl_list(bnode('research-snapshot-md.ttl', 'list2'), [bnode('research-snapshot-md.ttl', 'list1')], [iri('https://example.org/research-snapshot#contactData')])`

### `odrl_resource(bnode('research-snapshot-md.ttl', 'list2'))`

Yes.

### `odrl_member(bnode('research-snapshot-md.ttl', 'list2'), [bnode('research-snapshot-md.ttl', 'list1')])`

No.

### `odrl_member(bnode('research-snapshot-md.ttl', 'list2'), [])`

No.

### `odrl_resource(iri('https://example.org/research-snapshot#contactData'))`

Yes.

### `odrl_list(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), [bnode('research-snapshot-md.ttl', 'list2'), bnode('research-snapshot-md.ttl', 'list1')], Q7)`

- `odrl_list(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), [bnode('research-snapshot-md.ttl', 'list2'), bnode('research-snapshot-md.ttl', 'list1')], [])`

### `odrl_resource(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'))`

Yes.

### `odrl_member(iri('https://example.org/research-snapshot#contactData'), [])`

No.

### `odrl_member(iri('https://example.org/research-snapshot#research'), [iri('https://example.org/research-snapshot#contactData')])`

No.

### `odrl_member(iri('https://example.org/research-snapshot#research'), [])`

No.

### `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#credit'), 'duty')`

Yes.

### `odrl_count([iri('https://example.org/research-snapshot#evaluation')], R7)`

- `odrl_count([iri('https://example.org/research-snapshot#evaluation')], 1)`

### `odrl_rule(S7, T7, U7, 'permission')`

- `odrl_rule(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

### `odrl_rule(iri('https://example.org/research-snapshot#evaluation'), V7, iri('https://example.org/research-snapshot#researchUse'), 'prohibition')`

No answers.

### `odrl_entity(W7, X7)`

- `odrl_entity(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#researcher'))`
- `odrl_entity(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#directory'))`

### `odrl_alternatives(Y7, Z7, A8, B8, C8)`

No answers.

### `odrl_choices(D8, E8, F8)`

- `odrl_choices(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), [])`
- `odrl_choices(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), [])`
- `odrl_choices(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), [])`

### `odrl_cases([], G8)`

- `odrl_cases([], 1)`

### `odrl_node(H8, I8, 'constraint')`

- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#research'), 'constraint')`
- `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#contactData'), 'constraint')`

### `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), J8, K8)`

- `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), 'iri', 'https://w3id.org/dpv#ResearchAndDevelopment')`

### `odrl_order_kind(iri('https://eyereasoner.github.io/eyemind/odrl#withinCategory'), 'iri')`

Yes.

### `odrl_scalar(iri('https://w3id.org/dpv/pd#Contact'), J8, K8)`

- `odrl_scalar(iri('https://w3id.org/dpv/pd#Contact'), 'iri', 'https://w3id.org/dpv/pd#Contact')`

### `odrl_rule(L8, M8, N8, O8)`

- `odrl_rule(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

### `odrl_root_constraint(P8, Q8)`

- `odrl_root_constraint(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#scope'))`

### `odrl_logical(iri('https://example.org/research-snapshot#scope'), R8, S8)`

- `odrl_logical(iri('https://example.org/research-snapshot#scope'), iri('http://www.w3.org/ns/odrl/2/and'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`

### `odrl_member(T8, [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`

- `odrl_member(iri('https://example.org/research-snapshot#research'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`
- `odrl_member(iri('https://example.org/research-snapshot#contactData'), [iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')])`

### `odrl_member(U8, [iri('https://example.org/research-snapshot#contactData')])`

- `odrl_member(iri('https://example.org/research-snapshot#contactData'), [iri('https://example.org/research-snapshot#contactData')])`

### `odrl_member(V8, [])`

No answers.

### `odrl_alternatives(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), W8, X8, Y8)`

No answers.

### `odrl_alternatives(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), W8, X8, Y8)`

No answers.

### `odrl_alternatives(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), W8, X8, Y8)`

No answers.

### `odrl_result(Z8, A9, B9)`

- `odrl_result(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_result(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`
- `odrl_result(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://eyereasoner.github.io/eyemind/odrl#NotApplicable'))`

### `odrl_outcome(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), C9)`

- `odrl_outcome(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### `odrl_outcome(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), C9)`

- `odrl_outcome(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`

### `odrl_outcome(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), C9)`

- `odrl_outcome(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://eyereasoner.github.io/eyemind/odrl#NotApplicable'))`

### `odrl_open(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'))`

No.

### `odrl_open(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'))`

No.

### `odrl_open(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'))`

No.

### `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), _237, _238)`

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#ready'), [])`

### `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), _237, _238)`

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#pending'), [])`

### `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), _237, _238)`

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#marketing'), [])`

### `odrl_case(F9, _240, H9, _242)`

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#ready'), [])`
- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#pending'), [])`
- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#marketing'), [])`

### `odrl_blocked(iri('https://example.org/research-snapshot#evaluation'))`

No.

### `odrl_void_policy(iri('https://example.org/research-snapshot#evaluation'), _243)`

No answers.

### `odrl_conflict(iri('https://example.org/research-snapshot#evaluation'), K9, L9, M9, L9, N9)`

No answers.

### `odrl_uncertain(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'))`

No.

### `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), O9, P9, Q9)`

- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

### `odrl_failed(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'))`

No.

### `odrl_rule_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), _251, 'unmet', _252, _253)`

No answers.

### `odrl_unmet_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), _254)`

No answers.

### `odrl_unknown(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'))`

No.

### `odrl_rule_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), _255, 'unknown', _256, _257)`

No answers.

### `odrl_unknown_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), _258, _259)`

No answers.

### `odrl_uncertain(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'))`

Yes.

### `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), A10, B10, C10)`

- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

### `odrl_unknown(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'))`

Yes.

### `odrl_rule_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), _263, 'unknown', _264, _265)`

No answers.

### `odrl_unknown_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), _266, _267)`

- `odrl_unknown_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence'))`

### `odrl_uncertain(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'))`

No.

### `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), I10, J10, K10)`

- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

### `odrl_failed(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'))`

Yes.

### `odrl_rule_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), _271, 'unmet', _272, _273)`

- `odrl_rule_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#scope'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#UnsatisfiedLogicalConstraint'), iri('http://www.w3.org/ns/odrl/2/and'))`

### `odrl_unmet_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), _274)`

No answers.

### `odrl_retained_kind(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), 'permission')`

Yes.

### `odrl_retained(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), _275, _276, 'permission')`

- `odrl_retained(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

### `odrl_retained_kind(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), 'prohibition')`

No.

### `odrl_retained(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), _277, _278, 'prohibition')`

No answers.

### `odrl_retained_kind(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), 'permission')`

No.

### `odrl_retained(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), _279, _280, 'permission')`

No answers.

### `odrl_retained_kind(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), 'prohibition')`

No.

### `odrl_retained(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), _281, _282, 'prohibition')`

No answers.

### `odrl_choices(X10, Y10, [])`

- `odrl_choices(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), [])`
- `odrl_choices(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), [])`
- `odrl_choices(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), [])`

### `odrl_choices(Z10, A11, [B11, ...C11])`

No answers.

### `odrl_applies(D11, E11, F11, G11, 'permission')`

- `odrl_applies(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

### `odrl_candidate(H11, I11, J11, K11, L11)`

- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

### `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#scope'), 'logical')`

Yes.

### `odrl_count([iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')], M11)`

- `odrl_count([iri('https://example.org/research-snapshot#research'), iri('https://example.org/research-snapshot#contactData')], 2)`

### `odrl_count([iri('https://example.org/research-snapshot#contactData')], N11)`

- `odrl_count([iri('https://example.org/research-snapshot#contactData')], 1)`

### `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), 'met', _300)`

- `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

### `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), 'met', _300)`

- `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

### `odrl_count([iri('https://example.org/research-snapshot#contactData'), iri('https://example.org/research-snapshot#research')], P11)`

- `odrl_count([iri('https://example.org/research-snapshot#contactData'), iri('https://example.org/research-snapshot#research')], 2)`

### `odrl_count([iri('https://example.org/research-snapshot#research')], Q11)`

- `odrl_count([iri('https://example.org/research-snapshot#research')], 1)`

### `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), 'unknown', _303)`

No answers.

### `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), 'unknown', _303)`

No answers.

### `odrl_group_status(2, 2, 2, 2, S11, T11)`

- `odrl_group_status(2, 2, 2, 2, 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

### `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), 'met', _300)`

- `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

### `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), 'met', _300)`

- `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

### `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), 'unknown', _303)`

No answers.

### `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), 'unknown', _303)`

No answers.

### `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), 'met', _300)`

No answers.

### `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), 'met', _300)`

- `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

### `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), 'unknown', _303)`

No answers.

### `odrl_condition(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), 'unknown', _303)`

No answers.

### `odrl_group_status(1, 1, 2, 2, S11, T11)`

- `odrl_group_status(1, 1, 2, 2, 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#UnsatisfiedLogicalConstraint'))`

### `odrl_condition(U11, V11, iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#scope'), W11, X11)`

No answers.

### `odrl_observation(Y11, Z11, A12, B12, [])`

No answers.

### `odrl_observation(C12, D12, E12, F12, [G12, H12, ...I12])`

No answers.

### `odrl_observation(J12, K12, L12, M12, [N12])`

- `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), [iri('https://w3id.org/dpv#AcademicResearch')])`
- `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), [iri('https://w3id.org/dpv/pd#EmailAddressWork')])`
- `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), [iri('https://w3id.org/dpv#AcademicResearch')])`
- `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), [iri('https://w3id.org/dpv/pd#EmailAddressWork')])`
- `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'), [iri('https://w3id.org/dpv#Marketing')])`
- `odrl_observation(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'), [iri('https://w3id.org/dpv/pd#EmailAddressWork')])`

### `odrl_scalar(iri('https://w3id.org/dpv#AcademicResearch'), _326, _327)`

- `odrl_scalar(iri('https://w3id.org/dpv#AcademicResearch'), 'iri', 'https://w3id.org/dpv#AcademicResearch')`

### `odrl_scalar(iri('https://w3id.org/dpv/pd#EmailAddressWork'), _326, _327)`

- `odrl_scalar(iri('https://w3id.org/dpv/pd#EmailAddressWork'), 'iri', 'https://w3id.org/dpv/pd#EmailAddressWork')`

### `odrl_scalar(iri('https://w3id.org/dpv#Marketing'), _326, _327)`

- `odrl_scalar(iri('https://w3id.org/dpv#Marketing'), 'iri', 'https://w3id.org/dpv#Marketing')`

### `odrl_scalar(iri('https://w3id.org/dpv#AcademicResearch'), Q12, R12)`

- `odrl_scalar(iri('https://w3id.org/dpv#AcademicResearch'), 'iri', 'https://w3id.org/dpv#AcademicResearch')`

### `odrl_scalar(iri('https://w3id.org/dpv/pd#EmailAddressWork'), Q12, R12)`

- `odrl_scalar(iri('https://w3id.org/dpv/pd#EmailAddressWork'), 'iri', 'https://w3id.org/dpv/pd#EmailAddressWork')`

### `odrl_scalar(iri('https://w3id.org/dpv#Marketing'), Q12, R12)`

- `odrl_scalar(iri('https://w3id.org/dpv#Marketing'), 'iri', 'https://w3id.org/dpv#Marketing')`

### `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), 'iri', S12)`

- `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), 'iri', 'https://w3id.org/dpv#ResearchAndDevelopment')`

### `odrl_compare(iri('https://eyereasoner.github.io/eyemind/odrl#withinCategory'), 'iri', 'https://w3id.org/dpv#AcademicResearch', 'https://w3id.org/dpv#ResearchAndDevelopment')`

Yes.

### dpv:within(<https://w3id.org/dpv#AcademicResearch>, <https://w3id.org/dpv#ResearchAndDevelopment>)

Yes.

### dpv:broader(<https://w3id.org/dpv#AcademicResearch>, <https://w3id.org/dpv#ResearchAndDevelopment>)

Yes.

### `odrl_scalar(iri('https://w3id.org/dpv/pd#Contact'), 'iri', S12)`

- `odrl_scalar(iri('https://w3id.org/dpv/pd#Contact'), 'iri', 'https://w3id.org/dpv/pd#Contact')`

### `odrl_compare(iri('https://eyereasoner.github.io/eyemind/odrl#withinCategory'), 'iri', 'https://w3id.org/dpv/pd#EmailAddressWork', 'https://w3id.org/dpv/pd#Contact')`

Yes.

### dpv:within(<https://w3id.org/dpv/pd#EmailAddressWork>, <https://w3id.org/dpv/pd#Contact>)

Yes.

### dpv:broader(<https://w3id.org/dpv/pd#EmailAddressWork>, <https://w3id.org/dpv/pd#Contact>)

Yes.

### `odrl_compare(iri('https://eyereasoner.github.io/eyemind/odrl#withinCategory'), 'iri', 'https://w3id.org/dpv#Marketing', 'https://w3id.org/dpv#ResearchAndDevelopment')`

No.

### dpv:within(<https://w3id.org/dpv#Marketing>, <https://w3id.org/dpv#ResearchAndDevelopment>)

No.

### dpv:broader(<https://w3id.org/dpv#Marketing>, <https://w3id.org/dpv#ResearchAndDevelopment>)

No.

### `odrl_atomic(T12, U12, V12, W12)`

- `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'))`
- `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'))`
- `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'))`
- `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'))`
- `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#research'))`
- `odrl_atomic(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#contactData'))`

### `odrl_case(iri('https://example.org/research-snapshot#evaluation'), X12, iri('https://example.org/research-snapshot#ready'), Y12)`

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#ready'), [])`

### `odrl_observed(iri('https://example.org/research-snapshot#researchState'), iri('https://w3id.org/dpv#hasPurpose'), [], Z12)`

- `odrl_observed(iri('https://example.org/research-snapshot#researchState'), iri('https://w3id.org/dpv#hasPurpose'), [], iri('https://w3id.org/dpv#AcademicResearch'))`

### `odrl_member(chosen(iri('https://w3id.org/dpv#hasPurpose'), iri('https://w3id.org/dpv#AcademicResearch'), _338), [])`

No answers.

### `odrl_member(chosen(iri('https://w3id.org/dpv#hasPurpose'), B13, C13), [])`

No answers.

### `odrl_observed(iri('https://example.org/research-snapshot#researchState'), iri('https://w3id.org/dpv#hasPersonalData'), [], Z12)`

- `odrl_observed(iri('https://example.org/research-snapshot#researchState'), iri('https://w3id.org/dpv#hasPersonalData'), [], iri('https://w3id.org/dpv/pd#EmailAddressWork'))`

### `odrl_member(chosen(iri('https://w3id.org/dpv#hasPersonalData'), iri('https://w3id.org/dpv/pd#EmailAddressWork'), _341), [])`

No answers.

### `odrl_member(chosen(iri('https://w3id.org/dpv#hasPersonalData'), E13, F13), [])`

No answers.

### `odrl_case(iri('https://example.org/research-snapshot#evaluation'), X12, iri('https://example.org/research-snapshot#pending'), Y12)`

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#pending'), [])`

### `odrl_case(iri('https://example.org/research-snapshot#evaluation'), X12, iri('https://example.org/research-snapshot#marketing'), Y12)`

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#marketing'), [])`

### `odrl_observed(iri('https://example.org/research-snapshot#marketingState'), iri('https://w3id.org/dpv#hasPurpose'), [], Z12)`

- `odrl_observed(iri('https://example.org/research-snapshot#marketingState'), iri('https://w3id.org/dpv#hasPurpose'), [], iri('https://w3id.org/dpv#Marketing'))`

### `odrl_member(chosen(iri('https://w3id.org/dpv#hasPurpose'), iri('https://w3id.org/dpv#Marketing'), _344), [])`

No answers.

### `odrl_observed(iri('https://example.org/research-snapshot#marketingState'), iri('https://w3id.org/dpv#hasPersonalData'), [], Z12)`

- `odrl_observed(iri('https://example.org/research-snapshot#marketingState'), iri('https://w3id.org/dpv#hasPersonalData'), [], iri('https://w3id.org/dpv/pd#EmailAddressWork'))`

### `odrl_node(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#scope'), 'constraint')`

No.

### dpv:broader(?H13, ?I13)

- dpv:broader(<https://w3id.org/dpv#AcademicResearch>, <https://w3id.org/dpv#ResearchAndDevelopment>)
- dpv:broader(<https://w3id.org/dpv/pd#EmailAddressWork>, <https://w3id.org/dpv/pd#EmailAddress>)
- dpv:broader(<https://w3id.org/dpv/pd#EmailAddress>, <https://w3id.org/dpv/pd#Contact>)
- dpv:broader(<https://w3id.org/dpv/pd#EmailAddressWork>, <https://w3id.org/dpv/pd#Contact>)

### dpv:broader(<https://w3id.org/dpv#ResearchAndDevelopment>, ?J13)

No answers.

### dpv:broader(<https://w3id.org/dpv/pd#EmailAddress>, ?J13)

- dpv:broader(<https://w3id.org/dpv/pd#EmailAddress>, <https://w3id.org/dpv/pd#Contact>)

### dpv:broader(<https://w3id.org/dpv/pd#Contact>, ?J13)

No answers.

### `odrl_required_duty(K13, L13, M13, N13)`

- `odrl_required_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'))`
- `odrl_required_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'))`
- `odrl_required_duty(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#researchUse'), iri('https://example.org/research-snapshot#credit'))`

### `odrl_case(iri('https://example.org/research-snapshot#evaluation'), O13, iri('https://example.org/research-snapshot#ready'), _353)`

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#ready'), [])`

### `odrl_case(iri('https://example.org/research-snapshot#evaluation'), O13, iri('https://example.org/research-snapshot#pending'), _353)`

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#pending'), [])`

### `odrl_case(iri('https://example.org/research-snapshot#evaluation'), O13, iri('https://example.org/research-snapshot#marketing'), _353)`

- `odrl_case(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#marketing'), [])`

### `odrl_candidate(Q13, R13, S13, T13, 'permission')`

- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`
- `odrl_candidate(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://example.org/research-snapshot#agreement1'), iri('https://example.org/research-snapshot#researchUse'), 'permission')`

### `odrl_void_policy(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#agreement1'))`

No.

### `odrl_conflict(iri('https://example.org/research-snapshot#evaluation'), U13, iri('https://example.org/research-snapshot#agreement1'), V13, iri('https://example.org/research-snapshot#agreement1'), W13)`

No answers.

### `odrl_policy_strategy(iri('https://example.org/research-snapshot#agreement1'), iri('http://www.w3.org/ns/odrl/2/perm'))`

No.

### `odrl_has(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), 'prohibition')`

No.

### `odrl_applies(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://example.org/research-snapshot#agreement1'), _361, 'prohibition')`

No answers.

### `odrl_applies(Y13, Z13, A14, B14, 'prohibition')`

No answers.

### `odrl_result(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), C14)`

- `odrl_result(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#ready'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### `odrl_result(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), C14)`

- `odrl_result(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#pending'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`

### `odrl_result(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), C14)`

- `odrl_result(iri('https://example.org/research-snapshot#evaluation'), iri('https://example.org/research-snapshot#marketing'), iri('https://eyereasoner.github.io/eyemind/odrl#NotApplicable'))`

### `rdf(D14, iri('https://eyereasoner.github.io/eyemind/odrl#decision'), E14)`

- `rdf(iri('https://example.org/research-snapshot#ready'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `rdf(iri('https://example.org/research-snapshot#pending'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`
- `rdf(iri('https://example.org/research-snapshot#marketing'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#NotApplicable'))`

### md:value([allowed], ?F14)

- md:value([allowed], [allowed])

### md:made([allowed], ?G14)

- md:made([allowed], [allowed])

### md:value([undetermined], ?F14)

- md:value([undetermined], [undetermined])

### md:made([undetermined], ?H14)

- md:made([undetermined], [undetermined])

### md:value([not applicable], ?F14)

- md:value([not applicable], [not applicable])

### md:made([not applicable], ?I14)

- md:made([not applicable], [not applicable])

### question 2(?J14, ?K14)

- question 2([pending], [credit])

### bring(?L14, ?M14)

- bring([pending], [credit])

### decision(?N14, [undetermined])

- decision([pending], [undetermined])

### open([pending], ?O14)

- open([pending], `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`)

### reason(`skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`, [missing evidence])

Yes.

### duty(`skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`, ?P14)

- duty(`skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`, [credit])

### `rdf(Q14, iri('https://eyereasoner.github.io/eyemind/odrl#uncertainty'), R14)`

- `rdf(iri('https://example.org/research-snapshot#pending'), iri('https://eyereasoner.github.io/eyemind/odrl#uncertainty'), skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')]))`

### md:value(`skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`, ?S14)

- md:value(`skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`, `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`)

### md:made(`skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`, ?T14)

- md:made(`skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`, `skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`)

### `rdf(U14, iri('https://eyereasoner.github.io/eyemind/odrl#reason'), V14)`

- `rdf(skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')]), iri('https://eyereasoner.github.io/eyemind/odrl#reason'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence'))`

### md:resource(`skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')])`)

Yes.

### md:value([missing evidence], ?W14)

- md:value([missing evidence], [missing evidence])

### md:made([missing evidence], ?X14)

- md:made([missing evidence], [missing evidence])

### `rdf(Y14, iri('https://eyereasoner.github.io/eyemind/odrl#duty'), Z14)`

- `rdf(skolem(573, 'Issue', [iri('https://example.org/research-snapshot#pending'), iri('https://example.org/research-snapshot#credit'), iri('https://example.org/research-snapshot#researchUse'), iri('https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence')]), iri('https://eyereasoner.github.io/eyemind/odrl#duty'), iri('https://example.org/research-snapshot#credit'))`

### md:value([credit], ?A15)

- md:value([credit], [credit])

### md:made([credit], ?B15)

- md:made([credit], [credit])

### question 3(?C15, ?D15)

- question 3([marketing], [scope])

### outside(?E15, ?F15)

- outside([marketing], [scope])

### decision(?G15, [not applicable])

- decision([marketing], [not applicable])

### unmet([marketing], ?H15)

- unmet([marketing], [scope])

### `rdf(I15, iri('https://eyereasoner.github.io/eyemind/odrl#unmetConstraint'), J15)`

- `rdf(iri('https://example.org/research-snapshot#marketing'), iri('https://eyereasoner.github.io/eyemind/odrl#unmetConstraint'), iri('https://example.org/research-snapshot#scope'))`

### md:value([scope], ?K15)

- md:value([scope], [scope])

### md:made([scope], ?L15)

- md:made([scope], [scope])

### check 1 holds(?M15)

- check 1 holds([ready])

### bring([ready], ?N15)

No answers.

### md:count("\[\]", ?O15)

- md:count("\[\]", 0)

### outside([ready], ?P15)

No answers.

### md:compare(eq, md:native(`add(0, 0)`, \[0, 0\]), 0)

Yes.

### md:eval(md:native(`add(0, 0)`, \[0, 0\]), ?Q15)

- md:eval(md:native(`add(0, 0)`, \[0, 0\]), 0)

### md:all\_native(\[0, 0\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:order(0, 0, ?R15)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?S15)

- md:srl\_compare(0, 0, "=")

### md:count(\[[ready]\], ?T15)

- md:count(\[[ready]\], 1)

### md:count(\[\[[pending], [credit]\]\], ?U15)

- md:count(\[\[[pending], [credit]\]\], 1)

### md:count(\[\[[marketing], [scope]\]\], ?V15)

- md:count(\[\[[marketing], [scope]\]\], 1)

### md:count(\[[marketing], [pending], [ready]\], ?W15)

- md:count(\[[marketing], [pending], [ready]\], 3)

### md:compare(eq, md:native(`add(add(1, 1), 1)`, \[1, 1, 1\]), 3)

Yes.

### md:eval(md:native(`add(add(1, 1), 1)`, \[1, 1, 1\]), ?X15)

- md:eval(md:native(`add(add(1, 1), 1)`, \[1, 1, 1\]), 3)

### md:all\_native(\[1, 1, 1\])

Yes.

### md:all\_native(\[1\])

Yes.

### md:order(3, 3, ?Y15)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?Z15)

- md:srl\_compare(3, 3, "=")

### check 1 fails(?A16)

No answers.

### check 1 holds([ready])

Yes.

### check 2 holds(?B16, ?C16)

- check 2 holds([pending], [credit])

### unmet([pending], ?D16)

No answers.

### md:compare(eq, 0, 0)

Yes.

### check 2 fails(?E16, ?F16)

No answers.

### check 2 holds([pending], [credit])

Yes.

### go([ready])

Yes.

### bring([pending], [credit])

Yes.

### outside([marketing], [scope])

Yes.

[ready]: https://example.org/research-snapshot#ready
[pending]: https://example.org/research-snapshot#pending
[credit]: https://example.org/research-snapshot#credit
[marketing]: https://example.org/research-snapshot#marketing
[scope]: https://example.org/research-snapshot#scope
[allowed]: https://eyereasoner.github.io/eyemind/odrl#Allowed
[Request]: https://eyereasoner.github.io/eyemind/odrl#Request
[decision]: https://eyereasoner.github.io/eyemind/odrl#decision
[undetermined]: https://eyereasoner.github.io/eyemind/odrl#Undetermined
[missing evidence]: https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence
[not applicable]: https://eyereasoner.github.io/eyemind/odrl#NotApplicable
[unmet constraint]: https://eyereasoner.github.io/eyemind/odrl#unmetConstraint
[uncertainty]: https://eyereasoner.github.io/eyemind/odrl#uncertainty
[duty]: https://eyereasoner.github.io/eyemind/odrl#duty
[reason]: https://eyereasoner.github.io/eyemind/odrl#reason
