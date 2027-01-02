# Proof in Logic Markdown

## Answers

### decided(?request, ?decision)

- decided([thesis], [allowed])
- decided([sponsored], [allowed])
- decided([mailing], [prohibited])

### ask(?request, ?purpose, ?decision)

- ask([survey], [commercial research], [allowed])
- ask([survey], [direct marketing], [prohibited])

## Check results

### ask(?request, ?purpose, ?decision)

- [x] ask([survey], [commercial research], [allowed])
- [x] ask([survey], [direct marketing], [prohibited])

### decided(?request, ?decision)

- [x] decided([thesis], [allowed])
- [x] decided([sponsored], [allowed])
- [x] decided([mailing], [prohibited])

## Steps

### question 1([thesis], [allowed])

Clause 4, line 35:

?request = [thesis], ?decision = [allowed]

- decided([thesis], [allowed])

### decided([thesis], [allowed])

Clause 1, line 17:

?request = [thesis], ?decision = [allowed]

- request([thesis])
- decision([thesis], [allowed])
- [allowed] \!= [undetermined]

### request([thesis])

Clause 246, line 11:

`S` = [thesis]

- [thesis] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Request]
- md:resource([thesis])

### decision([thesis], [allowed])

Clause 245, line 10:

`S` = [thesis], `O` = [allowed], `V` = [allowed]

- [thesis] [decision] [allowed]
- md:resource([thesis])
- md:value([allowed], [allowed])

### [thesis] [decision] [allowed]

Clause 577:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `Status` = [allowed]

- `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_resource(iri('https://example.org/unclear-purpose#thesis'))`

### `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

Clause 562:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [thesis], `Status` = [allowed]

- `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- not `odrl_open(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'))`

### `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

Clause 560:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [thesis], `Status` = [allowed], `Q` = [thesis], `_0` = "\[\]"

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#thesis'), [])`
- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#thesis'), [])`

Clause 495:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis]

- `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), [])`

### `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), [])`

Clause 488:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `P` = ?A, `N` = ?B, `Values` = ?C, `S` = ?D, `Choices` = "\[\]"

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), 'request')`
- `findall_sorted(choice(A, B, C), and(odrl_alternatives(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), D, A, B), odrl_tested(iri('https://example.org/unclear-purpose#evaluation'), A), odrl_one_of(B, C)), [])`

### `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), 'request')`

Clause 343:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis]

- `odrl_evaluation(iri('https://example.org/unclear-purpose#evaluation'))`
- <https://example.org/unclear-purpose#evaluation> <https://eyereasoner.github.io/eyemind/odrl#request> [thesis]

### `odrl_evaluation(iri('https://example.org/unclear-purpose#evaluation'))`

Clause 340:

`E` = <https://example.org/unclear-purpose#evaluation>

- <https://example.org/unclear-purpose#evaluation> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://eyereasoner.github.io/eyemind/odrl#Evaluation>

### `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

Clause 557:

`E` = <https://example.org/unclear-purpose#evaluation>, `_0` = [thesis], `Q` = [thesis], `_1` = "\[\]"

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#thesis'), [])`
- not `odrl_blocked(iri('https://example.org/unclear-purpose#evaluation'))`
- not `odrl_uncertain(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'))`
- `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), 'permission')`
- `or(odrl_input(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), 'prohibition')))`

### `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), 'permission')`

Clause 550:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `K` = permission, `_0` = <https://example.org/unclear-purpose#policy>, `_1` = <https://example.org/unclear-purpose#research>

- `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

### `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

Clause 548:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>

- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- not `odrl_void_policy(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'))`
- `or(odrl_policy_strategy(iri('https://example.org/unclear-purpose#policy'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_has(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), 'prohibition')))`

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

Clause 541:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- not `odrl_failed(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'))`
- not `odrl_unknown(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'))`

### `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

Clause 515:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission, `A` = [thesis], `Q` = [thesis], `_0` = "\[\]", `Who` = <https://example.org/unclear-purpose#partner>, `Act` = <http://www.w3.org/ns/odrl/2/use>, `Target` = <https://example.org/unclear-purpose#dataset>

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#thesis'), [])`
- not `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- [thesis] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- [thesis] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>
- [thesis] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

### `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

Clause 344:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), 'policy')`
- <https://example.org/unclear-purpose#policy> <http://www.w3.org/ns/odrl/2/permission> <https://example.org/unclear-purpose#research>

### `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), 'policy')`

Clause 342:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>

- `odrl_evaluation(iri('https://example.org/unclear-purpose#evaluation'))`
- <https://example.org/unclear-purpose#evaluation> <https://eyereasoner.github.io/eyemind/odrl#policy> <https://example.org/unclear-purpose#policy>

### `or(odrl_policy_strategy(iri('https://example.org/unclear-purpose#policy'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_has(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), 'prohibition')))`

By its parts:

- `not(odrl_has(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), 'prohibition'))`

### `or(odrl_input(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), 'prohibition')))`

By its parts:

- `not(odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), 'prohibition'))`

### question 1([sponsored], [allowed])

Clause 4, line 35:

?request = [sponsored], ?decision = [allowed]

- decided([sponsored], [allowed])

### decided([sponsored], [allowed])

Clause 1, line 17:

?request = [sponsored], ?decision = [allowed]

- request([sponsored])
- decision([sponsored], [allowed])
- [allowed] \!= [undetermined]

### request([sponsored])

Clause 246, line 11:

`S` = [sponsored]

- [sponsored] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Request]
- md:resource([sponsored])

### decision([sponsored], [allowed])

Clause 245, line 10:

`S` = [sponsored], `O` = [allowed], `V` = [allowed]

- [sponsored] [decision] [allowed]
- md:resource([sponsored])
- md:value([allowed], [allowed])

### [sponsored] [decision] [allowed]

Clause 577:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [sponsored], `Status` = [allowed]

- `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_resource(iri('https://example.org/unclear-purpose#sponsored'))`

### `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

Clause 562:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [sponsored], `Status` = [allowed]

- `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- not `odrl_open(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'))`

### `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

Clause 560:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [sponsored], `Status` = [allowed], `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`, `_0` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))`\]

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`
- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`

Clause 496:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [sponsored], `Choice` = `choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])`, `More` = "\[\]", `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))`\]

- `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), [choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])])`
- not `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`
- `odrl_pick([choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])], [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`

### `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), [choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])])`

Clause 488:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [sponsored], `P` = ?A, `N` = ?B, `Values` = ?C, `S` = ?D, `Choices` = \[`choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])`\]

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), 'request')`
- `findall_sorted(choice(A, B, C), and(odrl_alternatives(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), D, A, B), odrl_tested(iri('https://example.org/unclear-purpose#evaluation'), A), odrl_one_of(B, C)), [choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])])`

### `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), 'request')`

Clause 343:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [sponsored]

- `odrl_evaluation(iri('https://example.org/unclear-purpose#evaluation'))`
- <https://example.org/unclear-purpose#evaluation> <https://eyereasoner.github.io/eyemind/odrl#request> [sponsored]

### `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

Clause 557:

`E` = <https://example.org/unclear-purpose#evaluation>, `_0` = [sponsored], `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`, `_1` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))`\]

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`
- not `odrl_blocked(iri('https://example.org/unclear-purpose#evaluation'))`
- not `odrl_uncertain(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]))`
- `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), 'permission')`
- `or(odrl_input(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), 'prohibition')))`

### `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), 'permission')`

Clause 550:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`, `K` = permission, `_0` = <https://example.org/unclear-purpose#policy>, `_1` = <https://example.org/unclear-purpose#research>

- `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

### `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

Clause 548:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>

- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- not `odrl_void_policy(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'))`
- `or(odrl_policy_strategy(iri('https://example.org/unclear-purpose#policy'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_has(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), 'prohibition')))`

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

Clause 541:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- not `odrl_failed(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'))`
- not `odrl_unknown(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'))`

### `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

Clause 515:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission, `A` = [sponsored], `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`, `_0` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))`\], `Who` = <https://example.org/unclear-purpose#partner>, `Act` = <http://www.w3.org/ns/odrl/2/use>, `Target` = <https://example.org/unclear-purpose#dataset>

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`
- not `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- [sponsored] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- [sponsored] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>
- [sponsored] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

### `or(odrl_policy_strategy(iri('https://example.org/unclear-purpose#policy'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_has(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), 'prohibition')))`

By its parts:

- `not(odrl_has(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), 'prohibition'))`

### `or(odrl_input(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), 'prohibition')))`

By its parts:

- `not(odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), 'prohibition'))`

### question 1([mailing], [prohibited])

Clause 4, line 35:

?request = [mailing], ?decision = [prohibited]

- decided([mailing], [prohibited])

### decided([mailing], [prohibited])

Clause 1, line 17:

?request = [mailing], ?decision = [prohibited]

- request([mailing])
- decision([mailing], [prohibited])
- [prohibited] \!= [undetermined]

### request([mailing])

Clause 246, line 11:

`S` = [mailing]

- [mailing] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Request]
- md:resource([mailing])

### decision([mailing], [prohibited])

Clause 245, line 10:

`S` = [mailing], `O` = [prohibited], `V` = [prohibited]

- [mailing] [decision] [prohibited]
- md:resource([mailing])
- md:value([prohibited], [prohibited])

### [mailing] [decision] [prohibited]

Clause 577:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [mailing], `Status` = [prohibited]

- `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`
- `odrl_resource(iri('https://example.org/unclear-purpose#mailing'))`

### `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

Clause 562:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [mailing], `Status` = [prohibited]

- `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`
- not `odrl_open(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'))`

### `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

Clause 560:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [mailing], `Status` = [prohibited], `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `_0` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))`\]

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`

Clause 496:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [mailing], `Choice` = `choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])`, `More` = "\[\]", `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))`\]

- `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), [choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])])`
- not `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`
- `odrl_pick([choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])], [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`

### `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), [choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])])`

Clause 488:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [mailing], `P` = ?A, `N` = ?B, `Values` = ?C, `S` = ?D, `Choices` = \[`choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])`\]

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), 'request')`
- `findall_sorted(choice(A, B, C), and(odrl_alternatives(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), D, A, B), odrl_tested(iri('https://example.org/unclear-purpose#evaluation'), A), odrl_one_of(B, C)), [choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])])`

### `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), 'request')`

Clause 343:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [mailing]

- `odrl_evaluation(iri('https://example.org/unclear-purpose#evaluation'))`
- <https://example.org/unclear-purpose#evaluation> <https://eyereasoner.github.io/eyemind/odrl#request> [mailing]

### `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

Clause 558:

`E` = <https://example.org/unclear-purpose#evaluation>, `_0` = [mailing], `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `_1` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))`\]

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- not `odrl_blocked(iri('https://example.org/unclear-purpose#evaluation'))`
- not `odrl_uncertain(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]))`
- `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), 'prohibition')`
- `or(odrl_input(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/prohibit')), not(odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), 'permission')))`

### `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), 'prohibition')`

Clause 550:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `K` = prohibition, `_0` = <https://example.org/unclear-purpose#policy>, `_1` = <https://example.org/unclear-purpose#noMarketing>

- `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

Clause 549:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>

- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- not `odrl_void_policy(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'))`
- `or(odrl_policy_strategy(iri('https://example.org/unclear-purpose#policy'), iri('http://www.w3.org/ns/odrl/2/prohibit')), not(odrl_has(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), 'permission')))`

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

Clause 541:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>, `K` = prohibition

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- not `odrl_failed(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'))`
- not `odrl_unknown(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'))`

### `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

Clause 515:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>, `K` = prohibition, `A` = [mailing], `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `_0` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))`\], `Who` = <https://example.org/unclear-purpose#partner>, `Act` = <http://www.w3.org/ns/odrl/2/use>, `Target` = <https://example.org/unclear-purpose#dataset>

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- not `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- [mailing] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- [mailing] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>
- [mailing] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

### `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

Clause 345:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), 'policy')`
- <https://example.org/unclear-purpose#policy> <http://www.w3.org/ns/odrl/2/prohibition> <https://example.org/unclear-purpose#noMarketing>

### `or(odrl_policy_strategy(iri('https://example.org/unclear-purpose#policy'), iri('http://www.w3.org/ns/odrl/2/prohibit')), not(odrl_has(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), 'permission')))`

By its parts:

- `odrl_policy_strategy(iri('https://example.org/unclear-purpose#policy'), iri('http://www.w3.org/ns/odrl/2/prohibit'))`

### `or(odrl_input(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/prohibit')), not(odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), 'permission')))`

By its parts:

- `odrl_input(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/prohibit'))`

### request([survey])

Clause 246, line 11:

`S` = [survey]

- [survey] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Request]
- md:resource([survey])

### decision(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`, [allowed])

Clause 245, line 10:

`S` = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`, `O` = [allowed], `V` = [allowed]

- `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])` [decision] [allowed]
- md:resource(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`)
- md:value([allowed], [allowed])

### `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])` [decision] [allowed]

Clause 591:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [survey], `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))`\], `Status` = [allowed], `Case` = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`

- `odrl_open(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'))`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### `odrl_open(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'))`

Clause 561:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [survey], `Status` = [allowed], `Other` = [prohibited]

- `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`
- [prohibited] \!= [allowed]

### `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

Clause 560:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [survey], `Status` = [allowed], `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `_0` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))`\]

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`

Clause 496:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [survey], `Choice` = `choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])`, `More` = "\[\]", `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))`\]

- `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), [choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])])`
- not `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`
- `odrl_pick([choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])], [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`

### `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), [choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])])`

Clause 488:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [survey], `P` = ?A, `N` = ?B, `Values` = ?C, `S` = ?D, `Choices` = \[`choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])`\]

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), 'request')`
- `findall_sorted(choice(A, B, C), and(odrl_alternatives(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), D, A, B), odrl_tested(iri('https://example.org/unclear-purpose#evaluation'), A), odrl_one_of(B, C)), [choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])])`

### `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), 'request')`

Clause 343:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [survey]

- `odrl_evaluation(iri('https://example.org/unclear-purpose#evaluation'))`
- <https://example.org/unclear-purpose#evaluation> <https://eyereasoner.github.io/eyemind/odrl#request> [survey]

### `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

Clause 557:

`E` = <https://example.org/unclear-purpose#evaluation>, `_0` = [survey], `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `_1` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))`\]

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- not `odrl_blocked(iri('https://example.org/unclear-purpose#evaluation'))`
- not `odrl_uncertain(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]))`
- `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), 'permission')`
- `or(odrl_input(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), 'prohibition')))`

### `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), 'permission')`

Clause 550:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `K` = permission, `_0` = <https://example.org/unclear-purpose#policy>, `_1` = <https://example.org/unclear-purpose#research>

- `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

### `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

Clause 548:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>

- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- not `odrl_void_policy(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'))`
- `or(odrl_policy_strategy(iri('https://example.org/unclear-purpose#policy'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_has(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), 'prohibition')))`

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

Clause 541:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- not `odrl_failed(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'))`
- not `odrl_unknown(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'))`

### `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

Clause 515:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission, `A` = [survey], `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `_0` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))`\], `Who` = <https://example.org/unclear-purpose#partner>, `Act` = <http://www.w3.org/ns/odrl/2/use>, `Target` = <https://example.org/unclear-purpose#dataset>

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- not `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- [survey] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- [survey] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>
- [survey] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

### `or(odrl_policy_strategy(iri('https://example.org/unclear-purpose#policy'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_has(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), 'prohibition')))`

By its parts:

- `not(odrl_has(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), 'prohibition'))`

### `or(odrl_input(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), 'prohibition')))`

By its parts:

- `not(odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), 'prohibition'))`

### `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

Clause 560:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [survey], `Status` = [prohibited], `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `_0` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))`\]

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`

Clause 496:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [survey], `Choice` = `choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])`, `More` = "\[\]", `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))`\]

- `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), [choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])])`
- not `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`
- `odrl_pick([choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])], [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`

### `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

Clause 558:

`E` = <https://example.org/unclear-purpose#evaluation>, `_0` = [survey], `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `_1` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))`\]

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- not `odrl_blocked(iri('https://example.org/unclear-purpose#evaluation'))`
- not `odrl_uncertain(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]))`
- `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), 'prohibition')`
- `or(odrl_input(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/prohibit')), not(odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), 'permission')))`

### `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), 'prohibition')`

Clause 550:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `K` = prohibition, `_0` = <https://example.org/unclear-purpose#policy>, `_1` = <https://example.org/unclear-purpose#noMarketing>

- `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

Clause 549:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>

- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- not `odrl_void_policy(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'))`
- `or(odrl_policy_strategy(iri('https://example.org/unclear-purpose#policy'), iri('http://www.w3.org/ns/odrl/2/prohibit')), not(odrl_has(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), 'permission')))`

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

Clause 541:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>, `K` = prohibition

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- not `odrl_failed(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'))`
- not `odrl_unknown(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'))`

### `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

Clause 515:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>, `K` = prohibition, `A` = [survey], `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `_0` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))`\], `Who` = <https://example.org/unclear-purpose#partner>, `Act` = <http://www.w3.org/ns/odrl/2/use>, `Target` = <https://example.org/unclear-purpose#dataset>

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- not `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- [survey] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- [survey] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>
- [survey] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

### `or(odrl_policy_strategy(iri('https://example.org/unclear-purpose#policy'), iri('http://www.w3.org/ns/odrl/2/prohibit')), not(odrl_has(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), 'permission')))`

By its parts:

- `odrl_policy_strategy(iri('https://example.org/unclear-purpose#policy'), iri('http://www.w3.org/ns/odrl/2/prohibit'))`

### `or(odrl_input(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/prohibit')), not(odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), 'permission')))`

By its parts:

- `odrl_input(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/prohibit'))`

### decision(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`, [prohibited])

Clause 245, line 10:

`S` = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`, `O` = [prohibited], `V` = [prohibited]

- `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])` [decision] [prohibited]
- md:resource(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`)
- md:value([prohibited], [prohibited])

### `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])` [decision] [prohibited]

Clause 591:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [survey], `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))`\], `Status` = [prohibited], `Case` = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`

- `odrl_open(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'))`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### decision([survey], [undetermined])

Clause 245, line 10:

`S` = [survey], `O` = [undetermined], `V` = [undetermined]

- [survey] [decision] [undetermined]
- md:resource([survey])
- md:value([undetermined], [undetermined])

### [survey] [decision] [undetermined]

Clause 577:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [survey], `Status` = [undetermined]

- `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`
- `odrl_resource(iri('https://example.org/unclear-purpose#survey'))`

### `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`

Clause 563:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [survey]

- `odrl_open(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'))`

### <https://example.org/unclear-purpose#evaluation> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://eyereasoner.github.io/eyemind/odrl#EvaluationReport>

Clause 572:

`E` = <https://example.org/unclear-purpose#evaluation>

- `odrl_evaluation(iri('https://example.org/unclear-purpose#evaluation'))`

### <https://example.org/unclear-purpose#evaluation> <https://eyereasoner.github.io/eyemind/odrl#policy> <https://example.org/unclear-purpose#policy>

Clause 573:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>

- `odrl_evaluation(iri('https://example.org/unclear-purpose#evaluation'))`
- <https://example.org/unclear-purpose#evaluation> <https://eyereasoner.github.io/eyemind/odrl#policy> <https://example.org/unclear-purpose#policy>

### <https://example.org/unclear-purpose#evaluation> <https://eyereasoner.github.io/eyemind/odrl#conflictStrategy> <http://www.w3.org/ns/odrl/2/prohibit>

Clause 574:

`E` = <https://example.org/unclear-purpose#evaluation>, `S` = <http://www.w3.org/ns/odrl/2/prohibit>

- `odrl_evaluation(iri('https://example.org/unclear-purpose#evaluation'))`
- <https://example.org/unclear-purpose#evaluation> <https://eyereasoner.github.io/eyemind/odrl#conflictStrategy> <http://www.w3.org/ns/odrl/2/prohibit>

### [thesis] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Request]

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `V` = [Request]

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#thesis'))`
- [thesis] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Request]

### [thesis] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `P` = <http://www.w3.org/ns/odrl/2/assignee>, `V` = <https://example.org/unclear-purpose#partner>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#thesis'))`
- [thesis] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>

### [thesis] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `P` = <http://www.w3.org/ns/odrl/2/action>, `V` = <http://www.w3.org/ns/odrl/2/use>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#thesis'))`
- [thesis] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>

### [thesis] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `P` = <http://www.w3.org/ns/odrl/2/target>, `V` = <https://example.org/unclear-purpose#dataset>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#thesis'))`
- [thesis] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

### [thesis] <https://eyereasoner.github.io/eyemind/odrl#subject> <https://example.org/unclear-purpose#partner>

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `P` = <https://eyereasoner.github.io/eyemind/odrl#subject>, `V` = <https://example.org/unclear-purpose#partner>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#thesis'))`
- [thesis] <https://eyereasoner.github.io/eyemind/odrl#subject> <https://example.org/unclear-purpose#partner>

### [thesis] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#thesisState>

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `P` = <https://eyereasoner.github.io/eyemind/odrl#state>, `V` = <https://example.org/unclear-purpose#thesisState>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#thesis'))`
- [thesis] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#thesisState>

### [sponsored] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Request]

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [sponsored], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `V` = [Request]

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#sponsored'))`
- [sponsored] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Request]

### [sponsored] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [sponsored], `P` = <http://www.w3.org/ns/odrl/2/assignee>, `V` = <https://example.org/unclear-purpose#partner>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#sponsored'))`
- [sponsored] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>

### [sponsored] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [sponsored], `P` = <http://www.w3.org/ns/odrl/2/action>, `V` = <http://www.w3.org/ns/odrl/2/use>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#sponsored'))`
- [sponsored] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>

### [sponsored] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [sponsored], `P` = <http://www.w3.org/ns/odrl/2/target>, `V` = <https://example.org/unclear-purpose#dataset>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#sponsored'))`
- [sponsored] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

### [sponsored] <https://eyereasoner.github.io/eyemind/odrl#subject> <https://example.org/unclear-purpose#partner>

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [sponsored], `P` = <https://eyereasoner.github.io/eyemind/odrl#subject>, `V` = <https://example.org/unclear-purpose#partner>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#sponsored'))`
- [sponsored] <https://eyereasoner.github.io/eyemind/odrl#subject> <https://example.org/unclear-purpose#partner>

### [sponsored] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#sponsoredState>

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [sponsored], `P` = <https://eyereasoner.github.io/eyemind/odrl#state>, `V` = <https://example.org/unclear-purpose#sponsoredState>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#sponsored'))`
- [sponsored] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#sponsoredState>

### [mailing] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Request]

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [mailing], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `V` = [Request]

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#mailing'))`
- [mailing] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Request]

### [mailing] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [mailing], `P` = <http://www.w3.org/ns/odrl/2/assignee>, `V` = <https://example.org/unclear-purpose#partner>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#mailing'))`
- [mailing] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>

### [mailing] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [mailing], `P` = <http://www.w3.org/ns/odrl/2/action>, `V` = <http://www.w3.org/ns/odrl/2/use>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#mailing'))`
- [mailing] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>

### [mailing] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [mailing], `P` = <http://www.w3.org/ns/odrl/2/target>, `V` = <https://example.org/unclear-purpose#dataset>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#mailing'))`
- [mailing] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

### [mailing] <https://eyereasoner.github.io/eyemind/odrl#subject> <https://example.org/unclear-purpose#partner>

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [mailing], `P` = <https://eyereasoner.github.io/eyemind/odrl#subject>, `V` = <https://example.org/unclear-purpose#partner>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#mailing'))`
- [mailing] <https://eyereasoner.github.io/eyemind/odrl#subject> <https://example.org/unclear-purpose#partner>

### [mailing] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#mailingState>

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [mailing], `P` = <https://eyereasoner.github.io/eyemind/odrl#state>, `V` = <https://example.org/unclear-purpose#mailingState>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#mailing'))`
- [mailing] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#mailingState>

### [survey] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Request]

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [survey], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `V` = [Request]

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#survey'))`
- [survey] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Request]

### [survey] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [survey], `P` = <http://www.w3.org/ns/odrl/2/assignee>, `V` = <https://example.org/unclear-purpose#partner>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#survey'))`
- [survey] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>

### [survey] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [survey], `P` = <http://www.w3.org/ns/odrl/2/action>, `V` = <http://www.w3.org/ns/odrl/2/use>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#survey'))`
- [survey] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>

### [survey] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [survey], `P` = <http://www.w3.org/ns/odrl/2/target>, `V` = <https://example.org/unclear-purpose#dataset>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#survey'))`
- [survey] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

### [survey] <https://eyereasoner.github.io/eyemind/odrl#subject> <https://example.org/unclear-purpose#partner>

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [survey], `P` = <https://eyereasoner.github.io/eyemind/odrl#subject>, `V` = <https://example.org/unclear-purpose#partner>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#survey'))`
- [survey] <https://eyereasoner.github.io/eyemind/odrl#subject> <https://example.org/unclear-purpose#partner>

### [survey] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#surveyState>

Clause 579:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [survey], `P` = <https://eyereasoner.github.io/eyemind/odrl#state>, `V` = <https://example.org/unclear-purpose#surveyState>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), 'request')`
- `odrl_resource(iri('https://example.org/unclear-purpose#survey'))`
- [survey] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#surveyState>

### <https://example.org/unclear-purpose#evaluation> <https://eyereasoner.github.io/eyemind/odrl#validationStatus> <https://eyereasoner.github.io/eyemind/odrl#Valid>

Clause 575:

`E` = <https://example.org/unclear-purpose#evaluation>

- `odrl_evaluation(iri('https://example.org/unclear-purpose#evaluation'))`
- not `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`

### [thesis] <https://eyereasoner.github.io/eyemind/odrl#permission> <https://example.org/unclear-purpose#research>

Clause 580:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>

- `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`

### `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`

Clause 570:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [thesis], `Finding` = `applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`, `Q` = [thesis], `_0` = "\[\]"

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#thesis'), [])`
- `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`
- not `odrl_lacks(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`

Clause 565:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission

- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

### [sponsored] <https://eyereasoner.github.io/eyemind/odrl#permission> <https://example.org/unclear-purpose#research>

Clause 580:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [sponsored], `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>

- `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`

### `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`

Clause 570:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [sponsored], `Finding` = `applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`, `_0` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))`\]

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`
- `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`
- not `odrl_lacks(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`

Clause 565:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission

- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

### [mailing] <https://eyereasoner.github.io/eyemind/odrl#prohibition> <https://example.org/unclear-purpose#noMarketing>

Clause 581:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [mailing], `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>

- `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition'))`

### `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition'))`

Clause 570:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [mailing], `Finding` = `applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `_0` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))`\]

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition'))`
- not `odrl_lacks(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition'))`

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition'))`

Clause 565:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>, `K` = prohibition

- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### [thesis] <https://eyereasoner.github.io/eyemind/odrl#unmetConstraint> <https://example.org/unclear-purpose#forMarketing>

Clause 584:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `Why` = <https://eyereasoner.github.io/eyemind/odrl#Unsatisfied>, `Left` = [purpose]

- `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

### `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

Clause 570:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [thesis], `Finding` = `condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`, `Q` = [thesis], `_0` = "\[\]"

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#thesis'), [])`
- `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`
- not `odrl_lacks(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

Clause 567:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `Status` = unmet, `Why` = <https://eyereasoner.github.io/eyemind/odrl#Unsatisfied>, `Left` = [purpose]

- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Clause 532:

`R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `Status` = unmet, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Unsatisfied>, `Left` = [purpose]

- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forMarketing>
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]

### `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`

Clause 524:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `V` = <https://w3id.org/dpv#AcademicResearch>, `K` = iri, `VN` = "https://w3id.org/dpv#AcademicResearch", `W` = <https://w3id.org/dpv#Marketing>, `WN` = "https://w3id.org/dpv#Marketing", `Op` = <http://www.w3.org/ns/odrl/2/isA>

- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#AcademicResearch')])`
- `odrl_scalar(iri('https://w3id.org/dpv#AcademicResearch'), 'iri', 'https://w3id.org/dpv#AcademicResearch')`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/rightOperand> <https://w3id.org/dpv#Marketing>
- `odrl_scalar(iri('https://w3id.org/dpv#Marketing'), 'iri', 'https://w3id.org/dpv#Marketing')`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/operator> <http://www.w3.org/ns/odrl/2/isA>
- not `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#AcademicResearch', 'https://w3id.org/dpv#Marketing')`

### `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#AcademicResearch')])`

Clause 518:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `Left` = [purpose], `A` = [thesis], `Chosen` = "\[\]", `S` = <https://example.org/unclear-purpose#thesisState>, `V` = ?E, `Values` = \[<https://w3id.org/dpv#AcademicResearch>\]

- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#thesis'), [])`
- [thesis] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#thesisState>
- `findall_sorted(E, odrl_observed(iri('https://example.org/unclear-purpose#thesisState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [], E), [iri('https://w3id.org/dpv#AcademicResearch')])`

### `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`

Clause 516:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>, `K` = prohibition, `C` = <https://example.org/unclear-purpose#forMarketing>

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forMarketing>
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forMarketing'), 'constraint')`

### `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

Clause 515:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>, `K` = prohibition, `A` = [thesis], `Q` = [thesis], `_0` = "\[\]", `Who` = <https://example.org/unclear-purpose#partner>, `Act` = <http://www.w3.org/ns/odrl/2/use>, `Target` = <https://example.org/unclear-purpose#dataset>

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#thesis'), [])`
- not `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- [thesis] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- [thesis] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>
- [thesis] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

### `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forMarketing'), 'constraint')`

Clause 349:

`E` = <https://example.org/unclear-purpose#evaluation>, `C` = <https://example.org/unclear-purpose#forMarketing>

- `odrl_root_constraint(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forMarketing'))`
- not <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/ns/odrl/2/LogicalConstraint>

### `odrl_root_constraint(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forMarketing'))`

Clause 347:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>, `K` = prohibition, `C` = <https://example.org/unclear-purpose#forMarketing>

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forMarketing>

### [sponsored] <https://eyereasoner.github.io/eyemind/odrl#unmetConstraint> <https://example.org/unclear-purpose#forMarketing>

Clause 584:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [sponsored], `R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `Why` = <https://eyereasoner.github.io/eyemind/odrl#Unsatisfied>, `Left` = [purpose]

- `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

### `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

Clause 570:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [sponsored], `Finding` = `condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`, `_0` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))`\]

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`
- `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`
- not `odrl_lacks(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

Clause 567:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`, `R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `Status` = unmet, `Why` = <https://eyereasoner.github.io/eyemind/odrl#Unsatisfied>, `Left` = [purpose]

- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Clause 532:

`R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`, `Status` = unmet, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Unsatisfied>, `Left` = [purpose]

- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forMarketing>
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]

### `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`

Clause 524:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`, `R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `V` = <https://w3id.org/dpv#AcademicResearch>, `K` = iri, `VN` = "https://w3id.org/dpv#AcademicResearch", `W` = <https://w3id.org/dpv#Marketing>, `WN` = "https://w3id.org/dpv#Marketing", `Op` = <http://www.w3.org/ns/odrl/2/isA>

- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#AcademicResearch')])`
- `odrl_scalar(iri('https://w3id.org/dpv#AcademicResearch'), 'iri', 'https://w3id.org/dpv#AcademicResearch')`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/rightOperand> <https://w3id.org/dpv#Marketing>
- `odrl_scalar(iri('https://w3id.org/dpv#Marketing'), 'iri', 'https://w3id.org/dpv#Marketing')`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/operator> <http://www.w3.org/ns/odrl/2/isA>
- not `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#AcademicResearch', 'https://w3id.org/dpv#Marketing')`

### `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#AcademicResearch')])`

Clause 518:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`, `R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `Left` = [purpose], `A` = [sponsored], `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))`\], `S` = <https://example.org/unclear-purpose#sponsoredState>, `V` = ?E, `Values` = \[<https://w3id.org/dpv#AcademicResearch>\]

- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`
- [sponsored] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#sponsoredState>
- `findall_sorted(E, odrl_observed(iri('https://example.org/unclear-purpose#sponsoredState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))], E), [iri('https://w3id.org/dpv#AcademicResearch')])`

### `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`

Clause 516:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>, `K` = prohibition, `C` = <https://example.org/unclear-purpose#forMarketing>

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forMarketing>
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forMarketing'), 'constraint')`

### `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

Clause 515:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>, `K` = prohibition, `A` = [sponsored], `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`, `_0` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))`\], `Who` = <https://example.org/unclear-purpose#partner>, `Act` = <http://www.w3.org/ns/odrl/2/use>, `Target` = <https://example.org/unclear-purpose#dataset>

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`
- not `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- [sponsored] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- [sponsored] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>
- [sponsored] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

### [mailing] <https://eyereasoner.github.io/eyemind/odrl#unmetConstraint> <https://example.org/unclear-purpose#forResearch>

Clause 584:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [mailing], `R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `Why` = <https://eyereasoner.github.io/eyemind/odrl#Unsatisfied>, `Left` = [purpose]

- `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), condition(iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

### `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), condition(iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

Clause 570:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [mailing], `Finding` = `condition(iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `_0` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))`\]

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), condition(iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`
- not `odrl_lacks(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), condition(iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), condition(iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

Clause 567:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `Status` = unmet, `Why` = <https://eyereasoner.github.io/eyemind/odrl#Unsatisfied>, `Left` = [purpose]

- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Clause 532:

`R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `Status` = unmet, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Unsatisfied>, `Left` = [purpose]

- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forResearch>
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]

### `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`

Clause 524:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `V` = [direct marketing], `K` = iri, `VN` = "https://w3id.org/dpv#DirectMarketing", `W` = <https://w3id.org/dpv#ResearchAndDevelopment>, `WN` = "https://w3id.org/dpv#ResearchAndDevelopment", `Op` = <http://www.w3.org/ns/odrl/2/isA>

- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#DirectMarketing')])`
- `odrl_scalar(iri('https://w3id.org/dpv#DirectMarketing'), 'iri', 'https://w3id.org/dpv#DirectMarketing')`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/rightOperand> <https://w3id.org/dpv#ResearchAndDevelopment>
- `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), 'iri', 'https://w3id.org/dpv#ResearchAndDevelopment')`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/operator> <http://www.w3.org/ns/odrl/2/isA>
- not `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#DirectMarketing', 'https://w3id.org/dpv#ResearchAndDevelopment')`

### `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#DirectMarketing')])`

Clause 518:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `Left` = [purpose], `A` = [mailing], `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))`\], `S` = <https://example.org/unclear-purpose#mailingState>, `V` = ?E, `Values` = \[[direct marketing]\]

- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- [mailing] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#mailingState>
- `findall_sorted(E, odrl_observed(iri('https://example.org/unclear-purpose#mailingState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))], E), [iri('https://w3id.org/dpv#DirectMarketing')])`

### `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`

Clause 516:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission, `C` = <https://example.org/unclear-purpose#forResearch>

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forResearch>
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forResearch'), 'constraint')`

### `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

Clause 515:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission, `A` = [mailing], `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `_0` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))`\], `Who` = <https://example.org/unclear-purpose#partner>, `Act` = <http://www.w3.org/ns/odrl/2/use>, `Target` = <https://example.org/unclear-purpose#dataset>

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- not `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- [mailing] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- [mailing] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>
- [mailing] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

### `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forResearch'), 'constraint')`

Clause 349:

`E` = <https://example.org/unclear-purpose#evaluation>, `C` = <https://example.org/unclear-purpose#forResearch>

- `odrl_root_constraint(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forResearch'))`
- not <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/ns/odrl/2/LogicalConstraint>

### `odrl_root_constraint(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forResearch'))`

Clause 347:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission, `C` = <https://example.org/unclear-purpose#forResearch>

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forResearch>

### [survey] [open case] `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`

Clause 591:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [survey], `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))`\], `Status` = [allowed], `Case` = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`

- `odrl_open(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'))`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://eyereasoner.github.io/eyemind/odrl#Case>

Clause 591:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [survey], `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))`\], `Status` = [allowed], `Case` = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`

- `odrl_open(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'))`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### [survey] [open case] `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`

Clause 591:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [survey], `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))`\], `Status` = [prohibited], `Case` = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`

- `odrl_open(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'))`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://eyereasoner.github.io/eyemind/odrl#Case>

Clause 591:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [survey], `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))`\], `Status` = [prohibited], `Case` = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`

- `odrl_open(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'))`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])` [purpose] [commercial research]

Clause 592:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `Case` = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`, `_0` = [survey], `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))`\], `P` = [purpose], `N` = `bnode('unclear-purpose-md.ttl', 'b3')`, `V` = [commercial research]

- `odrl_case_node(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])]))`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch')), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`

### `odrl_case_node(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])]))`

Clause 591:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [survey], `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))`\], `Status` = [allowed], `Case` = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`

- `odrl_open(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'))`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])` [purpose] [direct marketing]

Clause 592:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `Case` = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`, `_0` = [survey], `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))`\], `P` = [purpose], `N` = `bnode('unclear-purpose-md.ttl', 'b3')`, `V` = [direct marketing]

- `odrl_case_node(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])]))`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing')), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`

### `odrl_case_node(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])]))`

Clause 591:

`E` = <https://example.org/unclear-purpose#evaluation>, `A` = [survey], `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))`\], `Status` = [prohibited], `Case` = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`

- `odrl_open(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'))`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])` <https://eyereasoner.github.io/eyemind/odrl#permission> <https://example.org/unclear-purpose#research>

Clause 593:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `Case` = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>

- `odrl_case_node(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])]))`
- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

### `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])` <https://eyereasoner.github.io/eyemind/odrl#prohibition> <https://example.org/unclear-purpose#noMarketing>

Clause 594:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `Case` = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>

- `odrl_case_node(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])]))`
- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### <https://example.org/unclear-purpose#evaluation> <https://eyereasoner.github.io/eyemind/odrl#request> [survey]

Clause 577:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [survey], `Status` = [undetermined]

- `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`
- `odrl_resource(iri('https://example.org/unclear-purpose#survey'))`

### <https://example.org/unclear-purpose#evaluation> <https://eyereasoner.github.io/eyemind/odrl#request> [thesis]

Clause 577:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `Status` = [allowed]

- `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_resource(iri('https://example.org/unclear-purpose#thesis'))`

### <https://example.org/unclear-purpose#evaluation> <https://eyereasoner.github.io/eyemind/odrl#request> [sponsored]

Clause 577:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [sponsored], `Status` = [allowed]

- `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_resource(iri('https://example.org/unclear-purpose#sponsored'))`

### <https://example.org/unclear-purpose#evaluation> <https://eyereasoner.github.io/eyemind/odrl#request> [mailing]

Clause 577:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [mailing], `Status` = [prohibited]

- `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`
- `odrl_resource(iri('https://example.org/unclear-purpose#mailing'))`

### <https://example.org/unclear-purpose#evaluation> <https://eyereasoner.github.io/eyemind/odrl#canHappen> [thesis]

Clause 578:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis]

- `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### <https://example.org/unclear-purpose#evaluation> <https://eyereasoner.github.io/eyemind/odrl#canHappen> [sponsored]

Clause 578:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [sponsored]

- `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### <https://example.org/unclear-purpose#evaluation> <https://eyereasoner.github.io/eyemind/odrl#conflictCount> 0

Clause 590:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = ?F, `PP` = ?G, `PR` = ?H, `NP` = ?I, `NR` = ?J, `Cs` = "\[\]", `N` = 0

- `odrl_evaluation(iri('https://example.org/unclear-purpose#evaluation'))`
- `findall_sorted(conflict(F, G, H, I, J), odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), F, conflict(G, H, I, J)), [])`
- `odrl_count([], 0)`

### `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#evaluation'), 'evaluation')`

Clause 341:

`E` = <https://example.org/unclear-purpose#evaluation>

- `odrl_evaluation(iri('https://example.org/unclear-purpose#evaluation'))`

### `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#research'), 'permission')`

Clause 346:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

### `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

Clause 346:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>, `K` = prohibition

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesisState'), 'state')`

Clause 352:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `S` = <https://example.org/unclear-purpose#thesisState>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), 'request')`
- [thesis] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#thesisState>

### `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsoredState'), 'state')`

Clause 352:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [sponsored], `S` = <https://example.org/unclear-purpose#sponsoredState>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), 'request')`
- [sponsored] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#sponsoredState>

### `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailingState'), 'state')`

Clause 352:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [mailing], `S` = <https://example.org/unclear-purpose#mailingState>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), 'request')`
- [mailing] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#mailingState>

### `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#surveyState'), 'state')`

Clause 352:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [survey], `S` = <https://example.org/unclear-purpose#surveyState>

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), 'request')`
- [survey] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#surveyState>

### `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('http://www.w3.org/ns/odrl/2/use'), 'action')`

Clause 353:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission, `A` = <http://www.w3.org/ns/odrl/2/use>

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`

Clause 496:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [sponsored], `Choice` = `choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])`, `More` = "\[\]", `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))`\]

- `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), [choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])])`
- not `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`
- `odrl_pick([choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])], [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`

Clause 496:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [mailing], `Choice` = `choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])`, `More` = "\[\]", `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))`\]

- `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), [choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])])`
- not `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`
- `odrl_pick([choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])], [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

Clause 541:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- not `odrl_failed(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'))`
- not `odrl_unknown(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'))`

### `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

Clause 515:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission, `A` = [sponsored], `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `_0` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))`\], `Who` = <https://example.org/unclear-purpose#partner>, `Act` = <http://www.w3.org/ns/odrl/2/use>, `Target` = <https://example.org/unclear-purpose#dataset>

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- not `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- [sponsored] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- [sponsored] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>
- [sponsored] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

Clause 541:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>, `K` = prohibition

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- not `odrl_failed(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'))`
- not `odrl_unknown(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'))`

### `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

Clause 515:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>, `K` = prohibition, `A` = [mailing], `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`, `_0` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))`\], `Who` = <https://example.org/unclear-purpose#partner>, `Act` = <http://www.w3.org/ns/odrl/2/use>, `Target` = <https://example.org/unclear-purpose#dataset>

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`
- not `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- [mailing] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- [mailing] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>
- [mailing] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Clause 532:

`R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `Status` = met, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Satisfied>, `Left` = [purpose]

- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forResearch>
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]

### `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

Clause 523:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `V` = <https://w3id.org/dpv#AcademicResearch>, `K` = iri, `VN` = "https://w3id.org/dpv#AcademicResearch", `W` = <https://w3id.org/dpv#ResearchAndDevelopment>, `WN` = "https://w3id.org/dpv#ResearchAndDevelopment", `Op` = <http://www.w3.org/ns/odrl/2/isA>

- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#AcademicResearch')])`
- `odrl_scalar(iri('https://w3id.org/dpv#AcademicResearch'), 'iri', 'https://w3id.org/dpv#AcademicResearch')`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/rightOperand> <https://w3id.org/dpv#ResearchAndDevelopment>
- `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), 'iri', 'https://w3id.org/dpv#ResearchAndDevelopment')`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/operator> <http://www.w3.org/ns/odrl/2/isA>
- `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#AcademicResearch', 'https://w3id.org/dpv#ResearchAndDevelopment')`

### `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#AcademicResearch')])`

Clause 518:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `Left` = [purpose], `A` = [thesis], `Chosen` = "\[\]", `S` = <https://example.org/unclear-purpose#thesisState>, `V` = ?E, `Values` = \[<https://w3id.org/dpv#AcademicResearch>\]

- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#thesis'), [])`
- [thesis] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#thesisState>
- `findall_sorted(E, odrl_observed(iri('https://example.org/unclear-purpose#thesisState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [], E), [iri('https://w3id.org/dpv#AcademicResearch')])`

### `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`

Clause 516:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [thesis], `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission, `C` = <https://example.org/unclear-purpose#forResearch>

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forResearch>
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forResearch'), 'constraint')`

### `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#AcademicResearch', 'https://w3id.org/dpv#ResearchAndDevelopment')`

Clause 514:

`Op` = <http://www.w3.org/ns/odrl/2/isA>, `V` = "https://w3id.org/dpv#AcademicResearch", `W` = "https://w3id.org/dpv#ResearchAndDevelopment"

- `odrl_category_operator(iri('http://www.w3.org/ns/odrl/2/isA'))`
- dpv:within(<https://w3id.org/dpv#AcademicResearch>, <https://w3id.org/dpv#ResearchAndDevelopment>)

### dpv:within(<https://w3id.org/dpv#AcademicResearch>, <https://w3id.org/dpv#ResearchAndDevelopment>)

Clause 339:

`C` = <https://w3id.org/dpv#AcademicResearch>, `P` = <https://w3id.org/dpv#ResearchAndDevelopment>

- dpv:broader(<https://w3id.org/dpv#AcademicResearch>, <https://w3id.org/dpv#ResearchAndDevelopment>)

### dpv:broader(<https://w3id.org/dpv#AcademicResearch>, <https://w3id.org/dpv#ResearchAndDevelopment>)

Clause 333:

`C` = "https://w3id.org/dpv#AcademicResearch", `P` = "https://w3id.org/dpv#ResearchAndDevelopment"

- <https://w3id.org/dpv#AcademicResearch> <http://www.w3.org/2004/02/skos/core#broader> <https://w3id.org/dpv#ResearchAndDevelopment>

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Clause 532:

`R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`, `Status` = met, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Satisfied>, `Left` = [purpose]

- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forResearch>
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]

### `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

Clause 523:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`, `R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `V` = <https://w3id.org/dpv#AcademicResearch>, `K` = iri, `VN` = "https://w3id.org/dpv#AcademicResearch", `W` = <https://w3id.org/dpv#ResearchAndDevelopment>, `WN` = "https://w3id.org/dpv#ResearchAndDevelopment", `Op` = <http://www.w3.org/ns/odrl/2/isA>

- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#AcademicResearch')])`
- `odrl_scalar(iri('https://w3id.org/dpv#AcademicResearch'), 'iri', 'https://w3id.org/dpv#AcademicResearch')`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/rightOperand> <https://w3id.org/dpv#ResearchAndDevelopment>
- `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), 'iri', 'https://w3id.org/dpv#ResearchAndDevelopment')`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/operator> <http://www.w3.org/ns/odrl/2/isA>
- `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#AcademicResearch', 'https://w3id.org/dpv#ResearchAndDevelopment')`

### `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#AcademicResearch')])`

Clause 518:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`, `R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `Left` = [purpose], `A` = [sponsored], `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))`\], `S` = <https://example.org/unclear-purpose#sponsoredState>, `V` = ?E, `Values` = \[<https://w3id.org/dpv#AcademicResearch>\]

- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`
- [sponsored] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#sponsoredState>
- `findall_sorted(E, odrl_observed(iri('https://example.org/unclear-purpose#sponsoredState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))], E), [iri('https://w3id.org/dpv#AcademicResearch')])`

### `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`

Clause 516:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission, `C` = <https://example.org/unclear-purpose#forResearch>

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forResearch>
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forResearch'), 'constraint')`

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Clause 532:

`R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `Status` = met, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Satisfied>, `Left` = [purpose]

- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forResearch>
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]

### `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

Clause 523:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `V` = [commercial research], `K` = iri, `VN` = "https://w3id.org/dpv#CommercialResearch", `W` = <https://w3id.org/dpv#ResearchAndDevelopment>, `WN` = "https://w3id.org/dpv#ResearchAndDevelopment", `Op` = <http://www.w3.org/ns/odrl/2/isA>

- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#CommercialResearch')])`
- `odrl_scalar(iri('https://w3id.org/dpv#CommercialResearch'), 'iri', 'https://w3id.org/dpv#CommercialResearch')`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/rightOperand> <https://w3id.org/dpv#ResearchAndDevelopment>
- `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), 'iri', 'https://w3id.org/dpv#ResearchAndDevelopment')`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/operator> <http://www.w3.org/ns/odrl/2/isA>
- `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#CommercialResearch', 'https://w3id.org/dpv#ResearchAndDevelopment')`

### `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#CommercialResearch')])`

Clause 518:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `Left` = [purpose], `A` = [sponsored], `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))`\], `S` = <https://example.org/unclear-purpose#sponsoredState>, `V` = ?E, `Values` = \[[commercial research]\]

- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- [sponsored] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#sponsoredState>
- `findall_sorted(E, odrl_observed(iri('https://example.org/unclear-purpose#sponsoredState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))], E), [iri('https://w3id.org/dpv#CommercialResearch')])`

### `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`

Clause 516:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission, `C` = <https://example.org/unclear-purpose#forResearch>

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forResearch>
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forResearch'), 'constraint')`

### `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#CommercialResearch', 'https://w3id.org/dpv#ResearchAndDevelopment')`

Clause 514:

`Op` = <http://www.w3.org/ns/odrl/2/isA>, `V` = "https://w3id.org/dpv#CommercialResearch", `W` = "https://w3id.org/dpv#ResearchAndDevelopment"

- `odrl_category_operator(iri('http://www.w3.org/ns/odrl/2/isA'))`
- dpv:within([commercial research], <https://w3id.org/dpv#ResearchAndDevelopment>)

### dpv:within([commercial research], <https://w3id.org/dpv#ResearchAndDevelopment>)

Clause 339:

`C` = [commercial research], `P` = <https://w3id.org/dpv#ResearchAndDevelopment>

- dpv:broader([commercial research], <https://w3id.org/dpv#ResearchAndDevelopment>)

### dpv:broader([commercial research], <https://w3id.org/dpv#ResearchAndDevelopment>)

Clause 333:

`C` = "https://w3id.org/dpv#CommercialResearch", `P` = "https://w3id.org/dpv#ResearchAndDevelopment"

- [commercial research] <http://www.w3.org/2004/02/skos/core#broader> <https://w3id.org/dpv#ResearchAndDevelopment>

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Clause 532:

`R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `Status` = met, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Satisfied>, `Left` = [purpose]

- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forResearch>
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]

### `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

Clause 523:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `V` = [commercial research], `K` = iri, `VN` = "https://w3id.org/dpv#CommercialResearch", `W` = <https://w3id.org/dpv#ResearchAndDevelopment>, `WN` = "https://w3id.org/dpv#ResearchAndDevelopment", `Op` = <http://www.w3.org/ns/odrl/2/isA>

- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#CommercialResearch')])`
- `odrl_scalar(iri('https://w3id.org/dpv#CommercialResearch'), 'iri', 'https://w3id.org/dpv#CommercialResearch')`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/rightOperand> <https://w3id.org/dpv#ResearchAndDevelopment>
- `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), 'iri', 'https://w3id.org/dpv#ResearchAndDevelopment')`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/operator> <http://www.w3.org/ns/odrl/2/isA>
- `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#CommercialResearch', 'https://w3id.org/dpv#ResearchAndDevelopment')`

### `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#CommercialResearch')])`

Clause 518:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `Left` = [purpose], `A` = [survey], `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))`\], `S` = <https://example.org/unclear-purpose#surveyState>, `V` = ?E, `Values` = \[[commercial research]\]

- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- [survey] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#surveyState>
- `findall_sorted(E, odrl_observed(iri('https://example.org/unclear-purpose#surveyState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))], E), [iri('https://w3id.org/dpv#CommercialResearch')])`

### `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`

Clause 516:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission, `C` = <https://example.org/unclear-purpose#forResearch>

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forResearch>
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forResearch'), 'constraint')`

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Clause 532:

`R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`, `Status` = unmet, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Unsatisfied>, `Left` = [purpose]

- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forResearch>
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]

### `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`

Clause 524:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`, `R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `V` = <https://w3id.org/dpv#Advertising>, `K` = iri, `VN` = "https://w3id.org/dpv#Advertising", `W` = <https://w3id.org/dpv#ResearchAndDevelopment>, `WN` = "https://w3id.org/dpv#ResearchAndDevelopment", `Op` = <http://www.w3.org/ns/odrl/2/isA>

- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#Advertising')])`
- `odrl_scalar(iri('https://w3id.org/dpv#Advertising'), 'iri', 'https://w3id.org/dpv#Advertising')`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/rightOperand> <https://w3id.org/dpv#ResearchAndDevelopment>
- `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), 'iri', 'https://w3id.org/dpv#ResearchAndDevelopment')`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/operator> <http://www.w3.org/ns/odrl/2/isA>
- not `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#Advertising', 'https://w3id.org/dpv#ResearchAndDevelopment')`

### `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#Advertising')])`

Clause 518:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`, `R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `Left` = [purpose], `A` = [mailing], `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))`\], `S` = <https://example.org/unclear-purpose#mailingState>, `V` = ?E, `Values` = \[<https://w3id.org/dpv#Advertising>\]

- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`
- [mailing] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#mailingState>
- `findall_sorted(E, odrl_observed(iri('https://example.org/unclear-purpose#mailingState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))], E), [iri('https://w3id.org/dpv#Advertising')])`

### `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`

Clause 516:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission, `C` = <https://example.org/unclear-purpose#forResearch>

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forResearch>
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forResearch'), 'constraint')`

### `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

Clause 515:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission, `A` = [mailing], `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`, `_0` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))`\], `Who` = <https://example.org/unclear-purpose#partner>, `Act` = <http://www.w3.org/ns/odrl/2/use>, `Target` = <https://example.org/unclear-purpose#dataset>

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`
- not `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- [mailing] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- [mailing] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>
- [mailing] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Clause 532:

`R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `Status` = unmet, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Unsatisfied>, `Left` = [purpose]

- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forResearch>
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]

### `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`

Clause 524:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `V` = [direct marketing], `K` = iri, `VN` = "https://w3id.org/dpv#DirectMarketing", `W` = <https://w3id.org/dpv#ResearchAndDevelopment>, `WN` = "https://w3id.org/dpv#ResearchAndDevelopment", `Op` = <http://www.w3.org/ns/odrl/2/isA>

- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#DirectMarketing')])`
- `odrl_scalar(iri('https://w3id.org/dpv#DirectMarketing'), 'iri', 'https://w3id.org/dpv#DirectMarketing')`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/rightOperand> <https://w3id.org/dpv#ResearchAndDevelopment>
- `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), 'iri', 'https://w3id.org/dpv#ResearchAndDevelopment')`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/operator> <http://www.w3.org/ns/odrl/2/isA>
- not `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#DirectMarketing', 'https://w3id.org/dpv#ResearchAndDevelopment')`

### `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#DirectMarketing')])`

Clause 518:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `R` = <https://example.org/unclear-purpose#research>, `C` = <https://example.org/unclear-purpose#forResearch>, `Left` = [purpose], `A` = [survey], `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))`\], `S` = <https://example.org/unclear-purpose#surveyState>, `V` = ?E, `Values` = \[[direct marketing]\]

- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- [survey] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#surveyState>
- `findall_sorted(E, odrl_observed(iri('https://example.org/unclear-purpose#surveyState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))], E), [iri('https://w3id.org/dpv#DirectMarketing')])`

### `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`

Clause 516:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission, `C` = <https://example.org/unclear-purpose#forResearch>

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forResearch>
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forResearch'), 'constraint')`

### `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

Clause 515:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission, `A` = [survey], `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `_0` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))`\], `Who` = <https://example.org/unclear-purpose#partner>, `Act` = <http://www.w3.org/ns/odrl/2/use>, `Target` = <https://example.org/unclear-purpose#dataset>

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- not `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- [survey] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- [survey] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>
- [survey] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Clause 532:

`R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `Status` = met, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Satisfied>, `Left` = [purpose]

- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forMarketing>
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]

### `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

Clause 523:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `V` = [direct marketing], `K` = iri, `VN` = "https://w3id.org/dpv#DirectMarketing", `W` = <https://w3id.org/dpv#Marketing>, `WN` = "https://w3id.org/dpv#Marketing", `Op` = <http://www.w3.org/ns/odrl/2/isA>

- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#DirectMarketing')])`
- `odrl_scalar(iri('https://w3id.org/dpv#DirectMarketing'), 'iri', 'https://w3id.org/dpv#DirectMarketing')`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/rightOperand> <https://w3id.org/dpv#Marketing>
- `odrl_scalar(iri('https://w3id.org/dpv#Marketing'), 'iri', 'https://w3id.org/dpv#Marketing')`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/operator> <http://www.w3.org/ns/odrl/2/isA>
- `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#DirectMarketing', 'https://w3id.org/dpv#Marketing')`

### `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#DirectMarketing')])`

Clause 518:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `Left` = [purpose], `A` = [mailing], `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))`\], `S` = <https://example.org/unclear-purpose#mailingState>, `V` = ?E, `Values` = \[[direct marketing]\]

- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- [mailing] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#mailingState>
- `findall_sorted(E, odrl_observed(iri('https://example.org/unclear-purpose#mailingState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))], E), [iri('https://w3id.org/dpv#DirectMarketing')])`

### `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`

Clause 516:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>, `K` = prohibition, `C` = <https://example.org/unclear-purpose#forMarketing>

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forMarketing>
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forMarketing'), 'constraint')`

### `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#DirectMarketing', 'https://w3id.org/dpv#Marketing')`

Clause 514:

`Op` = <http://www.w3.org/ns/odrl/2/isA>, `V` = "https://w3id.org/dpv#DirectMarketing", `W` = "https://w3id.org/dpv#Marketing"

- `odrl_category_operator(iri('http://www.w3.org/ns/odrl/2/isA'))`
- dpv:within([direct marketing], <https://w3id.org/dpv#Marketing>)

### dpv:within([direct marketing], <https://w3id.org/dpv#Marketing>)

Clause 339:

`C` = [direct marketing], `P` = <https://w3id.org/dpv#Marketing>

- dpv:broader([direct marketing], <https://w3id.org/dpv#Marketing>)

### dpv:broader([direct marketing], <https://w3id.org/dpv#Marketing>)

Clause 333:

`C` = "https://w3id.org/dpv#DirectMarketing", `P` = "https://w3id.org/dpv#Marketing"

- [direct marketing] <http://www.w3.org/2004/02/skos/core#broader> <https://w3id.org/dpv#Marketing>

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Clause 532:

`R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`, `Status` = met, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Satisfied>, `Left` = [purpose]

- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forMarketing>
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]

### `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

Clause 523:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`, `R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `V` = <https://w3id.org/dpv#Advertising>, `K` = iri, `VN` = "https://w3id.org/dpv#Advertising", `W` = <https://w3id.org/dpv#Marketing>, `WN` = "https://w3id.org/dpv#Marketing", `Op` = <http://www.w3.org/ns/odrl/2/isA>

- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#Advertising')])`
- `odrl_scalar(iri('https://w3id.org/dpv#Advertising'), 'iri', 'https://w3id.org/dpv#Advertising')`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/rightOperand> <https://w3id.org/dpv#Marketing>
- `odrl_scalar(iri('https://w3id.org/dpv#Marketing'), 'iri', 'https://w3id.org/dpv#Marketing')`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/operator> <http://www.w3.org/ns/odrl/2/isA>
- `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#Advertising', 'https://w3id.org/dpv#Marketing')`

### `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#Advertising')])`

Clause 518:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`, `R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `Left` = [purpose], `A` = [mailing], `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))`\], `S` = <https://example.org/unclear-purpose#mailingState>, `V` = ?E, `Values` = \[<https://w3id.org/dpv#Advertising>\]

- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`
- [mailing] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#mailingState>
- `findall_sorted(E, odrl_observed(iri('https://example.org/unclear-purpose#mailingState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))], E), [iri('https://w3id.org/dpv#Advertising')])`

### `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`

Clause 516:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>, `K` = prohibition, `C` = <https://example.org/unclear-purpose#forMarketing>

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forMarketing>
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forMarketing'), 'constraint')`

### `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#Advertising', 'https://w3id.org/dpv#Marketing')`

Clause 514:

`Op` = <http://www.w3.org/ns/odrl/2/isA>, `V` = "https://w3id.org/dpv#Advertising", `W` = "https://w3id.org/dpv#Marketing"

- `odrl_category_operator(iri('http://www.w3.org/ns/odrl/2/isA'))`
- dpv:within(<https://w3id.org/dpv#Advertising>, <https://w3id.org/dpv#Marketing>)

### dpv:within(<https://w3id.org/dpv#Advertising>, <https://w3id.org/dpv#Marketing>)

Clause 339:

`C` = <https://w3id.org/dpv#Advertising>, `P` = <https://w3id.org/dpv#Marketing>

- dpv:broader(<https://w3id.org/dpv#Advertising>, <https://w3id.org/dpv#Marketing>)

### dpv:broader(<https://w3id.org/dpv#Advertising>, <https://w3id.org/dpv#Marketing>)

Clause 333:

`C` = "https://w3id.org/dpv#Advertising", `P` = "https://w3id.org/dpv#Marketing"

- <https://w3id.org/dpv#Advertising> <http://www.w3.org/2004/02/skos/core#broader> <https://w3id.org/dpv#Marketing>

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Clause 532:

`R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `Status` = met, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Satisfied>, `Left` = [purpose]

- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forMarketing>
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]

### `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`

Clause 523:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `V` = [direct marketing], `K` = iri, `VN` = "https://w3id.org/dpv#DirectMarketing", `W` = <https://w3id.org/dpv#Marketing>, `WN` = "https://w3id.org/dpv#Marketing", `Op` = <http://www.w3.org/ns/odrl/2/isA>

- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#DirectMarketing')])`
- `odrl_scalar(iri('https://w3id.org/dpv#DirectMarketing'), 'iri', 'https://w3id.org/dpv#DirectMarketing')`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/rightOperand> <https://w3id.org/dpv#Marketing>
- `odrl_scalar(iri('https://w3id.org/dpv#Marketing'), 'iri', 'https://w3id.org/dpv#Marketing')`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/operator> <http://www.w3.org/ns/odrl/2/isA>
- `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#DirectMarketing', 'https://w3id.org/dpv#Marketing')`

### `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#DirectMarketing')])`

Clause 518:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `Left` = [purpose], `A` = [survey], `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))`\], `S` = <https://example.org/unclear-purpose#surveyState>, `V` = ?E, `Values` = \[[direct marketing]\]

- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- [survey] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#surveyState>
- `findall_sorted(E, odrl_observed(iri('https://example.org/unclear-purpose#surveyState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))], E), [iri('https://w3id.org/dpv#DirectMarketing')])`

### `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`

Clause 516:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>, `K` = prohibition, `C` = <https://example.org/unclear-purpose#forMarketing>

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forMarketing>
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forMarketing'), 'constraint')`

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Clause 532:

`R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `Status` = unmet, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Unsatisfied>, `Left` = [purpose]

- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forMarketing>
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]

### `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`

Clause 524:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `V` = [commercial research], `K` = iri, `VN` = "https://w3id.org/dpv#CommercialResearch", `W` = <https://w3id.org/dpv#Marketing>, `WN` = "https://w3id.org/dpv#Marketing", `Op` = <http://www.w3.org/ns/odrl/2/isA>

- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#CommercialResearch')])`
- `odrl_scalar(iri('https://w3id.org/dpv#CommercialResearch'), 'iri', 'https://w3id.org/dpv#CommercialResearch')`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/rightOperand> <https://w3id.org/dpv#Marketing>
- `odrl_scalar(iri('https://w3id.org/dpv#Marketing'), 'iri', 'https://w3id.org/dpv#Marketing')`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/operator> <http://www.w3.org/ns/odrl/2/isA>
- not `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#CommercialResearch', 'https://w3id.org/dpv#Marketing')`

### `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#CommercialResearch')])`

Clause 518:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `Left` = [purpose], `A` = [sponsored], `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))`\], `S` = <https://example.org/unclear-purpose#sponsoredState>, `V` = ?E, `Values` = \[[commercial research]\]

- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- [sponsored] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#sponsoredState>
- `findall_sorted(E, odrl_observed(iri('https://example.org/unclear-purpose#sponsoredState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))], E), [iri('https://w3id.org/dpv#CommercialResearch')])`

### `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`

Clause 516:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>, `K` = prohibition, `C` = <https://example.org/unclear-purpose#forMarketing>

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forMarketing>
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forMarketing'), 'constraint')`

### `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

Clause 515:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>, `K` = prohibition, `A` = [sponsored], `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `_0` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))`\], `Who` = <https://example.org/unclear-purpose#partner>, `Act` = <http://www.w3.org/ns/odrl/2/use>, `Target` = <https://example.org/unclear-purpose#dataset>

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- not `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- [sponsored] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- [sponsored] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>
- [sponsored] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Clause 532:

`R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `Status` = unmet, `Reason` = <https://eyereasoner.github.io/eyemind/odrl#Unsatisfied>, `Left` = [purpose]

- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forMarketing>
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]

### `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`

Clause 524:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `V` = [commercial research], `K` = iri, `VN` = "https://w3id.org/dpv#CommercialResearch", `W` = <https://w3id.org/dpv#Marketing>, `WN` = "https://w3id.org/dpv#Marketing", `Op` = <http://www.w3.org/ns/odrl/2/isA>

- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#CommercialResearch')])`
- `odrl_scalar(iri('https://w3id.org/dpv#CommercialResearch'), 'iri', 'https://w3id.org/dpv#CommercialResearch')`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/rightOperand> <https://w3id.org/dpv#Marketing>
- `odrl_scalar(iri('https://w3id.org/dpv#Marketing'), 'iri', 'https://w3id.org/dpv#Marketing')`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/operator> <http://www.w3.org/ns/odrl/2/isA>
- not `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#CommercialResearch', 'https://w3id.org/dpv#Marketing')`

### `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#CommercialResearch')])`

Clause 518:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `R` = <https://example.org/unclear-purpose#noMarketing>, `C` = <https://example.org/unclear-purpose#forMarketing>, `Left` = [purpose], `A` = [survey], `Chosen` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))`\], `S` = <https://example.org/unclear-purpose#surveyState>, `V` = ?E, `Values` = \[[commercial research]\]

- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`
- <https://example.org/unclear-purpose#forMarketing> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- [survey] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#surveyState>
- `findall_sorted(E, odrl_observed(iri('https://example.org/unclear-purpose#surveyState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))], E), [iri('https://w3id.org/dpv#CommercialResearch')])`

### `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`

Clause 516:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>, `K` = prohibition, `C` = <https://example.org/unclear-purpose#forMarketing>

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/constraint> <https://example.org/unclear-purpose#forMarketing>
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forMarketing'), 'constraint')`

### `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

Clause 515:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>, `K` = prohibition, `A` = [survey], `Q` = `case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `_0` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))`\], `Who` = <https://example.org/unclear-purpose#partner>, `Act` = <http://www.w3.org/ns/odrl/2/use>, `Target` = <https://example.org/unclear-purpose#dataset>

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- not `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- [survey] <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- [survey] <http://www.w3.org/ns/odrl/2/action> <http://www.w3.org/ns/odrl/2/use>
- <https://example.org/unclear-purpose#noMarketing> <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>
- [survey] <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

### `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

Clause 557:

`E` = <https://example.org/unclear-purpose#evaluation>, `_0` = [sponsored], `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `_1` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))`\]

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- not `odrl_blocked(iri('https://example.org/unclear-purpose#evaluation'))`
- not `odrl_uncertain(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]))`
- `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), 'permission')`
- `or(odrl_input(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), 'prohibition')))`

### `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), 'permission')`

Clause 550:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `K` = permission, `_0` = <https://example.org/unclear-purpose#policy>, `_1` = <https://example.org/unclear-purpose#research>

- `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

### `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

Clause 548:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>

- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- not `odrl_void_policy(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'))`
- `or(odrl_policy_strategy(iri('https://example.org/unclear-purpose#policy'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_has(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), 'prohibition')))`

### `or(odrl_policy_strategy(iri('https://example.org/unclear-purpose#policy'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_has(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), 'prohibition')))`

By its parts:

- `not(odrl_has(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), 'prohibition'))`

### `or(odrl_input(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/perm')), not(odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), 'prohibition')))`

By its parts:

- `not(odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), 'prohibition'))`

### `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

Clause 558:

`E` = <https://example.org/unclear-purpose#evaluation>, `_0` = [mailing], `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`, `_1` = \[`chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))`\]

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`
- not `odrl_blocked(iri('https://example.org/unclear-purpose#evaluation'))`
- not `odrl_uncertain(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]))`
- `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), 'prohibition')`
- `or(odrl_input(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/prohibit')), not(odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), 'permission')))`

### `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), 'prohibition')`

Clause 550:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`, `K` = prohibition, `_0` = <https://example.org/unclear-purpose#policy>, `_1` = <https://example.org/unclear-purpose#noMarketing>

- `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

Clause 549:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = `case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#noMarketing>

- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- not `odrl_void_policy(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'))`
- `or(odrl_policy_strategy(iri('https://example.org/unclear-purpose#policy'), iri('http://www.w3.org/ns/odrl/2/prohibit')), not(odrl_has(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), 'permission')))`

### `or(odrl_policy_strategy(iri('https://example.org/unclear-purpose#policy'), iri('http://www.w3.org/ns/odrl/2/prohibit')), not(odrl_has(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), 'permission')))`

By its parts:

- `odrl_policy_strategy(iri('https://example.org/unclear-purpose#policy'), iri('http://www.w3.org/ns/odrl/2/prohibit'))`

### `or(odrl_input(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/prohibit')), not(odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), 'permission')))`

By its parts:

- `odrl_input(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/prohibit'))`

### `odrl_entity(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#partner'))`

Clause 355:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission, `S` = <https://example.org/unclear-purpose#partner>

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/assignee> <https://example.org/unclear-purpose#partner>

### `odrl_entity(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#dataset'))`

Clause 357:

`E` = <https://example.org/unclear-purpose#evaluation>, `P` = <https://example.org/unclear-purpose#policy>, `R` = <https://example.org/unclear-purpose#research>, `K` = permission, `S` = <https://example.org/unclear-purpose#dataset>

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- <https://example.org/unclear-purpose#research> <http://www.w3.org/ns/odrl/2/target> <https://example.org/unclear-purpose#dataset>

### `odrl_alternatives(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), iri('https://example.org/unclear-purpose#sponsoredState'), iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'))`

Clause 483:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [sponsored], `S` = <https://example.org/unclear-purpose#sponsoredState>, `P` = [purpose], `N` = `bnode('unclear-purpose-md.ttl', 'b1')`, `L` = `bnode('unclear-purpose-md.ttl', 'list1')`

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), 'request')`
- [sponsored] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#sponsoredState>
- <https://example.org/unclear-purpose#sponsoredState> [purpose] `bnode('unclear-purpose-md.ttl', 'b1')`
- `bnode('unclear-purpose-md.ttl', 'b1')` <https://eyereasoner.github.io/eyemind/odrl#oneOf> `bnode('unclear-purpose-md.ttl', 'list1')`

### `odrl_alternatives(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), iri('https://example.org/unclear-purpose#mailingState'), iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'))`

Clause 483:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [mailing], `S` = <https://example.org/unclear-purpose#mailingState>, `P` = [purpose], `N` = `bnode('unclear-purpose-md.ttl', 'b2')`, `L` = `bnode('unclear-purpose-md.ttl', 'list3')`

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), 'request')`
- [mailing] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#mailingState>
- <https://example.org/unclear-purpose#mailingState> [purpose] `bnode('unclear-purpose-md.ttl', 'b2')`
- `bnode('unclear-purpose-md.ttl', 'b2')` <https://eyereasoner.github.io/eyemind/odrl#oneOf> `bnode('unclear-purpose-md.ttl', 'list3')`

### `odrl_alternatives(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), iri('https://example.org/unclear-purpose#surveyState'), iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'))`

Clause 483:

`E` = <https://example.org/unclear-purpose#evaluation>, `Q` = [survey], `S` = <https://example.org/unclear-purpose#surveyState>, `P` = [purpose], `N` = `bnode('unclear-purpose-md.ttl', 'b3')`, `L` = `bnode('unclear-purpose-md.ttl', 'list5')`

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), 'request')`
- [survey] <https://eyereasoner.github.io/eyemind/odrl#state> <https://example.org/unclear-purpose#surveyState>
- <https://example.org/unclear-purpose#surveyState> [purpose] `bnode('unclear-purpose-md.ttl', 'b3')`
- `bnode('unclear-purpose-md.ttl', 'b3')` <https://eyereasoner.github.io/eyemind/odrl#oneOf> `bnode('unclear-purpose-md.ttl', 'list5')`

### `odrl_tested(iri('https://example.org/unclear-purpose#evaluation'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Clause 482:

`E` = <https://example.org/unclear-purpose#evaluation>, `C` = <https://example.org/unclear-purpose#forResearch>, `P` = [purpose]

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forResearch'), 'constraint')`
- <https://example.org/unclear-purpose#forResearch> <http://www.w3.org/ns/odrl/2/leftOperand> [purpose]

### question 2([survey], [commercial research], [allowed])

Clause 6, line 36:

?request = [survey], ?purpose = [commercial research], ?decision = [allowed]

- ask([survey], [commercial research], [allowed])

### ask([survey], [commercial research], [allowed])

Clause 2, line 23:

?request = [survey], ?case = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`, ?purpose = [commercial research], ?decision = [allowed]

- case([survey], `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`)
- purpose(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`, [commercial research])
- decision(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`, [allowed])

### case([survey], `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`)

Clause 249, line 12:

`S` = [survey], `O` = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`, `V` = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`

- [survey] [open case] `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`
- md:resource([survey])
- md:value(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`, `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`)

### purpose(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`, [commercial research])

Clause 251, line 13:

`S` = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`, `O` = [commercial research], `V` = [commercial research]

- `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])` [purpose] [commercial research]
- md:resource(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`)
- md:value([commercial research], [commercial research])

### question 2([survey], [direct marketing], [prohibited])

Clause 6, line 36:

?request = [survey], ?purpose = [direct marketing], ?decision = [prohibited]

- ask([survey], [direct marketing], [prohibited])

### ask([survey], [direct marketing], [prohibited])

Clause 2, line 23:

?request = [survey], ?case = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`, ?purpose = [direct marketing], ?decision = [prohibited]

- case([survey], `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`)
- purpose(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`, [direct marketing])
- decision(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`, [prohibited])

### case([survey], `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`)

Clause 249, line 12:

`S` = [survey], `O` = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`, `V` = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`

- [survey] [open case] `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`
- md:resource([survey])
- md:value(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`, `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`)

### purpose(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`, [direct marketing])

Clause 251, line 13:

`S` = `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`, `O` = [direct marketing], `V` = [direct marketing]

- `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])` [purpose] [direct marketing]
- md:resource(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`)
- md:value([direct marketing], [direct marketing])

### purpose(<https://example.org/unclear-purpose#thesisState>, <https://w3id.org/dpv#AcademicResearch>)

Clause 250, line 13:

`S` = <https://example.org/unclear-purpose#thesisState>, `O` = <https://w3id.org/dpv#AcademicResearch>, `V` = <https://w3id.org/dpv#AcademicResearch>

- <https://example.org/unclear-purpose#thesisState> [purpose] <https://w3id.org/dpv#AcademicResearch>
- md:resource(<https://example.org/unclear-purpose#thesisState>)
- md:value(<https://w3id.org/dpv#AcademicResearch>, <https://w3id.org/dpv#AcademicResearch>)

### purpose(<https://example.org/unclear-purpose#sponsoredState>, `bnode('unclear-purpose-md.ttl', 'b1')`)

Clause 250, line 13:

`S` = <https://example.org/unclear-purpose#sponsoredState>, `O` = `bnode('unclear-purpose-md.ttl', 'b1')`, `V` = `bnode('unclear-purpose-md.ttl', 'b1')`

- <https://example.org/unclear-purpose#sponsoredState> [purpose] `bnode('unclear-purpose-md.ttl', 'b1')`
- md:resource(<https://example.org/unclear-purpose#sponsoredState>)
- md:value(`bnode('unclear-purpose-md.ttl', 'b1')`, `bnode('unclear-purpose-md.ttl', 'b1')`)

### purpose(<https://example.org/unclear-purpose#mailingState>, `bnode('unclear-purpose-md.ttl', 'b2')`)

Clause 250, line 13:

`S` = <https://example.org/unclear-purpose#mailingState>, `O` = `bnode('unclear-purpose-md.ttl', 'b2')`, `V` = `bnode('unclear-purpose-md.ttl', 'b2')`

- <https://example.org/unclear-purpose#mailingState> [purpose] `bnode('unclear-purpose-md.ttl', 'b2')`
- md:resource(<https://example.org/unclear-purpose#mailingState>)
- md:value(`bnode('unclear-purpose-md.ttl', 'b2')`, `bnode('unclear-purpose-md.ttl', 'b2')`)

### purpose(<https://example.org/unclear-purpose#surveyState>, `bnode('unclear-purpose-md.ttl', 'b3')`)

Clause 250, line 13:

`S` = <https://example.org/unclear-purpose#surveyState>, `O` = `bnode('unclear-purpose-md.ttl', 'b3')`, `V` = `bnode('unclear-purpose-md.ttl', 'b3')`

- <https://example.org/unclear-purpose#surveyState> [purpose] `bnode('unclear-purpose-md.ttl', 'b3')`
- md:resource(<https://example.org/unclear-purpose#surveyState>)
- md:value(`bnode('unclear-purpose-md.ttl', 'b3')`, `bnode('unclear-purpose-md.ttl', 'b3')`)

### check 1 holds([survey], [commercial research], [allowed])

Clause 8, line 42:

?request = [survey], ?purpose = [commercial research], ?decision = [allowed], ?any = ?K, ?other = ?L, `List0` = \[\[[commercial research], [allowed]\], \[[direct marketing], [prohibited]\]\], `Total0` = 2, ?same = ?M, `List1` = \[[commercial research]\], `Total1` = 1

- ask([survey], [commercial research], [allowed])
- every \[?K, ?L\] for ask([survey], ?K, ?L): \[\[[commercial research], [allowed]\], \[[direct marketing], [prohibited]\]\]
- 2 = count(\[\[[commercial research], [allowed]\], \[[direct marketing], [prohibited]\]\])
- 2 = 2
- every ?M for ask([survey], ?M, [allowed]): \[[commercial research]\]
- 1 = count(\[[commercial research]\])
- 1 = 1

### check 1 holds([survey], [direct marketing], [prohibited])

Clause 8, line 42:

?request = [survey], ?purpose = [direct marketing], ?decision = [prohibited], ?any = ?K, ?other = ?L, `List0` = \[\[[commercial research], [allowed]\], \[[direct marketing], [prohibited]\]\], `Total0` = 2, ?same = ?M, `List1` = \[[direct marketing]\], `Total1` = 1

- ask([survey], [direct marketing], [prohibited])
- every \[?K, ?L\] for ask([survey], ?K, ?L): \[\[[commercial research], [allowed]\], \[[direct marketing], [prohibited]\]\]
- 2 = count(\[\[[commercial research], [allowed]\], \[[direct marketing], [prohibited]\]\])
- 2 = 2
- every ?M for ask([survey], ?M, [prohibited]): \[[direct marketing]\]
- 1 = count(\[[direct marketing]\])
- 1 = 1

### check 2 holds([thesis], [allowed])

Clause 12, line 47:

?request = [thesis], ?decision = [allowed], `List0` = "\[\]", `Total0` = 0, ?a = ?N, ?b = ?O, `List1` = \[\[[mailing], [prohibited]\], \[[sponsored], [allowed]\], \[[thesis], [allowed]\]\], `Total1` = 3, ?c = ?P, `List2` = \[[survey]\], `Total2` = 1, ?d = ?Q, `List3` = \[[mailing], [sponsored], [survey], [thesis]\], `Total3` = 4

- decided([thesis], [allowed])
- every "\[\]" for question([thesis]): \[\]
- 0 = count(\[\])
- 0 = 0
- every \[?N, ?O\] for decided(?N, ?O): \[\[[mailing], [prohibited]\], \[[sponsored], [allowed]\], \[[thesis], [allowed]\]\]
- 3 = count(\[\[[mailing], [prohibited]\], \[[sponsored], [allowed]\], \[[thesis], [allowed]\]\])
- every ?P for question(?P): \[[survey]\]
- 1 = count(\[[survey]\])
- every ?Q for request(?Q): \[[mailing], [sponsored], [survey], [thesis]\]
- 4 = count(\[[mailing], [sponsored], [survey], [thesis]\])
- 3 + 1 = 4

### check 2 holds([sponsored], [allowed])

Clause 12, line 47:

?request = [sponsored], ?decision = [allowed], `List0` = "\[\]", `Total0` = 0, ?a = ?N, ?b = ?O, `List1` = \[\[[mailing], [prohibited]\], \[[sponsored], [allowed]\], \[[thesis], [allowed]\]\], `Total1` = 3, ?c = ?P, `List2` = \[[survey]\], `Total2` = 1, ?d = ?Q, `List3` = \[[mailing], [sponsored], [survey], [thesis]\], `Total3` = 4

- decided([sponsored], [allowed])
- every "\[\]" for question([sponsored]): \[\]
- 0 = count(\[\])
- 0 = 0
- every \[?N, ?O\] for decided(?N, ?O): \[\[[mailing], [prohibited]\], \[[sponsored], [allowed]\], \[[thesis], [allowed]\]\]
- 3 = count(\[\[[mailing], [prohibited]\], \[[sponsored], [allowed]\], \[[thesis], [allowed]\]\])
- every ?P for question(?P): \[[survey]\]
- 1 = count(\[[survey]\])
- every ?Q for request(?Q): \[[mailing], [sponsored], [survey], [thesis]\]
- 4 = count(\[[mailing], [sponsored], [survey], [thesis]\])
- 3 + 1 = 4

### check 2 holds([mailing], [prohibited])

Clause 12, line 47:

?request = [mailing], ?decision = [prohibited], `List0` = "\[\]", `Total0` = 0, ?a = ?N, ?b = ?O, `List1` = \[\[[mailing], [prohibited]\], \[[sponsored], [allowed]\], \[[thesis], [allowed]\]\], `Total1` = 3, ?c = ?P, `List2` = \[[survey]\], `Total2` = 1, ?d = ?Q, `List3` = \[[mailing], [sponsored], [survey], [thesis]\], `Total3` = 4

- decided([mailing], [prohibited])
- every "\[\]" for question([mailing]): \[\]
- 0 = count(\[\])
- 0 = 0
- every \[?N, ?O\] for decided(?N, ?O): \[\[[mailing], [prohibited]\], \[[sponsored], [allowed]\], \[[thesis], [allowed]\]\]
- 3 = count(\[\[[mailing], [prohibited]\], \[[sponsored], [allowed]\], \[[thesis], [allowed]\]\])
- every ?P for question(?P): \[[survey]\]
- 1 = count(\[[survey]\])
- every ?Q for request(?Q): \[[mailing], [sponsored], [survey], [thesis]\]
- 4 = count(\[[mailing], [sponsored], [survey], [thesis]\])
- 3 + 1 = 4

### question([survey])

Clause 3, line 29:

?request = [survey], ?purpose = [commercial research], ?decision = [allowed]

- ask([survey], [commercial research], [allowed])

## Derived facts

### question 1(?R, ?S)

- question 1([thesis], [allowed])
- question 1([sponsored], [allowed])
- question 1([mailing], [prohibited])

### decided(?R, ?S)

- decided([thesis], [allowed])
- decided([sponsored], [allowed])
- decided([mailing], [prohibited])

### request(?R)

- request([thesis])
- request([sponsored])
- request([mailing])
- request([survey])

### decision(?R, ?S)

- decision(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`, [allowed])
- decision(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`, [prohibited])
- decision([survey], [undetermined])
- decision([thesis], [allowed])
- decision([sponsored], [allowed])
- decision([mailing], [prohibited])

### `rdf(R, S, T)`

- `rdf(iri('https://example.org/unclear-purpose#evaluation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#EvaluationReport'))`
- `rdf(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#policy'), iri('https://example.org/unclear-purpose#policy'))`
- `rdf(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictStrategy'), iri('http://www.w3.org/ns/odrl/2/prohibit'))`
- `rdf(iri('https://example.org/unclear-purpose#thesis'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Request'))`
- `rdf(iri('https://example.org/unclear-purpose#thesis'), iri('http://www.w3.org/ns/odrl/2/assignee'), iri('https://example.org/unclear-purpose#partner'))`
- `rdf(iri('https://example.org/unclear-purpose#thesis'), iri('http://www.w3.org/ns/odrl/2/action'), iri('http://www.w3.org/ns/odrl/2/use'))`
- `rdf(iri('https://example.org/unclear-purpose#thesis'), iri('http://www.w3.org/ns/odrl/2/target'), iri('https://example.org/unclear-purpose#dataset'))`
- `rdf(iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#subject'), iri('https://example.org/unclear-purpose#partner'))`
- `rdf(iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#state'), iri('https://example.org/unclear-purpose#thesisState'))`
- `rdf(iri('https://example.org/unclear-purpose#sponsored'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Request'))`
- `rdf(iri('https://example.org/unclear-purpose#sponsored'), iri('http://www.w3.org/ns/odrl/2/assignee'), iri('https://example.org/unclear-purpose#partner'))`
- `rdf(iri('https://example.org/unclear-purpose#sponsored'), iri('http://www.w3.org/ns/odrl/2/action'), iri('http://www.w3.org/ns/odrl/2/use'))`
- `rdf(iri('https://example.org/unclear-purpose#sponsored'), iri('http://www.w3.org/ns/odrl/2/target'), iri('https://example.org/unclear-purpose#dataset'))`
- `rdf(iri('https://example.org/unclear-purpose#sponsored'), iri('https://eyereasoner.github.io/eyemind/odrl#subject'), iri('https://example.org/unclear-purpose#partner'))`
- `rdf(iri('https://example.org/unclear-purpose#sponsored'), iri('https://eyereasoner.github.io/eyemind/odrl#state'), iri('https://example.org/unclear-purpose#sponsoredState'))`
- `rdf(iri('https://example.org/unclear-purpose#mailing'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Request'))`
- `rdf(iri('https://example.org/unclear-purpose#mailing'), iri('http://www.w3.org/ns/odrl/2/assignee'), iri('https://example.org/unclear-purpose#partner'))`
- `rdf(iri('https://example.org/unclear-purpose#mailing'), iri('http://www.w3.org/ns/odrl/2/action'), iri('http://www.w3.org/ns/odrl/2/use'))`
- `rdf(iri('https://example.org/unclear-purpose#mailing'), iri('http://www.w3.org/ns/odrl/2/target'), iri('https://example.org/unclear-purpose#dataset'))`
- `rdf(iri('https://example.org/unclear-purpose#mailing'), iri('https://eyereasoner.github.io/eyemind/odrl#subject'), iri('https://example.org/unclear-purpose#partner'))`
- `rdf(iri('https://example.org/unclear-purpose#mailing'), iri('https://eyereasoner.github.io/eyemind/odrl#state'), iri('https://example.org/unclear-purpose#mailingState'))`
- `rdf(iri('https://example.org/unclear-purpose#survey'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Request'))`
- `rdf(iri('https://example.org/unclear-purpose#survey'), iri('http://www.w3.org/ns/odrl/2/assignee'), iri('https://example.org/unclear-purpose#partner'))`
- `rdf(iri('https://example.org/unclear-purpose#survey'), iri('http://www.w3.org/ns/odrl/2/action'), iri('http://www.w3.org/ns/odrl/2/use'))`
- `rdf(iri('https://example.org/unclear-purpose#survey'), iri('http://www.w3.org/ns/odrl/2/target'), iri('https://example.org/unclear-purpose#dataset'))`
- `rdf(iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#subject'), iri('https://example.org/unclear-purpose#partner'))`
- `rdf(iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#state'), iri('https://example.org/unclear-purpose#surveyState'))`
- `rdf(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#validationStatus'), iri('https://eyereasoner.github.io/eyemind/odrl#Valid'))`
- `rdf(iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#permission'), iri('https://example.org/unclear-purpose#research'))`
- `rdf(iri('https://example.org/unclear-purpose#sponsored'), iri('https://eyereasoner.github.io/eyemind/odrl#permission'), iri('https://example.org/unclear-purpose#research'))`
- `rdf(iri('https://example.org/unclear-purpose#mailing'), iri('https://eyereasoner.github.io/eyemind/odrl#prohibition'), iri('https://example.org/unclear-purpose#noMarketing'))`
- `rdf(iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#unmetConstraint'), iri('https://example.org/unclear-purpose#forMarketing'))`
- `rdf(iri('https://example.org/unclear-purpose#sponsored'), iri('https://eyereasoner.github.io/eyemind/odrl#unmetConstraint'), iri('https://example.org/unclear-purpose#forMarketing'))`
- `rdf(iri('https://example.org/unclear-purpose#mailing'), iri('https://eyereasoner.github.io/eyemind/odrl#unmetConstraint'), iri('https://example.org/unclear-purpose#forResearch'))`
- `rdf(iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#openCase'), skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])]))`
- `rdf(skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Case'))`
- `rdf(skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])]), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `rdf(iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#openCase'), skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])]))`
- `rdf(skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Case'))`
- `rdf(skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])]), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`
- `rdf(skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])]), iri('http://www.w3.org/ns/odrl/2/purpose'), iri('https://w3id.org/dpv#CommercialResearch'))`
- `rdf(skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])]), iri('http://www.w3.org/ns/odrl/2/purpose'), iri('https://w3id.org/dpv#DirectMarketing'))`
- `rdf(skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])]), iri('https://eyereasoner.github.io/eyemind/odrl#permission'), iri('https://example.org/unclear-purpose#research'))`
- `rdf(skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])]), iri('https://eyereasoner.github.io/eyemind/odrl#prohibition'), iri('https://example.org/unclear-purpose#noMarketing'))`
- `rdf(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#request'), iri('https://example.org/unclear-purpose#survey'))`
- `rdf(iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`
- `rdf(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#request'), iri('https://example.org/unclear-purpose#thesis'))`
- `rdf(iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `rdf(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#request'), iri('https://example.org/unclear-purpose#sponsored'))`
- `rdf(iri('https://example.org/unclear-purpose#sponsored'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `rdf(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#request'), iri('https://example.org/unclear-purpose#mailing'))`
- `rdf(iri('https://example.org/unclear-purpose#mailing'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`
- `rdf(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#canHappen'), iri('https://example.org/unclear-purpose#thesis'))`
- `rdf(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#canHappen'), iri('https://example.org/unclear-purpose#sponsored'))`
- `rdf(iri('https://example.org/unclear-purpose#evaluation'), iri('https://eyereasoner.github.io/eyemind/odrl#conflictCount'), 0)`

### `odrl_evaluation(R)`

- `odrl_evaluation(iri('https://example.org/unclear-purpose#evaluation'))`

### `odrl_problem(R, S, T, U)`

No answers.

### `odrl_decision(R, S, T)`

- `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`
- `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### `odrl_node(R, S, T)`

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#evaluation'), 'evaluation')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), 'policy')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), 'request')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), 'request')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), 'request')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), 'request')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forResearch'), 'constraint')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forMarketing'), 'constraint')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesisState'), 'state')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsoredState'), 'state')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailingState'), 'state')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#surveyState'), 'state')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('http://www.w3.org/ns/odrl/2/use'), 'action')`

### `odrl_case(R, S, T, U)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#thesis'), [])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`

### `odrl_applies(R, S, T, U, V)`

- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_conflict(R, S, T, U, V, W)`

No answers.

### `odrl_rule_condition(R, S, T, U, V, W, X)`

- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`
- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`
- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`
- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`
- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`
- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`
- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`
- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`
- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`
- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`
- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`
- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`
- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`
- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

### `odrl_unmet_duty(R, S, T, U)`

No answers.

### `odrl_unknown_duty(R, S, T, U, V)`

No answers.

### `odrl_open(R, S)`

- `odrl_open(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'))`

### `odrl_outcome(R, S, T)`

- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`
- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`
- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### `odrl_case_node(R, S, T)`

- `odrl_case_node(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])]))`
- `odrl_case_node(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])]))`

### `odrl_rule(R, S, T, U)`

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_entity(R, S)`

- `odrl_entity(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#partner'))`
- `odrl_entity(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#dataset'))`

### `odrl_alternatives(R, S, T, U, V)`

- `odrl_alternatives(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), iri('https://example.org/unclear-purpose#sponsoredState'), iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'))`
- `odrl_alternatives(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), iri('https://example.org/unclear-purpose#mailingState'), iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'))`
- `odrl_alternatives(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), iri('https://example.org/unclear-purpose#surveyState'), iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'))`

### `odrl_choices(R, S, T)`

- `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), [])`
- `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), [choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])])`
- `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), [choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])])`
- `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), [choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])])`

### `odrl_root_constraint(R, S)`

- `odrl_root_constraint(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forResearch'))`
- `odrl_root_constraint(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forMarketing'))`

### `odrl_tested(R, S)`

- `odrl_tested(iri('https://example.org/unclear-purpose#evaluation'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

### `odrl_candidate(R, S, T, U, V)`

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_retained(R, S, T, U, V)`

- `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_condition(R, S, T, U, V, W)`

- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`

### `odrl_observation(R, S, T, U, V)`

- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#AcademicResearch')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#AcademicResearch')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#CommercialResearch')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#DirectMarketing')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#Advertising')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#CommercialResearch')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#DirectMarketing')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#AcademicResearch')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#AcademicResearch')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#CommercialResearch')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#DirectMarketing')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#Advertising')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#CommercialResearch')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#DirectMarketing')])`

### dpv:broader(?R, ?S)

- dpv:broader(<https://w3id.org/dpv#AcademicResearch>, <https://w3id.org/dpv#ResearchAndDevelopment>)
- dpv:broader([commercial research], <https://w3id.org/dpv#ResearchAndDevelopment>)
- dpv:broader([direct marketing], <https://w3id.org/dpv#Marketing>)
- dpv:broader(<https://w3id.org/dpv#Advertising>, <https://w3id.org/dpv#Marketing>)

### `odrl_atomic(R, S, T, U)`

- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`

### `odrl_required_duty(R, S, T, U)`

No answers.

### question 2(?R, ?S, ?T)

- question 2([survey], [commercial research], [allowed])
- question 2([survey], [direct marketing], [prohibited])

### ask(?R, ?S, ?T)

- ask([survey], [commercial research], [allowed])
- ask([survey], [direct marketing], [prohibited])

### case(?R, ?S)

- case([survey], `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`)
- case([survey], `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`)

### purpose(?R, ?S)

- purpose(<https://example.org/unclear-purpose#thesisState>, <https://w3id.org/dpv#AcademicResearch>)
- purpose(<https://example.org/unclear-purpose#sponsoredState>, `bnode('unclear-purpose-md.ttl', 'b1')`)
- purpose(<https://example.org/unclear-purpose#mailingState>, `bnode('unclear-purpose-md.ttl', 'b2')`)
- purpose(<https://example.org/unclear-purpose#surveyState>, `bnode('unclear-purpose-md.ttl', 'b3')`)
- purpose(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`, [commercial research])
- purpose(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`, [direct marketing])

### check 1 holds(?R, ?S, ?T)

- check 1 holds([survey], [commercial research], [allowed])
- check 1 holds([survey], [direct marketing], [prohibited])

### check 1 fails(?R, ?S, ?T)

No answers.

### check 2 holds(?R, ?S)

- check 2 holds([thesis], [allowed])
- check 2 holds([sponsored], [allowed])
- check 2 holds([mailing], [prohibited])

### question(?R)

- question([survey])

### check 2 fails(?R, ?S)

No answers.

## Calls

### question 1(?A, ?B)

- question 1([thesis], [allowed])
- question 1([sponsored], [allowed])
- question 1([mailing], [prohibited])

### decided(?C, ?D)

- decided([thesis], [allowed])
- decided([sponsored], [allowed])
- decided([mailing], [prohibited])

### request(?E)

- request([thesis])
- request([sponsored])
- request([mailing])
- request([survey])

### decision([thesis], ?F)

- decision([thesis], [allowed])

### decision([sponsored], ?F)

- decision([sponsored], [allowed])

### decision([mailing], ?F)

- decision([mailing], [prohibited])

### decision([survey], ?F)

- decision([survey], [undetermined])

### md:resource([thesis])

Yes.

### md:resource([sponsored])

Yes.

### md:resource([mailing])

Yes.

### md:resource([survey])

Yes.

### `rdf(G, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Request'))`

- `rdf(iri('https://example.org/unclear-purpose#thesis'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Request'))`
- `rdf(iri('https://example.org/unclear-purpose#sponsored'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Request'))`
- `rdf(iri('https://example.org/unclear-purpose#mailing'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Request'))`
- `rdf(iri('https://example.org/unclear-purpose#survey'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://eyereasoner.github.io/eyemind/odrl#Request'))`

### `odrl_evaluation(H)`

- `odrl_evaluation(iri('https://example.org/unclear-purpose#evaluation'))`

### `odrl_syntax_error(iri('https://example.org/unclear-purpose#evaluation'))`

No.

### `odrl_problem(iri('https://example.org/unclear-purpose#evaluation'), _8, _9, _10)`

No answers.

### `odrl_syntax_error(L)`

No answers.

### `odrl_problem(M, _13, _14, _15)`

No answers.

### `odrl_decision(Q, R, S)`

- `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`
- `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### `odrl_resource(iri('https://example.org/unclear-purpose#survey'))`

Yes.

### `odrl_resource(iri('https://example.org/unclear-purpose#thesis'))`

Yes.

### `odrl_resource(iri('https://example.org/unclear-purpose#sponsored'))`

Yes.

### `odrl_resource(iri('https://example.org/unclear-purpose#mailing'))`

Yes.

### `odrl_decision(T, U, iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

- `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_decision(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### `odrl_node(V, W, 'request')`

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), 'request')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), 'request')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), 'request')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), 'request')`

### `odrl_shared(X, Y, applies(Z, A1, 'permission'))`

- `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`
- `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`
- `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`

### `odrl_case(B1, C1, D1, _30)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#thesis'), [])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), applies(F1, G1, 'permission'))`

- `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), H1, I1, 'permission')`

- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

### `odrl_lacks(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`

No.

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), J1, _36)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#thesis'), [])`

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`

Yes.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

Yes.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), applies(F1, G1, 'permission'))`

- `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), L1, M1, 'permission')`

- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

### `odrl_lacks(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`

No.

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), N1, _40)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`

Yes.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

Yes.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`

Yes.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

Yes.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), applies(F1, G1, 'permission'))`

- `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), P1, Q1, 'permission')`

- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), applies(F1, G1, 'permission'))`

No answers.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), R1, S1, 'permission')`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), applies(F1, G1, 'permission'))`

No answers.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), T1, U1, 'permission')`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), applies(F1, G1, 'permission'))`

- `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), V1, W1, 'permission')`

- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

### `odrl_lacks(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`

Yes.

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), X1, _50)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`

Yes.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

Yes.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission'))`

No.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

No.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), applies(F1, G1, 'permission'))`

No answers.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), Z1, A2, 'permission')`

No answers.

### `odrl_shared(B2, C2, applies(D2, E2, 'prohibition'))`

- `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition'))`
- `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition'))`

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), applies(F2, G2, 'prohibition'))`

No answers.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), H2, I2, 'prohibition')`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), applies(F2, G2, 'prohibition'))`

No answers.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), J2, K2, 'prohibition')`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), applies(F2, G2, 'prohibition'))`

No answers.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), L2, M2, 'prohibition')`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), applies(F2, G2, 'prohibition'))`

- `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition'))`

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), N2, O2, 'prohibition')`

- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_lacks(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition'))`

No.

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), P2, _68)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition'))`

Yes.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

Yes.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition'))`

Yes.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

Yes.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), applies(F2, G2, 'prohibition'))`

- `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition'))`

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), R2, S2, 'prohibition')`

- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), applies(F2, G2, 'prohibition'))`

No answers.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), T2, U2, 'prohibition')`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), applies(F2, G2, 'prohibition'))`

- `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition'))`

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), V2, W2, 'prohibition')`

- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_lacks(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition'))`

Yes.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition'))`

No.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

No.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), applies(iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition'))`

Yes.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

Yes.

### `odrl_void_policy(X2, Y2)`

No answers.

### `odrl_conflict(Z2, A3, B3, C3, B3, D3)`

No answers.

### `odrl_shared(E3, F3, condition(G3, H3, 'unmet', I3, J3))`

- `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`
- `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`
- `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`
- `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), condition(iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`
- `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), condition(iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), condition(K3, L3, 'unmet', M3, N3))`

- `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), O3, P3, 'unmet', Q3, R3)`

- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

### `odrl_lacks(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

No.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

Yes.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Yes.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), condition(K3, L3, 'unmet', M3, N3))`

- `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), S3, T3, 'unmet', U3, V3)`

- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

### `odrl_lacks(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

No.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

Yes.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Yes.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

Yes.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Yes.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), condition(K3, L3, 'unmet', M3, N3))`

- `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), W3, X3, 'unmet', Y3, Z3)`

- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), condition(K3, L3, 'unmet', M3, N3))`

- `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), condition(iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), A4, B4, 'unmet', C4, D4)`

- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

### `odrl_lacks(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), condition(iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

No.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), condition(iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

Yes.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Yes.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), condition(iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

Yes.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Yes.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), condition(K3, L3, 'unmet', M3, N3))`

- `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), condition(iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), E4, F4, 'unmet', G4, H4)`

- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), condition(K3, L3, 'unmet', M3, N3))`

- `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), I4, J4, 'unmet', K4, L4)`

- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

### `odrl_lacks(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

Yes.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

Yes.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Yes.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), condition(iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

No.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

No.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), condition(K3, L3, 'unmet', M3, N3))`

- `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), condition(iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), M4, N4, 'unmet', O4, P4)`

- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

### `odrl_lacks(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), condition(iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

Yes.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), condition(iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

No.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

No.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), condition(iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose')))`

Yes.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Yes.

### `odrl_shared(Q4, R4, condition(S4, T4, 'unknown', U4, V4))`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), condition(W4, X4, 'unknown', Y4, Z4))`

No answers.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), A5, B5, 'unknown', C5, D5)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), condition(W4, X4, 'unknown', Y4, Z4))`

No answers.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), E5, F5, 'unknown', G5, H5)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), condition(W4, X4, 'unknown', Y4, Z4))`

No answers.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), I5, J5, 'unknown', K5, L5)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), condition(W4, X4, 'unknown', Y4, Z4))`

No answers.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), M5, N5, 'unknown', O5, P5)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), condition(W4, X4, 'unknown', Y4, Z4))`

No answers.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), Q5, R5, 'unknown', S5, T5)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), condition(W4, X4, 'unknown', Y4, Z4))`

No answers.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), U5, V5, 'unknown', W5, X5)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), condition(W4, X4, 'unknown', Y4, Z4))`

No answers.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), Y5, Z5, 'unknown', A6, B6)`

No answers.

### `odrl_shared(C6, D6, unmet_duty(E6, F6))`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), unmet_duty(G6, H6))`

No answers.

### `odrl_unmet_duty(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), I6, J6)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), unmet_duty(G6, H6))`

No answers.

### `odrl_unmet_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), K6, L6)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), unmet_duty(G6, H6))`

No answers.

### `odrl_unmet_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), M6, N6)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), unmet_duty(G6, H6))`

No answers.

### `odrl_unmet_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), O6, P6)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), unmet_duty(G6, H6))`

No answers.

### `odrl_unmet_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), Q6, R6)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), unmet_duty(G6, H6))`

No answers.

### `odrl_unmet_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), S6, T6)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), unmet_duty(G6, H6))`

No answers.

### `odrl_unmet_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), U6, V6)`

No answers.

### `odrl_shared(W6, X6, unknown_duty(Y6, Z6, A7))`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), unknown_duty(B7, C7, D7))`

No answers.

### `odrl_unknown_duty(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), E7, F7, G7)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), unknown_duty(B7, C7, D7))`

No answers.

### `odrl_unknown_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), H7, I7, J7)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), unknown_duty(B7, C7, D7))`

No answers.

### `odrl_unknown_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), K7, L7, M7)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), unknown_duty(B7, C7, D7))`

No answers.

### `odrl_unknown_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), N7, O7, P7)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), unknown_duty(B7, C7, D7))`

No answers.

### `odrl_unknown_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), Q7, R7, S7)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), unknown_duty(B7, C7, D7))`

No answers.

### `odrl_unknown_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), T7, U7, V7)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), unknown_duty(B7, C7, D7))`

No answers.

### `odrl_unknown_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), W7, X7, Y7)`

No answers.

### `odrl_problem(Z7, A8, B8, C8)`

No answers.

### `odrl_shared(D8, E8, conflict(F8, G8, H8, I8))`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), conflict(J8, K8, L8, M8))`

No answers.

### `odrl_conflict(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), N8, O8, P8, Q8)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), conflict(J8, K8, L8, M8))`

No answers.

### `odrl_conflict(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), R8, S8, T8, U8)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), conflict(J8, K8, L8, M8))`

No answers.

### `odrl_conflict(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), V8, W8, X8, Y8)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), conflict(J8, K8, L8, M8))`

No answers.

### `odrl_conflict(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), Z8, A9, B9, C9)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), conflict(J8, K8, L8, M8))`

No answers.

### `odrl_conflict(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), D9, E9, F9, G9)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), conflict(J8, K8, L8, M8))`

No answers.

### `odrl_conflict(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), H9, I9, J9, K9)`

No answers.

### `odrl_finding(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), conflict(J8, K8, L8, M8))`

No answers.

### `odrl_conflict(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), L9, M9, N9, O9)`

No answers.

### `odrl_shared(iri('https://example.org/unclear-purpose#evaluation'), P9, conflict(Q9, R9, S9, T9))`

No answers.

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), U9, V9, _256)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#thesis'), [])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`

### `odrl_count([], X9)`

- `odrl_count([], 0)`

### `odrl_open(Y9, Z9)`

- `odrl_open(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'))`

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), A10, B10)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`

### `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), C10)`

- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), C10)`

- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### `odrl_case_node(D10, E10, F10)`

- `odrl_case_node(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])]))`
- `odrl_case_node(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])]))`

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), _266, case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), H10)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`

### `odrl_member(chosen(I10, J10, K10), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`

- `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch')), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`

### `odrl_member(chosen(L10, M10, N10), [])`

No answers.

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), _266, case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), H10)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`

### `odrl_member(chosen(I10, J10, K10), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`

- `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing')), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`

### `odrl_node(O10, P10, Q10)`

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#evaluation'), 'evaluation')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), 'policy')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), 'request')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), 'request')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), 'request')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), 'request')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forResearch'), 'constraint')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forMarketing'), 'constraint')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesisState'), 'state')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsoredState'), 'state')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailingState'), 'state')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#surveyState'), 'state')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('http://www.w3.org/ns/odrl/2/use'), 'action')`

### `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#Evaluation')], R10)`

- `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#Evaluation')], 1)`

### `odrl_count([iri('https://example.org/unclear-purpose#policy')], R10)`

- `odrl_count([iri('https://example.org/unclear-purpose#policy')], 1)`

### `odrl_count([iri('https://example.org/unclear-purpose#mailing'), iri('https://example.org/unclear-purpose#sponsored'), iri('https://example.org/unclear-purpose#survey'), iri('https://example.org/unclear-purpose#thesis')], R10)`

- `odrl_count([iri('https://example.org/unclear-purpose#mailing'), iri('https://example.org/unclear-purpose#sponsored'), iri('https://example.org/unclear-purpose#survey'), iri('https://example.org/unclear-purpose#thesis')], 4)`

### `odrl_count([iri('https://example.org/unclear-purpose#sponsored'), iri('https://example.org/unclear-purpose#survey'), iri('https://example.org/unclear-purpose#thesis')], S10)`

- `odrl_count([iri('https://example.org/unclear-purpose#sponsored'), iri('https://example.org/unclear-purpose#survey'), iri('https://example.org/unclear-purpose#thesis')], 3)`

### `odrl_count([iri('https://example.org/unclear-purpose#survey'), iri('https://example.org/unclear-purpose#thesis')], T10)`

- `odrl_count([iri('https://example.org/unclear-purpose#survey'), iri('https://example.org/unclear-purpose#thesis')], 2)`

### `odrl_count([iri('https://example.org/unclear-purpose#thesis')], U10)`

- `odrl_count([iri('https://example.org/unclear-purpose#thesis')], 1)`

### `odrl_count([iri('http://www.w3.org/ns/odrl/2/prohibit')], R10)`

- `odrl_count([iri('http://www.w3.org/ns/odrl/2/prohibit')], 1)`

### `odrl_count([iri('http://www.w3.org/ns/odrl/2/Set')], R10)`

- `odrl_count([iri('http://www.w3.org/ns/odrl/2/Set')], 1)`

### `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#SnapshotProfile')], R10)`

- `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#SnapshotProfile')], 1)`

### `odrl_count([iri('https://example.org/unclear-purpose#research')], R10)`

- `odrl_count([iri('https://example.org/unclear-purpose#research')], 1)`

### `odrl_count([iri('https://example.org/unclear-purpose#noMarketing')], R10)`

- `odrl_count([iri('https://example.org/unclear-purpose#noMarketing')], 1)`

### `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#Request')], R10)`

- `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#Request')], 1)`

### `odrl_count([iri('https://example.org/unclear-purpose#partner')], R10)`

- `odrl_count([iri('https://example.org/unclear-purpose#partner')], 1)`

### `odrl_count([iri('http://www.w3.org/ns/odrl/2/use')], R10)`

- `odrl_count([iri('http://www.w3.org/ns/odrl/2/use')], 1)`

### `odrl_count([iri('https://example.org/unclear-purpose#dataset')], R10)`

- `odrl_count([iri('https://example.org/unclear-purpose#dataset')], 1)`

### `odrl_count([iri('https://example.org/unclear-purpose#thesisState')], R10)`

- `odrl_count([iri('https://example.org/unclear-purpose#thesisState')], 1)`

### `odrl_count([iri('https://example.org/unclear-purpose#sponsoredState')], R10)`

- `odrl_count([iri('https://example.org/unclear-purpose#sponsoredState')], 1)`

### `odrl_count([iri('https://example.org/unclear-purpose#mailingState')], R10)`

- `odrl_count([iri('https://example.org/unclear-purpose#mailingState')], 1)`

### `odrl_count([iri('https://example.org/unclear-purpose#surveyState')], R10)`

- `odrl_count([iri('https://example.org/unclear-purpose#surveyState')], 1)`

### `odrl_count([iri('https://example.org/unclear-purpose#forResearch')], R10)`

- `odrl_count([iri('https://example.org/unclear-purpose#forResearch')], 1)`

### `odrl_count([iri('https://example.org/unclear-purpose#forMarketing')], R10)`

- `odrl_count([iri('https://example.org/unclear-purpose#forMarketing')], 1)`

### `odrl_count([iri('http://www.w3.org/ns/odrl/2/purpose')], R10)`

- `odrl_count([iri('http://www.w3.org/ns/odrl/2/purpose')], 1)`

### `odrl_count([iri('http://www.w3.org/ns/odrl/2/isA')], R10)`

- `odrl_count([iri('http://www.w3.org/ns/odrl/2/isA')], 1)`

### `odrl_count([iri('https://w3id.org/dpv#ResearchAndDevelopment')], R10)`

- `odrl_count([iri('https://w3id.org/dpv#ResearchAndDevelopment')], 1)`

### `odrl_count([iri('https://w3id.org/dpv#Marketing')], R10)`

- `odrl_count([iri('https://w3id.org/dpv#Marketing')], 1)`

### `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#State')], R10)`

- `odrl_count([iri('https://eyereasoner.github.io/eyemind/odrl#State')], 1)`

### `odrl_value('type', iri('https://eyereasoner.github.io/eyemind/odrl#Evaluation'))`

Yes.

### `odrl_value('resource', iri('https://example.org/unclear-purpose#policy'))`

Yes.

### `odrl_resource(iri('https://example.org/unclear-purpose#policy'))`

Yes.

### `odrl_value('resource', iri('https://example.org/unclear-purpose#thesis'))`

Yes.

### `odrl_value('resource', iri('https://example.org/unclear-purpose#sponsored'))`

Yes.

### `odrl_value('resource', iri('https://example.org/unclear-purpose#mailing'))`

Yes.

### `odrl_value('resource', iri('https://example.org/unclear-purpose#survey'))`

Yes.

### `odrl_value('strategy', iri('http://www.w3.org/ns/odrl/2/prohibit'))`

Yes.

### `odrl_value('type', iri('http://www.w3.org/ns/odrl/2/Set'))`

Yes.

### `odrl_value('profile', iri('https://eyereasoner.github.io/eyemind/odrl#SnapshotProfile'))`

Yes.

### `odrl_value('resource', iri('https://example.org/unclear-purpose#research'))`

Yes.

### `odrl_resource(iri('https://example.org/unclear-purpose#research'))`

Yes.

### `odrl_value('resource', iri('https://example.org/unclear-purpose#noMarketing'))`

Yes.

### `odrl_resource(iri('https://example.org/unclear-purpose#noMarketing'))`

Yes.

### `odrl_value('type', iri('https://eyereasoner.github.io/eyemind/odrl#Request'))`

Yes.

### `odrl_value('resource', iri('https://example.org/unclear-purpose#partner'))`

Yes.

### `odrl_resource(iri('https://example.org/unclear-purpose#partner'))`

Yes.

### `odrl_value('iri', iri('http://www.w3.org/ns/odrl/2/use'))`

Yes.

### `odrl_value('resource', iri('https://example.org/unclear-purpose#dataset'))`

Yes.

### `odrl_resource(iri('https://example.org/unclear-purpose#dataset'))`

Yes.

### `odrl_value('resource', iri('https://example.org/unclear-purpose#thesisState'))`

Yes.

### `odrl_resource(iri('https://example.org/unclear-purpose#thesisState'))`

Yes.

### `odrl_value('resource', iri('https://example.org/unclear-purpose#sponsoredState'))`

Yes.

### `odrl_resource(iri('https://example.org/unclear-purpose#sponsoredState'))`

Yes.

### `odrl_value('resource', iri('https://example.org/unclear-purpose#mailingState'))`

Yes.

### `odrl_resource(iri('https://example.org/unclear-purpose#mailingState'))`

Yes.

### `odrl_value('resource', iri('https://example.org/unclear-purpose#surveyState'))`

Yes.

### `odrl_resource(iri('https://example.org/unclear-purpose#surveyState'))`

Yes.

### `odrl_value('resource', iri('https://example.org/unclear-purpose#forResearch'))`

Yes.

### `odrl_resource(iri('https://example.org/unclear-purpose#forResearch'))`

Yes.

### `odrl_value('resource', iri('https://example.org/unclear-purpose#forMarketing'))`

Yes.

### `odrl_resource(iri('https://example.org/unclear-purpose#forMarketing'))`

Yes.

### `odrl_value('iri', iri('http://www.w3.org/ns/odrl/2/purpose'))`

Yes.

### `odrl_value('operator', iri('http://www.w3.org/ns/odrl/2/isA'))`

Yes.

### `odrl_value('scalar', iri('https://w3id.org/dpv#ResearchAndDevelopment'))`

Yes.

### `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), _281, _282)`

- `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), 'iri', 'https://w3id.org/dpv#ResearchAndDevelopment')`

### `odrl_value('scalar', iri('https://w3id.org/dpv#Marketing'))`

Yes.

### `odrl_scalar(iri('https://w3id.org/dpv#Marketing'), _283, _284)`

- `odrl_scalar(iri('https://w3id.org/dpv#Marketing'), 'iri', 'https://w3id.org/dpv#Marketing')`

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

### `odrl_known_field('policy', iri('http://www.w3.org/ns/odrl/2/conflict'))`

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

### `odrl_known_field('permission', iri('http://www.w3.org/ns/odrl/2/assignee'))`

Yes.

### `odrl_known_field('permission', iri('http://www.w3.org/ns/odrl/2/action'))`

Yes.

### `odrl_known_field('permission', iri('http://www.w3.org/ns/odrl/2/target'))`

Yes.

### `odrl_known_field('permission', iri('http://www.w3.org/ns/odrl/2/constraint'))`

Yes.

### `odrl_known_field('prohibition', iri('http://www.w3.org/ns/odrl/2/assignee'))`

Yes.

### `odrl_known_field('prohibition', iri('http://www.w3.org/ns/odrl/2/action'))`

Yes.

### `odrl_known_field('prohibition', iri('http://www.w3.org/ns/odrl/2/target'))`

Yes.

### `odrl_known_field('prohibition', iri('http://www.w3.org/ns/odrl/2/constraint'))`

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

### `odrl_known_field('state', iri('http://www.w3.org/ns/odrl/2/purpose'))`

Yes.

### `odrl_node(Z10, A11, 'policy')`

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), 'policy')`

### `odrl_has_rule(iri('https://example.org/unclear-purpose#policy'))`

Yes.
Yes.

### `odrl_node(B11, C11, 'logical')`

No answers.

### `odrl_count([iri('https://example.org/unclear-purpose#evaluation')], D11)`

- `odrl_count([iri('https://example.org/unclear-purpose#evaluation')], 1)`

### `odrl_rule(E11, F11, G11, 'permission')`

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

### `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), H11, iri('https://example.org/unclear-purpose#research'), 'prohibition')`

No answers.

### `odrl_entity(I11, J11)`

- `odrl_entity(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#partner'))`
- `odrl_entity(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#dataset'))`

### `odrl_alternatives(K11, L11, M11, N11, O11)`

- `odrl_alternatives(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), iri('https://example.org/unclear-purpose#sponsoredState'), iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'))`
- `odrl_alternatives(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), iri('https://example.org/unclear-purpose#mailingState'), iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'))`
- `odrl_alternatives(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), iri('https://example.org/unclear-purpose#surveyState'), iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'))`

### `odrl_one_of(bnode('unclear-purpose-md.ttl', 'b1'), _301)`

- `odrl_one_of(bnode('unclear-purpose-md.ttl', 'b1'), [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])`

### `odrl_values(bnode('unclear-purpose-md.ttl', 'list1'), 64, Q11)`

- `odrl_values(bnode('unclear-purpose-md.ttl', 'list1'), 64, [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])`

### `odrl_scalar(iri('https://w3id.org/dpv#AcademicResearch'), _303, _304)`

- `odrl_scalar(iri('https://w3id.org/dpv#AcademicResearch'), 'iri', 'https://w3id.org/dpv#AcademicResearch')`

### `odrl_values(bnode('unclear-purpose-md.ttl', 'list2'), 63, T11)`

- `odrl_values(bnode('unclear-purpose-md.ttl', 'list2'), 63, [iri('https://w3id.org/dpv#CommercialResearch')])`

### `odrl_scalar(iri('https://w3id.org/dpv#CommercialResearch'), _306, _307)`

- `odrl_scalar(iri('https://w3id.org/dpv#CommercialResearch'), 'iri', 'https://w3id.org/dpv#CommercialResearch')`

### `odrl_values(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 62, W11)`

- `odrl_values(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 62, [])`

### `odrl_member(iri('https://w3id.org/dpv#CommercialResearch'), [])`

No.

### `odrl_member(iri('https://w3id.org/dpv#AcademicResearch'), [iri('https://w3id.org/dpv#CommercialResearch')])`

No.

### `odrl_member(iri('https://w3id.org/dpv#AcademicResearch'), [])`

No.

### `odrl_one_of(bnode('unclear-purpose-md.ttl', 'b2'), _301)`

- `odrl_one_of(bnode('unclear-purpose-md.ttl', 'b2'), [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])`

### `odrl_values(bnode('unclear-purpose-md.ttl', 'list3'), 64, X11)`

- `odrl_values(bnode('unclear-purpose-md.ttl', 'list3'), 64, [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])`

### `odrl_scalar(iri('https://w3id.org/dpv#DirectMarketing'), _310, _311)`

- `odrl_scalar(iri('https://w3id.org/dpv#DirectMarketing'), 'iri', 'https://w3id.org/dpv#DirectMarketing')`

### `odrl_values(bnode('unclear-purpose-md.ttl', 'list4'), 63, A12)`

- `odrl_values(bnode('unclear-purpose-md.ttl', 'list4'), 63, [iri('https://w3id.org/dpv#Advertising')])`

### `odrl_scalar(iri('https://w3id.org/dpv#Advertising'), _313, _314)`

- `odrl_scalar(iri('https://w3id.org/dpv#Advertising'), 'iri', 'https://w3id.org/dpv#Advertising')`

### `odrl_member(iri('https://w3id.org/dpv#Advertising'), [])`

No.

### `odrl_member(iri('https://w3id.org/dpv#DirectMarketing'), [iri('https://w3id.org/dpv#Advertising')])`

No.

### `odrl_member(iri('https://w3id.org/dpv#DirectMarketing'), [])`

No.

### `odrl_one_of(bnode('unclear-purpose-md.ttl', 'b3'), _301)`

- `odrl_one_of(bnode('unclear-purpose-md.ttl', 'b3'), [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])`

### `odrl_values(bnode('unclear-purpose-md.ttl', 'list5'), 64, D12)`

- `odrl_values(bnode('unclear-purpose-md.ttl', 'list5'), 64, [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])`

### `odrl_values(bnode('unclear-purpose-md.ttl', 'list6'), 63, E12)`

- `odrl_values(bnode('unclear-purpose-md.ttl', 'list6'), 63, [iri('https://w3id.org/dpv#DirectMarketing')])`

### `odrl_member(iri('https://w3id.org/dpv#CommercialResearch'), [iri('https://w3id.org/dpv#DirectMarketing')])`

No.

### `odrl_choices(F12, G12, H12)`

- `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), [])`
- `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), [choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])])`
- `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), [choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])])`
- `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), [choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])])`

### `odrl_cases([], I12)`

- `odrl_cases([], 1)`

### `odrl_cases([choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])], I12)`

- `odrl_cases([choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])], 2)`

### `odrl_count([iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')], J12)`

- `odrl_count([iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')], 2)`

### `odrl_count([iri('https://w3id.org/dpv#CommercialResearch')], K12)`

- `odrl_count([iri('https://w3id.org/dpv#CommercialResearch')], 1)`

### `odrl_cases([choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])], I12)`

- `odrl_cases([choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])], 2)`

### `odrl_count([iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')], L12)`

- `odrl_count([iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')], 2)`

### `odrl_count([iri('https://w3id.org/dpv#Advertising')], M12)`

- `odrl_count([iri('https://w3id.org/dpv#Advertising')], 1)`

### `odrl_cases([choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])], I12)`

- `odrl_cases([choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])], 2)`

### `odrl_count([iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')], N12)`

- `odrl_count([iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')], 2)`

### `odrl_count([iri('https://w3id.org/dpv#DirectMarketing')], O12)`

- `odrl_count([iri('https://w3id.org/dpv#DirectMarketing')], 1)`

### `odrl_node(P12, Q12, 'constraint')`

- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forResearch'), 'constraint')`
- `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forMarketing'), 'constraint')`

### `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), R12, S12)`

- `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), 'iri', 'https://w3id.org/dpv#ResearchAndDevelopment')`

### `odrl_order_kind(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri')`

Yes.

### `odrl_scalar(iri('https://w3id.org/dpv#Marketing'), R12, S12)`

- `odrl_scalar(iri('https://w3id.org/dpv#Marketing'), 'iri', 'https://w3id.org/dpv#Marketing')`

### `odrl_rule(T12, U12, V12, W12)`

- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_rule(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_root_constraint(X12, Y12)`

- `odrl_root_constraint(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forResearch'))`
- `odrl_root_constraint(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forMarketing'))`

### `odrl_alternatives(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), Z12, A13, B13)`

No answers.

### `odrl_alternatives(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), Z12, A13, B13)`

- `odrl_alternatives(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), iri('https://example.org/unclear-purpose#sponsoredState'), iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'))`

### `odrl_tested(iri('https://example.org/unclear-purpose#evaluation'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

Yes.

### `odrl_one_of(bnode('unclear-purpose-md.ttl', 'b1'), C13)`

- `odrl_one_of(bnode('unclear-purpose-md.ttl', 'b1'), [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])`

### `odrl_alternatives(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), Z12, A13, B13)`

- `odrl_alternatives(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), iri('https://example.org/unclear-purpose#mailingState'), iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'))`

### `odrl_one_of(bnode('unclear-purpose-md.ttl', 'b2'), C13)`

- `odrl_one_of(bnode('unclear-purpose-md.ttl', 'b2'), [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])`

### `odrl_alternatives(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), Z12, A13, B13)`

- `odrl_alternatives(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), iri('https://example.org/unclear-purpose#surveyState'), iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'))`

### `odrl_one_of(bnode('unclear-purpose-md.ttl', 'b3'), C13)`

- `odrl_one_of(bnode('unclear-purpose-md.ttl', 'b3'), [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])`

### `odrl_result(D13, E13, F13)`

- `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`
- `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`
- `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), G13)`

- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), G13)`

- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), G13)`

- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), G13)`

- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), G13)`

- `odrl_outcome(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### `odrl_open(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'))`

No.

### `odrl_open(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'))`

No.

### `odrl_open(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'))`

No.

### `odrl_open(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'))`

Yes.

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), _345, _346)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#thesis'), [])`

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), _345, _346)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), _345, _346)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), _345, _346)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`

### `odrl_case(J13, _348, L13, _350)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#thesis'), [])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`

### `odrl_blocked(iri('https://example.org/unclear-purpose#evaluation'))`

No.

### `odrl_void_policy(iri('https://example.org/unclear-purpose#evaluation'), _351)`

No answers.

### `odrl_conflict(iri('https://example.org/unclear-purpose#evaluation'), O13, P13, Q13, P13, R13)`

No answers.

### `odrl_uncertain(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'))`

No.

### `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), S13, T13, U13)`

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_failed(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'))`

No.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'), _359, 'unmet', _360, _361)`

No answers.

### `odrl_unmet_duty(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'), _362)`

No answers.

### `odrl_unknown(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'))`

No.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'), _363, 'unknown', _364, _365)`

No answers.

### `odrl_unknown_duty(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'), _366, _367)`

No answers.

### `odrl_failed(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#noMarketing'))`

Yes.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#noMarketing'), _368, 'unmet', _369, _370)`

- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

### `odrl_unmet_duty(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#noMarketing'), _371)`

No answers.

### `odrl_uncertain(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]))`

No.

### `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), I14, J14, K14)`

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_failed(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'))`

No.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'), _375, 'unmet', _376, _377)`

No answers.

### `odrl_unmet_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'), _378)`

No answers.

### `odrl_unknown(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'))`

No.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'), _379, 'unknown', _380, _381)`

No answers.

### `odrl_unknown_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'), _382, _383)`

No answers.

### `odrl_failed(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'))`

Yes.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), _384, 'unmet', _385, _386)`

- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

### `odrl_unmet_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), _387)`

No answers.

### `odrl_uncertain(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]))`

No.

### `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), Y14, Z14, A15)`

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_failed(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'))`

No.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), _391, 'unmet', _392, _393)`

No answers.

### `odrl_unmet_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), _394)`

No answers.

### `odrl_unknown(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'))`

No.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), _395, 'unknown', _396, _397)`

No answers.

### `odrl_unknown_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), _398, _399)`

No answers.

### `odrl_failed(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'))`

Yes.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), _400, 'unmet', _401, _402)`

- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

### `odrl_unmet_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), _403)`

No answers.

### `odrl_uncertain(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]))`

No.

### `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), O15, P15, Q15)`

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_failed(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'))`

Yes.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), _407, 'unmet', _408, _409)`

- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

### `odrl_unmet_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), _410)`

No answers.

### `odrl_failed(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'))`

No.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), _411, 'unmet', _412, _413)`

No answers.

### `odrl_unmet_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), _414)`

No answers.

### `odrl_unknown(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'))`

No.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), _415, 'unknown', _416, _417)`

No answers.

### `odrl_unknown_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), _418, _419)`

No answers.

### `odrl_uncertain(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]))`

No.

### `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), E16, F16, G16)`

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_failed(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#research'))`

Yes.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#research'), _423, 'unmet', _424, _425)`

- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

### `odrl_unmet_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#research'), _426)`

No answers.

### `odrl_failed(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'))`

No.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'), _427, 'unmet', _428, _429)`

No answers.

### `odrl_unmet_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'), _430)`

No answers.

### `odrl_unknown(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'))`

No.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'), _431, 'unknown', _432, _433)`

No answers.

### `odrl_unknown_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'), _434, _435)`

No answers.

### `odrl_uncertain(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]))`

No.

### `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), U16, V16, W16)`

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_failed(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'))`

No.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), _439, 'unmet', _440, _441)`

No answers.

### `odrl_unmet_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), _442)`

No answers.

### `odrl_unknown(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'))`

No.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), _443, 'unknown', _444, _445)`

No answers.

### `odrl_unknown_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), _446, _447)`

No answers.

### `odrl_failed(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'))`

Yes.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), _448, 'unmet', _449, _450)`

- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

### `odrl_unmet_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), _451)`

No answers.

### `odrl_uncertain(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]))`

No.

### `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), K17, L17, M17)`

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_failed(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'))`

Yes.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), _455, 'unmet', _456, _457)`

- `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'), iri('http://www.w3.org/ns/odrl/2/purpose'))`

### `odrl_unmet_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), _458)`

No answers.

### `odrl_failed(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'))`

No.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), _459, 'unmet', _460, _461)`

No answers.

### `odrl_unmet_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), _462)`

No answers.

### `odrl_unknown(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'))`

No.

### `odrl_rule_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), _463, 'unknown', _464, _465)`

No answers.

### `odrl_unknown_duty(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), _466, _467)`

No answers.

### `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), 'permission')`

Yes.

### `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), _468, _469, 'permission')`

- `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

### `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), 'prohibition')`

No.

### `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), _470, _471, 'prohibition')`

No answers.

### `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), 'permission')`

Yes.

### `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), _472, _473, 'permission')`

- `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

### `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), 'prohibition')`

No.

### `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), _474, _475, 'prohibition')`

No answers.

### `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), 'permission')`

Yes.

### `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), _476, _477, 'permission')`

- `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

### `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), 'prohibition')`

No.

### `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), _478, _479, 'prohibition')`

No answers.

### `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), 'permission')`

No.

### `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), _480, _481, 'permission')`

No answers.

### `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), 'permission')`

No.

### `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), _482, _483, 'permission')`

No answers.

### `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), 'permission')`

Yes.

### `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), _484, _485, 'permission')`

- `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

### `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), 'prohibition')`

No.

### `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), _486, _487, 'prohibition')`

No answers.

### `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), 'permission')`

No.

### `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), _488, _489, 'permission')`

No answers.

### `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), 'prohibition')`

Yes.

### `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), _490, _491, 'prohibition')`

- `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), 'prohibition')`

Yes.

### `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), _492, _493, 'prohibition')`

- `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_retained_kind(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), 'prohibition')`

Yes.

### `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), _494, _495, 'prohibition')`

- `odrl_retained(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_choices(C19, D19, [])`

- `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), [])`

### `odrl_choices(E19, F19, [G19, ...H19])`

- `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), [choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])])`
- `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), [choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])])`
- `odrl_choices(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), [choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])])`

### `odrl_pick([choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])], I19)`

- `odrl_pick([choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])], [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`
- `odrl_pick([choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])], [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`

### `odrl_member(J19, [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])`

- `odrl_member(iri('https://w3id.org/dpv#AcademicResearch'), [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])`
- `odrl_member(iri('https://w3id.org/dpv#CommercialResearch'), [iri('https://w3id.org/dpv#AcademicResearch'), iri('https://w3id.org/dpv#CommercialResearch')])`

### `odrl_member(K19, [iri('https://w3id.org/dpv#CommercialResearch')])`

- `odrl_member(iri('https://w3id.org/dpv#CommercialResearch'), [iri('https://w3id.org/dpv#CommercialResearch')])`

### `odrl_member(L19, [])`

No answers.

### `odrl_pick([], M19)`

- `odrl_pick([], [])`

### `odrl_pick([choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])], I19)`

- `odrl_pick([choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])], [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`
- `odrl_pick([choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])], [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`

### `odrl_member(N19, [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])`

- `odrl_member(iri('https://w3id.org/dpv#DirectMarketing'), [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])`
- `odrl_member(iri('https://w3id.org/dpv#Advertising'), [iri('https://w3id.org/dpv#DirectMarketing'), iri('https://w3id.org/dpv#Advertising')])`

### `odrl_member(O19, [iri('https://w3id.org/dpv#Advertising')])`

- `odrl_member(iri('https://w3id.org/dpv#Advertising'), [iri('https://w3id.org/dpv#Advertising')])`

### `odrl_pick([choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])], I19)`

- `odrl_pick([choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])], [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`
- `odrl_pick([choice(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])], [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`

### `odrl_member(P19, [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])`

- `odrl_member(iri('https://w3id.org/dpv#CommercialResearch'), [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])`
- `odrl_member(iri('https://w3id.org/dpv#DirectMarketing'), [iri('https://w3id.org/dpv#CommercialResearch'), iri('https://w3id.org/dpv#DirectMarketing')])`

### `odrl_member(Q19, [iri('https://w3id.org/dpv#DirectMarketing')])`

- `odrl_member(iri('https://w3id.org/dpv#DirectMarketing'), [iri('https://w3id.org/dpv#DirectMarketing')])`

### `odrl_applies(R19, S19, T19, U19, 'permission')`

- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

### `odrl_candidate(V19, W19, X19, Y19, Z19)`

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forResearch'), 'logical')`

No.

### `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forMarketing'), 'logical')`

No.

### `odrl_condition(A20, B20, iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), C20, D20)`

- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`

### `odrl_condition(A20, B20, iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), C20, D20)`

- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'met', iri('https://eyereasoner.github.io/eyemind/odrl#Satisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`
- `odrl_condition(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), 'unmet', iri('https://eyereasoner.github.io/eyemind/odrl#Unsatisfied'))`

### `odrl_observation(E20, F20, G20, H20, [])`

No answers.

### `odrl_observation(I20, J20, K20, L20, [M20, N20, ...O20])`

No answers.

### `odrl_observation(P20, Q20, R20, S20, [T20])`

- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#AcademicResearch')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#AcademicResearch')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#CommercialResearch')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#DirectMarketing')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#Advertising')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#CommercialResearch')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'), [iri('https://w3id.org/dpv#DirectMarketing')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#AcademicResearch')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#AcademicResearch')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#CommercialResearch')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#DirectMarketing')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#Advertising')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#CommercialResearch')])`
- `odrl_observation(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'), [iri('https://w3id.org/dpv#DirectMarketing')])`

### `odrl_scalar(iri('https://w3id.org/dpv#AcademicResearch'), U20, V20)`

- `odrl_scalar(iri('https://w3id.org/dpv#AcademicResearch'), 'iri', 'https://w3id.org/dpv#AcademicResearch')`

### `odrl_scalar(iri('https://w3id.org/dpv#CommercialResearch'), U20, V20)`

- `odrl_scalar(iri('https://w3id.org/dpv#CommercialResearch'), 'iri', 'https://w3id.org/dpv#CommercialResearch')`

### `odrl_scalar(iri('https://w3id.org/dpv#DirectMarketing'), U20, V20)`

- `odrl_scalar(iri('https://w3id.org/dpv#DirectMarketing'), 'iri', 'https://w3id.org/dpv#DirectMarketing')`

### `odrl_scalar(iri('https://w3id.org/dpv#Advertising'), U20, V20)`

- `odrl_scalar(iri('https://w3id.org/dpv#Advertising'), 'iri', 'https://w3id.org/dpv#Advertising')`

### `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), 'iri', W20)`

- `odrl_scalar(iri('https://w3id.org/dpv#ResearchAndDevelopment'), 'iri', 'https://w3id.org/dpv#ResearchAndDevelopment')`

### `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#AcademicResearch', 'https://w3id.org/dpv#ResearchAndDevelopment')`

Yes.

### dpv:within(<https://w3id.org/dpv#AcademicResearch>, <https://w3id.org/dpv#ResearchAndDevelopment>)

Yes.

### dpv:broader(<https://w3id.org/dpv#AcademicResearch>, <https://w3id.org/dpv#ResearchAndDevelopment>)

Yes.

### `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#CommercialResearch', 'https://w3id.org/dpv#ResearchAndDevelopment')`

Yes.

### dpv:within([commercial research], <https://w3id.org/dpv#ResearchAndDevelopment>)

Yes.

### dpv:broader([commercial research], <https://w3id.org/dpv#ResearchAndDevelopment>)

Yes.

### `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#DirectMarketing', 'https://w3id.org/dpv#ResearchAndDevelopment')`

No.

### dpv:within([direct marketing], <https://w3id.org/dpv#ResearchAndDevelopment>)

No.

### dpv:broader([direct marketing], <https://w3id.org/dpv#ResearchAndDevelopment>)

No.

### `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#Advertising', 'https://w3id.org/dpv#ResearchAndDevelopment')`

No.

### dpv:within(<https://w3id.org/dpv#Advertising>, <https://w3id.org/dpv#ResearchAndDevelopment>)

No.

### dpv:broader(<https://w3id.org/dpv#Advertising>, <https://w3id.org/dpv#ResearchAndDevelopment>)

No.

### `odrl_scalar(iri('https://w3id.org/dpv#Marketing'), 'iri', W20)`

- `odrl_scalar(iri('https://w3id.org/dpv#Marketing'), 'iri', 'https://w3id.org/dpv#Marketing')`

### `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#AcademicResearch', 'https://w3id.org/dpv#Marketing')`

No.

### dpv:within(<https://w3id.org/dpv#AcademicResearch>, <https://w3id.org/dpv#Marketing>)

No.

### dpv:broader(<https://w3id.org/dpv#AcademicResearch>, <https://w3id.org/dpv#Marketing>)

No.

### `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#CommercialResearch', 'https://w3id.org/dpv#Marketing')`

No.

### dpv:within([commercial research], <https://w3id.org/dpv#Marketing>)

No.

### dpv:broader([commercial research], <https://w3id.org/dpv#Marketing>)

No.

### `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#DirectMarketing', 'https://w3id.org/dpv#Marketing')`

Yes.

### dpv:within([direct marketing], <https://w3id.org/dpv#Marketing>)

Yes.

### dpv:broader([direct marketing], <https://w3id.org/dpv#Marketing>)

Yes.

### `odrl_compare(iri('http://www.w3.org/ns/odrl/2/isA'), 'iri', 'https://w3id.org/dpv#Advertising', 'https://w3id.org/dpv#Marketing')`

Yes.

### dpv:within(<https://w3id.org/dpv#Advertising>, <https://w3id.org/dpv#Marketing>)

Yes.

### dpv:broader(<https://w3id.org/dpv#Advertising>, <https://w3id.org/dpv#Marketing>)

Yes.

### `odrl_atomic(X20, Y20, Z20, A21)`

- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#research'), iri('https://example.org/unclear-purpose#forResearch'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`
- `odrl_atomic(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#noMarketing'), iri('https://example.org/unclear-purpose#forMarketing'))`

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), B21, iri('https://example.org/unclear-purpose#thesis'), C21)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#thesis'), [])`

### `odrl_observed(iri('https://example.org/unclear-purpose#thesisState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [], D21)`

- `odrl_observed(iri('https://example.org/unclear-purpose#thesisState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [], iri('https://w3id.org/dpv#AcademicResearch'))`

### `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), iri('https://w3id.org/dpv#AcademicResearch'), _550), [])`

No answers.

### `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), F21, G21), [])`

No answers.

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), B21, case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), C21)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`

### `odrl_observed(iri('https://example.org/unclear-purpose#sponsoredState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))], D21)`

- `odrl_observed(iri('https://example.org/unclear-purpose#sponsoredState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))], iri('https://w3id.org/dpv#AcademicResearch'))`

### `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), _553), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`

- `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch')), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`

### `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), _554), [])`

No answers.

### `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), J21, K21), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`

- `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch')), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))])`

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), B21, case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), C21)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`

### `odrl_observed(iri('https://example.org/unclear-purpose#sponsoredState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))], D21)`

- `odrl_observed(iri('https://example.org/unclear-purpose#sponsoredState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))], iri('https://w3id.org/dpv#CommercialResearch'))`

### `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), _557), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`

- `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch')), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`

### `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), M21, N21), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`

- `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch')), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))])`

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), B21, case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), C21)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`

### `odrl_observed(iri('https://example.org/unclear-purpose#mailingState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))], D21)`

- `odrl_observed(iri('https://example.org/unclear-purpose#mailingState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))], iri('https://w3id.org/dpv#DirectMarketing'))`

### `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), _560), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`

- `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing')), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`

### `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), _561), [])`

No answers.

### `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), Q21, R21), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`

- `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing')), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))])`

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), B21, case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), C21)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`

### `odrl_observed(iri('https://example.org/unclear-purpose#mailingState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))], D21)`

- `odrl_observed(iri('https://example.org/unclear-purpose#mailingState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))], iri('https://w3id.org/dpv#Advertising'))`

### `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), _564), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`

- `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising')), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`

### `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), T21, U21), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`

- `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising')), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))])`

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), B21, case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), C21)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`

### `odrl_observed(iri('https://example.org/unclear-purpose#surveyState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))], D21)`

- `odrl_observed(iri('https://example.org/unclear-purpose#surveyState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))], iri('https://w3id.org/dpv#CommercialResearch'))`

### `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), _567), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`

- `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch')), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`

### `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), _568), [])`

No answers.

### `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), X21, Y21), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`

- `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch')), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])`

### `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), B21, case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), C21)`

- `odrl_case(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`

### `odrl_observed(iri('https://example.org/unclear-purpose#surveyState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))], D21)`

- `odrl_observed(iri('https://example.org/unclear-purpose#surveyState'), iri('http://www.w3.org/ns/odrl/2/purpose'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))], iri('https://w3id.org/dpv#DirectMarketing'))`

### `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), _571), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`

- `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing')), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`

### `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), A22, B22), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`

- `odrl_member(chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing')), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])`

### `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forResearch'), 'constraint')`

Yes.

### `odrl_node(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#forMarketing'), 'constraint')`

Yes.

### dpv:broader(?C22, ?D22)

- dpv:broader(<https://w3id.org/dpv#AcademicResearch>, <https://w3id.org/dpv#ResearchAndDevelopment>)
- dpv:broader([commercial research], <https://w3id.org/dpv#ResearchAndDevelopment>)
- dpv:broader([direct marketing], <https://w3id.org/dpv#Marketing>)
- dpv:broader(<https://w3id.org/dpv#Advertising>, <https://w3id.org/dpv#Marketing>)

### dpv:broader(<https://w3id.org/dpv#ResearchAndDevelopment>, ?E22)

No answers.

### dpv:broader(<https://w3id.org/dpv#Marketing>, ?E22)

No answers.

### `odrl_required_duty(F22, G22, H22, I22)`

No answers.

### `odrl_candidate(J22, K22, L22, M22, 'permission')`

- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`
- `odrl_candidate(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#research'), 'permission')`

### `odrl_void_policy(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#policy'))`

No.

### `odrl_conflict(iri('https://example.org/unclear-purpose#evaluation'), N22, iri('https://example.org/unclear-purpose#policy'), O22, iri('https://example.org/unclear-purpose#policy'), P22)`

No answers.

### `odrl_policy_strategy(iri('https://example.org/unclear-purpose#policy'), iri('http://www.w3.org/ns/odrl/2/perm'))`

No.

### `odrl_has(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), 'prohibition')`

No.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://example.org/unclear-purpose#policy'), _588, 'prohibition')`

No answers.

### `odrl_has(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), 'prohibition')`

No.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#AcademicResearch'))]), iri('https://example.org/unclear-purpose#policy'), _589, 'prohibition')`

No answers.

### `odrl_has(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), 'prohibition')`

No.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#sponsored'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b1'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), _590, 'prohibition')`

No answers.

### `odrl_has(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), 'prohibition')`

No.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))]), iri('https://example.org/unclear-purpose#policy'), _591, 'prohibition')`

No answers.

### `odrl_applies(U22, V22, W22, X22, 'prohibition')`

- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`
- `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), iri('https://example.org/unclear-purpose#noMarketing'), 'prohibition')`

### `odrl_policy_strategy(iri('https://example.org/unclear-purpose#policy'), iri('http://www.w3.org/ns/odrl/2/prohibit'))`

Yes.

### `odrl_has(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), 'permission')`

No.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), _596, 'permission')`

No answers.

### `odrl_has(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), 'permission')`

No.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#mailing'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b2'), iri('https://w3id.org/dpv#Advertising'))]), iri('https://example.org/unclear-purpose#policy'), _597, 'permission')`

No answers.

### `odrl_has(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), 'permission')`

No.

### `odrl_applies(iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))]), iri('https://example.org/unclear-purpose#policy'), _598, 'permission')`

No answers.

### `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), B23)`

- `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), B23)`

- `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#sponsored'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`

### `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), B23)`

- `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`
- `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#mailing'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), B23)`

- `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `odrl_result(iri('https://example.org/unclear-purpose#evaluation'), iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### `rdf(C23, iri('https://eyereasoner.github.io/eyemind/odrl#decision'), D23)`

- `rdf(skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])]), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `rdf(skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])]), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`
- `rdf(iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Undetermined'))`
- `rdf(iri('https://example.org/unclear-purpose#thesis'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `rdf(iri('https://example.org/unclear-purpose#sponsored'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'))`
- `rdf(iri('https://example.org/unclear-purpose#mailing'), iri('https://eyereasoner.github.io/eyemind/odrl#decision'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'))`

### md:resource(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`)

Yes.

### md:value([allowed], ?E23)

- md:value([allowed], [allowed])

### md:made([allowed], ?F23)

- md:made([allowed], [allowed])

### md:resource(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`)

Yes.

### md:value([prohibited], ?E23)

- md:value([prohibited], [prohibited])

### md:made([prohibited], ?G23)

- md:made([prohibited], [prohibited])

### md:value([undetermined], ?E23)

- md:value([undetermined], [undetermined])

### md:made([undetermined], ?H23)

- md:made([undetermined], [undetermined])

### question 2(?I23, ?J23, ?K23)

- question 2([survey], [commercial research], [allowed])
- question 2([survey], [direct marketing], [prohibited])

### ask(?L23, ?M23, ?N23)

- ask([survey], [commercial research], [allowed])
- ask([survey], [direct marketing], [prohibited])

### case(?O23, ?P23)

- case([survey], `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`)
- case([survey], `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`)

### purpose(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`, ?Q23)

- purpose(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`, [commercial research])

### decision(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`, ?R23)

- decision(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`, [allowed])

### purpose(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`, ?Q23)

- purpose(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`, [direct marketing])

### decision(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`, ?R23)

- decision(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`, [prohibited])

### `rdf(S23, iri('https://eyereasoner.github.io/eyemind/odrl#openCase'), T23)`

- `rdf(iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#openCase'), skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])]))`
- `rdf(iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#openCase'), skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])]))`

### md:value(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`, ?U23)

- md:value(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`, `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`)

### md:made(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`, ?V23)

- md:made(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`, `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])])`)

### md:value(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`, ?U23)

- md:value(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`, `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`)

### md:made(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`, ?W23)

- md:made(`skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`, `skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])])`)

### md:resource(<https://example.org/unclear-purpose#thesisState>)

Yes.

### md:value(<https://w3id.org/dpv#AcademicResearch>, ?X23)

- md:value(<https://w3id.org/dpv#AcademicResearch>, <https://w3id.org/dpv#AcademicResearch>)

### md:made(<https://w3id.org/dpv#AcademicResearch>, ?Y23)

- md:made(<https://w3id.org/dpv#AcademicResearch>, <https://w3id.org/dpv#AcademicResearch>)

### md:resource(<https://example.org/unclear-purpose#sponsoredState>)

Yes.

### md:value(`bnode('unclear-purpose-md.ttl', 'b1')`, ?X23)

- md:value(`bnode('unclear-purpose-md.ttl', 'b1')`, `bnode('unclear-purpose-md.ttl', 'b1')`)

### md:made(`bnode('unclear-purpose-md.ttl', 'b1')`, ?Z23)

- md:made(`bnode('unclear-purpose-md.ttl', 'b1')`, `bnode('unclear-purpose-md.ttl', 'b1')`)

### md:resource(<https://example.org/unclear-purpose#mailingState>)

Yes.

### md:value(`bnode('unclear-purpose-md.ttl', 'b2')`, ?X23)

- md:value(`bnode('unclear-purpose-md.ttl', 'b2')`, `bnode('unclear-purpose-md.ttl', 'b2')`)

### md:made(`bnode('unclear-purpose-md.ttl', 'b2')`, ?A24)

- md:made(`bnode('unclear-purpose-md.ttl', 'b2')`, `bnode('unclear-purpose-md.ttl', 'b2')`)

### md:resource(<https://example.org/unclear-purpose#surveyState>)

Yes.

### md:value(`bnode('unclear-purpose-md.ttl', 'b3')`, ?X23)

- md:value(`bnode('unclear-purpose-md.ttl', 'b3')`, `bnode('unclear-purpose-md.ttl', 'b3')`)

### md:made(`bnode('unclear-purpose-md.ttl', 'b3')`, ?B24)

- md:made(`bnode('unclear-purpose-md.ttl', 'b3')`, `bnode('unclear-purpose-md.ttl', 'b3')`)

### `rdf(C24, iri('http://www.w3.org/ns/odrl/2/purpose'), D24)`

- `rdf(skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Allowed'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#CommercialResearch'))])]), iri('http://www.w3.org/ns/odrl/2/purpose'), iri('https://w3id.org/dpv#CommercialResearch'))`
- `rdf(skolem(591, 'Case', [iri('https://example.org/unclear-purpose#survey'), iri('https://eyereasoner.github.io/eyemind/odrl#Prohibited'), iri('https://example.org/unclear-purpose#evaluation'), case_of(iri('https://example.org/unclear-purpose#survey'), [chosen(iri('http://www.w3.org/ns/odrl/2/purpose'), bnode('unclear-purpose-md.ttl', 'b3'), iri('https://w3id.org/dpv#DirectMarketing'))])]), iri('http://www.w3.org/ns/odrl/2/purpose'), iri('https://w3id.org/dpv#DirectMarketing'))`

### md:value([commercial research], ?E24)

- md:value([commercial research], [commercial research])

### md:made([commercial research], ?F24)

- md:made([commercial research], [commercial research])

### md:value([direct marketing], ?E24)

- md:value([direct marketing], [direct marketing])

### md:made([direct marketing], ?G24)

- md:made([direct marketing], [direct marketing])

### check 1 holds(?H24, ?I24, ?J24)

- check 1 holds([survey], [commercial research], [allowed])
- check 1 holds([survey], [direct marketing], [prohibited])

### ask([survey], ?K24, ?L24)

- ask([survey], [commercial research], [allowed])
- ask([survey], [direct marketing], [prohibited])

### md:count(\[\[[commercial research], [allowed]\], \[[direct marketing], [prohibited]\]\], ?M24)

- md:count(\[\[[commercial research], [allowed]\], \[[direct marketing], [prohibited]\]\], 2)

### md:compare(eq, 2, 2)

Yes.

### md:order(2, 2, ?N24)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?O24)

- md:srl\_compare(2, 2, "=")

### ask([survey], ?P24, [allowed])

- ask([survey], [commercial research], [allowed])

### md:count(\[[commercial research]\], ?Q24)

- md:count(\[[commercial research]\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?R24)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?S24)

- md:srl\_compare(1, 1, "=")

### ask([survey], ?P24, [prohibited])

- ask([survey], [direct marketing], [prohibited])

### md:count(\[[direct marketing]\], ?Q24)

- md:count(\[[direct marketing]\], 1)

### check 1 fails(?T24, ?U24, ?V24)

No answers.

### check 1 holds([survey], [commercial research], [allowed])

Yes.

### check 1 holds([survey], [direct marketing], [prohibited])

Yes.

### check 2 holds(?W24, ?X24)

- check 2 holds([thesis], [allowed])
- check 2 holds([sponsored], [allowed])
- check 2 holds([mailing], [prohibited])

### question([thesis])

No.

### md:count("\[\]", ?Y24)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?Z24)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?A25)

- md:srl\_compare(0, 0, "=")

### md:count(\[\[[mailing], [prohibited]\], \[[sponsored], [allowed]\], \[[thesis], [allowed]\]\], ?B25)

- md:count(\[\[[mailing], [prohibited]\], \[[sponsored], [allowed]\], \[[thesis], [allowed]\]\], 3)

### question(?C25)

- question([survey])

### md:count(\[[survey]\], ?D25)

- md:count(\[[survey]\], 1)

### md:count(\[[mailing], [sponsored], [survey], [thesis]\], ?E25)

- md:count(\[[mailing], [sponsored], [survey], [thesis]\], 4)

### md:compare(eq, md:native(`add(3, 1)`, \[3, 1\]), 4)

Yes.

### md:eval(md:native(`add(3, 1)`, \[3, 1\]), ?F25)

- md:eval(md:native(`add(3, 1)`, \[3, 1\]), 4)

### md:all\_native(\[3, 1\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:order(4, 4, ?G25)

- md:order(4, 4, "=")

### md:srl\_compare(4, 4, ?H25)

- md:srl\_compare(4, 4, "=")

### question([sponsored])

No.

### question([mailing])

No.

### check 2 fails(?I25, ?J25)

No answers.

### check 2 holds([thesis], [allowed])

Yes.

### check 2 holds([sponsored], [allowed])

Yes.

### check 2 holds([mailing], [prohibited])

Yes.

### decided([thesis], [allowed])

Yes.

### decided([sponsored], [allowed])

Yes.

### decided([mailing], [prohibited])

Yes.

### ask([survey], [commercial research], [allowed])

Yes.

### ask([survey], [direct marketing], [prohibited])

Yes.

[thesis]: https://example.org/unclear-purpose#thesis
[allowed]: https://eyereasoner.github.io/eyemind/odrl#Allowed
[sponsored]: https://example.org/unclear-purpose#sponsored
[mailing]: https://example.org/unclear-purpose#mailing
[prohibited]: https://eyereasoner.github.io/eyemind/odrl#Prohibited
[survey]: https://example.org/unclear-purpose#survey
[commercial research]: https://w3id.org/dpv#CommercialResearch
[direct marketing]: https://w3id.org/dpv#DirectMarketing
[undetermined]: https://eyereasoner.github.io/eyemind/odrl#Undetermined
[Request]: https://eyereasoner.github.io/eyemind/odrl#Request
[decision]: https://eyereasoner.github.io/eyemind/odrl#decision
[purpose]: http://www.w3.org/ns/odrl/2/purpose
[open case]: https://eyereasoner.github.io/eyemind/odrl#openCase
