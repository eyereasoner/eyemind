# Proof in Logic Markdown

## Answers

### conforms(?report, ?answer)

- conforms(`skolem(762, 'Report', ['default_graph'])`, false)

### correct(?who, ?box, ?text)

- correct([Bob], [name], Supply one name.)
- correct([Bob], [age], The directory requires adults.)

### missing(?who, ?box)

- missing([Bob], [name])

### fine(?who)

- fine([Alice])

## Check results

### correct(?who, ?box, ?text)

- [x] correct([Bob], [name], Supply one name.)
- [x] correct([Bob], [age], The directory requires adults.)

### missing(?who, ?box)

- [x] missing([Bob], [name])

## Steps

### question 1(`skolem(762, 'Report', ['default_graph'])`, false)

Clause 5, line 42:

?report = `skolem(762, 'Report', ['default_graph'])`, ?answer = false

- conforms(`skolem(762, 'Report', ['default_graph'])`, false)

### conforms(`skolem(762, 'Report', ['default_graph'])`, false)

Clause 263, line 15:

`S` = `skolem(762, 'Report', ['default_graph'])`, `O` = `literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`, `G` = default\_graph, `V` = false

- `skolem(762, 'Report', ['default_graph'])` [conforms] `literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`
- md:resource(`skolem(762, 'Report', ['default_graph'])`)
- md:value(`literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`, false)

### `skolem(762, 'Report', ['default_graph'])` [conforms] `literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`

Clause 766:

`Report` = `skolem(762, 'Report', ['default_graph'])`, `G` = default\_graph

- `sh_report(skolem(762, 'Report', ['default_graph']), 'default_graph')`
- `sh_any('default_graph')`

### `sh_report(skolem(762, 'Report', ['default_graph']), 'default_graph')`

Clause 762:

`G` = default\_graph, `Report` = `skolem(762, 'Report', ['default_graph'])`

- `ent_graph('default_graph')`

### `ent_graph('default_graph')`

Clause 306:

`S` = <https://example.org/directory#PersonShape>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/ns/shacl#NodeShape>, `G` = default\_graph

- <https://example.org/directory#PersonShape> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/ns/shacl#NodeShape>

### `sh_any('default_graph')`

Clause 763:

`G` = default\_graph, `_0` = <https://example.org/directory#NameShape>, `_1` = [Bob], `_2` = [name], `_3` = sh\_none, `_4` = [at least so many], `_5` = sh\_none, `I` = sh\_c\_3, `_6` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_violation(iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- `sh_constraint('sh_c_3', iri('http://www.w3.org/ns/shacl#Violation'))`
- `sh_disallowed(iri('http://www.w3.org/ns/shacl#Violation'))`

### `sh_violation(iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`

Clause 926:

`F` = [Bob], `X` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `P` = [name], `V` = sh\_none, `C` = [at least so many], `K` = sh\_none, `I` = sh\_c\_3

- `sh_focus_1(iri('https://example.org/directory#Bob'), sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'))`
- `sh_issue_1(iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3')`

### `sh_focus_1(iri('https://example.org/directory#Bob'), sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'))`

Clause 897:

`F` = [Bob], `X` = sh\_target, `V` = [Bob]

- `sh_focus_0(iri('https://example.org/directory#Bob'), 'sh_target')`
- `sh_values_0(iri('https://example.org/directory#Bob'), iri('https://example.org/directory#Bob'))`

### `sh_focus_0(iri('https://example.org/directory#Bob'), 'sh_target')`

Clause 893:

`F` = [Bob]

- `sh_target_0(iri('https://example.org/directory#Bob'))`

### `sh_target_0(iri('https://example.org/directory#Bob'))`

Clause 891:

`F` = [Bob]

- `sh_instance(iri('https://example.org/directory#Bob'), iri('https://example.org/directory#Person'), 'default_graph')`

### `sh_instance(iri('https://example.org/directory#Bob'), iri('https://example.org/directory#Person'), 'default_graph')`

Clause 731:

`X` = [Bob], `C` = [Person], `G` = default\_graph

- [Bob] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Person]
- `ent_resource(iri('https://example.org/directory#Bob'))`

### `sh_issue_1(iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3')`

Clause 919:

`F` = [Bob], `V` = ?A, `Values` = "\[\]", `N` = 0

- `findall_sorted(A, sh_values_1(iri('https://example.org/directory#Bob'), A), [])`
- `ent_count([], 0)`
- 0 \< 1

### `skolem(762, 'Report', ['default_graph'])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/ns/shacl#ValidationReport>

Clause 764:

`Report` = `skolem(762, 'Report', ['default_graph'])`, `G` = default\_graph

- `sh_report(skolem(762, 'Report', ['default_graph']), 'default_graph')`

### `skolem(762, 'Report', ['default_graph'])` <http://www.w3.org/ns/shacl#result> `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`

Clause 769:

`Result` = `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/directory#NameShape>, `F` = [Bob], `P` = [name], `V` = sh\_none, `C` = [at least so many], `K` = sh\_none, `I` = sh\_c\_3, `X` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(762, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(762, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_3', iri('http://www.w3.org/ns/shacl#Violation'))`

### `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`

Clause 768:

`S` = <https://example.org/directory#NameShape>, `F` = [Bob], `P` = [name], `V` = sh\_none, `C` = [at least so many], `K` = sh\_none, `I` = sh\_c\_3, `X` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `G` = default\_graph, `Result` = `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`

- `sh_violation(iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`

### `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/ns/shacl#ValidationResult>

Clause 769:

`Result` = `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/directory#NameShape>, `F` = [Bob], `P` = [name], `V` = sh\_none, `C` = [at least so many], `K` = sh\_none, `I` = sh\_c\_3, `X` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(762, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(762, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_3', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` [focus node] [Bob]

Clause 769:

`Result` = `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/directory#NameShape>, `F` = [Bob], `P` = [name], `V` = sh\_none, `C` = [at least so many], `K` = sh\_none, `I` = sh\_c\_3, `X` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(762, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(762, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_3', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` <http://www.w3.org/ns/shacl#sourceShape> <https://example.org/directory#NameShape>

Clause 769:

`Result` = `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/directory#NameShape>, `F` = [Bob], `P` = [name], `V` = sh\_none, `C` = [at least so many], `K` = sh\_none, `I` = sh\_c\_3, `X` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(762, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(762, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_3', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` [constraint component] [at least so many]

Clause 769:

`Result` = `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/directory#NameShape>, `F` = [Bob], `P` = [name], `V` = sh\_none, `C` = [at least so many], `K` = sh\_none, `I` = sh\_c\_3, `X` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(762, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(762, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_3', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` <http://www.w3.org/ns/shacl#resultSeverity> <http://www.w3.org/ns/shacl#Violation>

Clause 769:

`Result` = `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/directory#NameShape>, `F` = [Bob], `P` = [name], `V` = sh\_none, `C` = [at least so many], `K` = sh\_none, `I` = sh\_c\_3, `X` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(762, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(762, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_3', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(762, 'Report', ['default_graph'])` <http://www.w3.org/ns/shacl#result> `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`

Clause 769:

`Result` = `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/directory#AgeShape>, `F` = [Bob], `P` = [age], `V` = 17, `C` = <http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_7, `X` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(762, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(762, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_7', iri('http://www.w3.org/ns/shacl#Violation'))`

### `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`

Clause 768:

`S` = <https://example.org/directory#AgeShape>, `F` = [Bob], `P` = [age], `V` = 17, `C` = <http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_7, `X` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `G` = default\_graph, `Result` = `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`

- `sh_violation(iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`

### `sh_violation(iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`

Clause 950:

`F` = [Bob], `X` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `P` = [age], `V` = 17, `C` = <http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_7

- `sh_focus_2(iri('https://example.org/directory#Bob'), sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'))`
- `sh_issue_2(iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7')`

### `sh_focus_2(iri('https://example.org/directory#Bob'), sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'))`

Clause 901:

`F` = [Bob], `X` = sh\_target, `V` = [Bob]

- `sh_focus_0(iri('https://example.org/directory#Bob'), 'sh_target')`
- `sh_values_0(iri('https://example.org/directory#Bob'), iri('https://example.org/directory#Bob'))`

### `sh_issue_2(iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7')`

Clause 947:

`F` = [Bob], `V` = 17

- `sh_values_2(iri('https://example.org/directory#Bob'), 17)`
- not `sh_bound_2_2(17)`

### `sh_values_2(iri('https://example.org/directory#Bob'), 17)`

Clause 930:

`F` = [Bob], `V` = 17

- `sh_path_1(iri('https://example.org/directory#Bob'), 17)`

### `sh_path_1(iri('https://example.org/directory#Bob'), 17)`

Clause 929:

`X` = [Bob], `Y` = 17

- [Bob] [age] 17
- `ent_resource(iri('https://example.org/directory#Bob'))`

### `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/ns/shacl#ValidationResult>

Clause 769:

`Result` = `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/directory#AgeShape>, `F` = [Bob], `P` = [age], `V` = 17, `C` = <http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_7, `X` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(762, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(762, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_7', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` [focus node] [Bob]

Clause 769:

`Result` = `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/directory#AgeShape>, `F` = [Bob], `P` = [age], `V` = 17, `C` = <http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_7, `X` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(762, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(762, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_7', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` <http://www.w3.org/ns/shacl#sourceShape> <https://example.org/directory#AgeShape>

Clause 769:

`Result` = `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/directory#AgeShape>, `F` = [Bob], `P` = [age], `V` = 17, `C` = <http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_7, `X` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(762, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(762, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_7', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` [constraint component] <http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>

Clause 769:

`Result` = `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/directory#AgeShape>, `F` = [Bob], `P` = [age], `V` = 17, `C` = <http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_7, `X` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(762, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(762, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_7', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` <http://www.w3.org/ns/shacl#resultSeverity> <http://www.w3.org/ns/shacl#Violation>

Clause 769:

`Result` = `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/directory#AgeShape>, `F` = [Bob], `P` = [age], `V` = 17, `C` = <http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_7, `X` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(762, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(762, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_7', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` [result path] [name]

Clause 770:

`R` = `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/directory#NameShape>, `F` = [Bob], `P` = [name], `V` = sh\_none, `C` = [at least so many], `K` = sh\_none, `I` = sh\_c\_3, `X` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `G` = default\_graph

- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- [name] \!= sh\_none

### `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` [result path] [age]

Clause 770:

`R` = `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/directory#AgeShape>, `F` = [Bob], `P` = [age], `V` = 17, `C` = <http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_7, `X` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `G` = default\_graph

- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- [age] \!= sh\_none

### `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` <http://www.w3.org/ns/shacl#value> 17

Clause 771:

`R` = `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/directory#AgeShape>, `F` = [Bob], `P` = [age], `V` = 17, `C` = <http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_7, `X` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `G` = default\_graph

- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- 17 \!= sh\_none

### `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` [result message] `literal('Supply one name.', lang('en'))`

Clause 772:

`R` = `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/directory#NameShape>, `F` = [Bob], `P` = [name], `V` = sh\_none, `C` = [at least so many], `K` = sh\_none, `I` = sh\_c\_3, `X` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `G` = default\_graph, `Message` = `literal('Supply one name.', lang('en'))`

- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- `sh_constraint_message('sh_c_3', literal('Supply one name.', lang('en')))`

### `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` [result message] `literal('The directory requires adults.', lang('en'))`

Clause 772:

`R` = `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/directory#AgeShape>, `F` = [Bob], `P` = [age], `V` = 17, `C` = <http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_7, `X` = `sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target')`, `G` = default\_graph, `Message` = `literal('The directory requires adults.', lang('en'))`

- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- `sh_constraint_message('sh_c_7', literal('The directory requires adults.', lang('en')))`

### `sh_focus_0(iri('https://example.org/directory#Alice'), 'sh_target')`

Clause 893:

`F` = [Alice]

- `sh_target_0(iri('https://example.org/directory#Alice'))`

### `sh_target_0(iri('https://example.org/directory#Alice'))`

Clause 891:

`F` = [Alice]

- `sh_instance(iri('https://example.org/directory#Alice'), iri('https://example.org/directory#Person'), 'default_graph')`

### `sh_instance(iri('https://example.org/directory#Alice'), iri('https://example.org/directory#Person'), 'default_graph')`

Clause 731:

`X` = [Alice], `C` = [Person], `G` = default\_graph

- [Alice] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Person]
- `ent_resource(iri('https://example.org/directory#Alice'))`

### `sh_focus_1(iri('https://example.org/directory#Alice'), sh_via(0, iri('https://example.org/directory#Alice'), 'sh_target'))`

Clause 897:

`F` = [Alice], `X` = sh\_target, `V` = [Alice]

- `sh_focus_0(iri('https://example.org/directory#Alice'), 'sh_target')`
- `sh_values_0(iri('https://example.org/directory#Alice'), iri('https://example.org/directory#Alice'))`

### `sh_path_0(iri('https://example.org/directory#Alice'), literal('Alice', datatype('http://www.w3.org/2001/XMLSchema#string')))`

Clause 907:

`X` = [Alice], `Y` = `literal('Alice', datatype('http://www.w3.org/2001/XMLSchema#string'))`

- [Alice] [name] `literal('Alice', datatype('http://www.w3.org/2001/XMLSchema#string'))`
- `ent_resource(iri('https://example.org/directory#Alice'))`

### `sh_focus_2(iri('https://example.org/directory#Alice'), sh_via(0, iri('https://example.org/directory#Alice'), 'sh_target'))`

Clause 901:

`F` = [Alice], `X` = sh\_target, `V` = [Alice]

- `sh_focus_0(iri('https://example.org/directory#Alice'), 'sh_target')`
- `sh_values_0(iri('https://example.org/directory#Alice'), iri('https://example.org/directory#Alice'))`

### `sh_path_1(iri('https://example.org/directory#Alice'), 28)`

Clause 929:

`X` = [Alice], `Y` = 28

- [Alice] [age] 28
- `ent_resource(iri('https://example.org/directory#Alice'))`

### `sh_instance(iri('https://example.org/directory#PersonShape'), iri('http://www.w3.org/ns/shacl#NodeShape'), 'default_graph')`

Clause 731:

`X` = <https://example.org/directory#PersonShape>, `C` = <http://www.w3.org/ns/shacl#NodeShape>, `G` = default\_graph

- <https://example.org/directory#PersonShape> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/ns/shacl#NodeShape>
- `ent_resource(iri('https://example.org/directory#PersonShape'))`

### question 2([Bob], [name], Supply one name.)

Clause 7, line 43:

?who = [Bob], ?box = [name], ?text = Supply one name.

- correct([Bob], [name], Supply one name.)

### correct([Bob], [name], Supply one name.)

Clause 1, line 19:

?result = `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, ?who = [Bob], ?box = [name], ?text = Supply one name.

- focus(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob])
- where(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [name])
- message(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, Supply one name.)

### focus(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob])

Clause 255, line 11:

`S` = `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `O` = [Bob], `G` = default\_graph, `V` = [Bob]

- `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` [focus node] [Bob]
- md:resource(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`)
- md:value([Bob], [Bob])

### where(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [name])

Clause 259, line 13:

`S` = `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `O` = [name], `G` = default\_graph, `V` = [name]

- `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` [result path] [name]
- md:resource(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`)
- md:value([name], [name])

### message(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, Supply one name.)

Clause 257, line 12:

`S` = `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `O` = `literal('Supply one name.', lang('en'))`, `G` = default\_graph, `V` = Supply one name.

- `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` [result message] `literal('Supply one name.', lang('en'))`
- md:resource(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`)
- md:value(`literal('Supply one name.', lang('en'))`, Supply one name.)

### question 2([Bob], [age], The directory requires adults.)

Clause 7, line 43:

?who = [Bob], ?box = [age], ?text = The directory requires adults.

- correct([Bob], [age], The directory requires adults.)

### correct([Bob], [age], The directory requires adults.)

Clause 1, line 19:

?result = `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, ?who = [Bob], ?box = [age], ?text = The directory requires adults.

- focus(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob])
- where(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [age])
- message(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, The directory requires adults.)

### focus(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob])

Clause 255, line 11:

`S` = `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `O` = [Bob], `G` = default\_graph, `V` = [Bob]

- `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` [focus node] [Bob]
- md:resource(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`)
- md:value([Bob], [Bob])

### where(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [age])

Clause 259, line 13:

`S` = `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `O` = [age], `G` = default\_graph, `V` = [age]

- `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` [result path] [age]
- md:resource(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`)
- md:value([age], [age])

### message(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, The directory requires adults.)

Clause 257, line 12:

`S` = `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `O` = `literal('The directory requires adults.', lang('en'))`, `G` = default\_graph, `V` = The directory requires adults.

- `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` [result message] `literal('The directory requires adults.', lang('en'))`
- md:resource(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`)
- md:value(`literal('The directory requires adults.', lang('en'))`, The directory requires adults.)

### question 3([Bob], [name])

Clause 9, line 44:

?who = [Bob], ?box = [name]

- missing([Bob], [name])

### missing([Bob], [name])

Clause 2, line 25:

?result = `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, ?who = [Bob], ?box = [name]

- focus(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob])
- where(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [name])
- kind(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [at least so many])

### kind(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [at least so many])

Clause 261, line 14:

`S` = `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `O` = [at least so many], `G` = default\_graph, `V` = [at least so many]

- `skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` [constraint component] [at least so many]
- md:resource(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`)
- md:value([at least so many], [at least so many])

### kind(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, <http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>)

Clause 261, line 14:

`S` = `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, `O` = <http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>, `G` = default\_graph, `V` = <http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>

- `skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])` [constraint component] <http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>
- md:resource(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`)
- md:value(<http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>, <http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>)

### question 4([Alice])

Clause 11, line 45:

?who = [Alice]

- fine([Alice])

### fine([Alice])

Clause 4, line 35:

?who = [Alice]

- person([Alice])
- not failed([Alice])

### person([Alice])

Clause 252, line 10:

`S` = [Alice], `G` = default\_graph

- [Alice] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Person]
- md:resource([Alice])

### person([Bob])

Clause 252, line 10:

`S` = [Bob], `G` = default\_graph

- [Bob] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> [Person]
- md:resource([Bob])

### failed([Bob])

Clause 3, line 31:

?who = [Bob], ?box = [name], ?text = Supply one name.

- correct([Bob], [name], Supply one name.)

### check 1 holds([Bob], [name], Supply one name.)

Clause 13, line 51:

?who = [Bob], ?box = [name], ?text = Supply one name., ?a = ?B, ?b = ?C, ?c = ?D, `List0` = \[\[[Bob], [age], The directory requires adults.\], \[[Bob], [name], Supply one name.\]\], `Total0` = 2, ?result = ?E, ?d = ?F, `List1` = \[\[`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob]\], \[`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob]\]\], `List2` = "\[\]", `Total2` = 0

- correct([Bob], [name], Supply one name.)
- every \[?B, ?C, ?D\] for correct(?B, ?C, ?D): \[\[[Bob], [age], The directory requires adults.\], \[[Bob], [name], Supply one name.\]\]
- 2 = count(\[\[[Bob], [age], The directory requires adults.\], \[[Bob], [name], Supply one name.\]\])
- every \[?E, ?F\] for focus(?E, ?F): \[\[`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob]\], \[`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob]\]\]
- 2 = count(\[\[`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob]\], \[`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob]\]\])
- every "\[\]" for fine([Bob]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds([Bob], [age], The directory requires adults.)

Clause 13, line 51:

?who = [Bob], ?box = [age], ?text = The directory requires adults., ?a = ?B, ?b = ?C, ?c = ?D, `List0` = \[\[[Bob], [age], The directory requires adults.\], \[[Bob], [name], Supply one name.\]\], `Total0` = 2, ?result = ?E, ?d = ?F, `List1` = \[\[`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob]\], \[`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob]\]\], `List2` = "\[\]", `Total2` = 0

- correct([Bob], [age], The directory requires adults.)
- every \[?B, ?C, ?D\] for correct(?B, ?C, ?D): \[\[[Bob], [age], The directory requires adults.\], \[[Bob], [name], Supply one name.\]\]
- 2 = count(\[\[[Bob], [age], The directory requires adults.\], \[[Bob], [name], Supply one name.\]\])
- every \[?E, ?F\] for focus(?E, ?F): \[\[`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob]\], \[`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob]\]\]
- 2 = count(\[\[`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob]\], \[`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob]\]\])
- every "\[\]" for fine([Bob]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds([Bob], [name])

Clause 17, line 56:

?who = [Bob], ?box = [name]

- missing([Bob], [name])
- failed([Bob])

## Derived facts

### question 1(?G, ?H)

- question 1(`skolem(762, 'Report', ['default_graph'])`, false)

### conforms(?G, ?H)

- conforms(`skolem(762, 'Report', ['default_graph'])`, false)

### `ent_report(G, H, I, J)`

- `ent_report(skolem(762, 'Report', ['default_graph']), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/ns/shacl#ValidationReport'), 'default_graph')`
- `ent_report(skolem(762, 'Report', ['default_graph']), iri('http://www.w3.org/ns/shacl#conforms'), literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')`
- `ent_report(skolem(762, 'Report', ['default_graph']), iri('http://www.w3.org/ns/shacl#result'), skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), 'default_graph')`
- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/ns/shacl#ValidationResult'), 'default_graph')`
- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#focusNode'), iri('https://example.org/directory#Bob'), 'default_graph')`
- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#sourceShape'), iri('https://example.org/directory#NameShape'), 'default_graph')`
- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#sourceConstraintComponent'), iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'default_graph')`
- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#resultSeverity'), iri('http://www.w3.org/ns/shacl#Violation'), 'default_graph')`
- `ent_report(skolem(762, 'Report', ['default_graph']), iri('http://www.w3.org/ns/shacl#result'), skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), 'default_graph')`
- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/ns/shacl#ValidationResult'), 'default_graph')`
- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#focusNode'), iri('https://example.org/directory#Bob'), 'default_graph')`
- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#sourceShape'), iri('https://example.org/directory#AgeShape'), 'default_graph')`
- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#sourceConstraintComponent'), iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'default_graph')`
- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#resultSeverity'), iri('http://www.w3.org/ns/shacl#Violation'), 'default_graph')`
- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#resultPath'), iri('https://example.org/directory#name'), 'default_graph')`
- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#resultPath'), iri('https://example.org/directory#age'), 'default_graph')`
- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#value'), 17, 'default_graph')`
- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#resultMessage'), literal('Supply one name.', lang('en')), 'default_graph')`
- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#resultMessage'), literal('The directory requires adults.', lang('en')), 'default_graph')`

### `sh_report(G, H)`

- `sh_report(skolem(762, 'Report', ['default_graph']), 'default_graph')`

### `sh_violation(G, H, I, J, K, L, M, N, O)`

- `sh_violation(iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- `sh_violation(iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`

### `sh_result(G, H, I, J, K, L, M, N, O, P)`

- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`

### `ent_graph(G)`

- `ent_graph('default_graph')`

### `sh_focus_0(G, H)`

- `sh_focus_0(iri('https://example.org/directory#Alice'), 'sh_target')`
- `sh_focus_0(iri('https://example.org/directory#Bob'), 'sh_target')`

### `sh_focus_1(G, H)`

- `sh_focus_1(iri('https://example.org/directory#Alice'), sh_via(0, iri('https://example.org/directory#Alice'), 'sh_target'))`
- `sh_focus_1(iri('https://example.org/directory#Bob'), sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'))`

### `sh_path_0(G, H)`

- `sh_path_0(iri('https://example.org/directory#Alice'), literal('Alice', datatype('http://www.w3.org/2001/XMLSchema#string')))`

### `sh_focus_2(G, H)`

- `sh_focus_2(iri('https://example.org/directory#Alice'), sh_via(0, iri('https://example.org/directory#Alice'), 'sh_target'))`
- `sh_focus_2(iri('https://example.org/directory#Bob'), sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'))`

### `sh_path_1(G, H)`

- `sh_path_1(iri('https://example.org/directory#Alice'), 28)`
- `sh_path_1(iri('https://example.org/directory#Bob'), 17)`

### `sh_target_0(G)`

- `sh_target_0(iri('https://example.org/directory#Alice'))`
- `sh_target_0(iri('https://example.org/directory#Bob'))`

### `sh_instance(G, H, I)`

- `sh_instance(iri('https://example.org/directory#PersonShape'), iri('http://www.w3.org/ns/shacl#NodeShape'), 'default_graph')`
- `sh_instance(iri('https://example.org/directory#Alice'), iri('https://example.org/directory#Person'), 'default_graph')`
- `sh_instance(iri('https://example.org/directory#Bob'), iri('https://example.org/directory#Person'), 'default_graph')`

### `sh_target_1(G)`

No answers.

### `sh_target_2(G)`

No answers.

### question 2(?G, ?H, ?I)

- question 2([Bob], [name], Supply one name.)
- question 2([Bob], [age], The directory requires adults.)

### correct(?G, ?H, ?I)

- correct([Bob], [name], Supply one name.)
- correct([Bob], [age], The directory requires adults.)

### focus(?G, ?H)

- focus(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob])
- focus(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob])

### where(?G, ?H)

- where(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [name])
- where(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [age])

### message(?G, ?H)

- message(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, Supply one name.)
- message(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, The directory requires adults.)

### question 3(?G, ?H)

- question 3([Bob], [name])

### missing(?G, ?H)

- missing([Bob], [name])

### kind(?G, ?H)

- kind(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [at least so many])
- kind(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, <http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>)

### question 4(?G)

- question 4([Alice])

### fine(?G)

- fine([Alice])

### person(?G)

- person([Alice])
- person([Bob])

### failed(?G)

- failed([Bob])

### check 1 holds(?G, ?H, ?I)

- check 1 holds([Bob], [name], Supply one name.)
- check 1 holds([Bob], [age], The directory requires adults.)

### check 1 fails(?G, ?H, ?I)

No answers.

### check 2 holds(?G, ?H)

- check 2 holds([Bob], [name])

### check 2 fails(?G, ?H)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(`skolem(762, 'Report', ['default_graph'])`, false)

### conforms(?C, ?D)

- conforms(`skolem(762, 'Report', ['default_graph'])`, false)

### `ent_report(E, iri('http://www.w3.org/ns/shacl#conforms'), F, G)`

- `ent_report(skolem(762, 'Report', ['default_graph']), iri('http://www.w3.org/ns/shacl#conforms'), literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')`

### md:resource(`skolem(762, 'Report', ['default_graph'])`)

Yes.

### md:value(`literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`, ?H)

- md:value(`literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`, false)

### md:made(`literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`, ?I)

- md:made(`literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`, false)

### md:read(boolean, false, ?J)

- md:read(boolean, false, false)

### `sh_report(K, L)`

- `sh_report(skolem(762, 'Report', ['default_graph']), 'default_graph')`

### `sh_any('default_graph')`

Yes.
Yes.

### `sh_violation(_12, _13, _14, _15, _16, _17, S, _19, 'default_graph')`

- `sh_violation(iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- `sh_violation(iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`

### `sh_result(U, V, W, X, Y, Z, A1, B1, C1, D1)`

- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`

### `sh_report(E1, 'default_graph')`

- `sh_report(skolem(762, 'Report', ['default_graph']), 'default_graph')`

### `sh_result(_31, _32, _33, I1, _35, _36, _37, _38, _39, O1)`

- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- `sh_result(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`

### `sh_result(P1, _42, _43, _44, _45, _46, source(V1), _48, _49, Y1)`

No answers.

### `sh_result(_51, _52, _53, _54, _55, _56, source(F2), _58, _59, I2)`

No answers.

### `sh_result(J2, _62, _63, _64, _65, _66, sparql(P2, _68, _69), _70, _71, U2)`

No answers.

### `sh_result(_73, _74, _75, _76, _77, _78, sparql(B3, _80, _81), _82, _83, G3)`

No answers.

### `sh_result(H3, _86, _87, _88, _89, _90, sparql(_91, _92, P3), _94, _95, S3)`

No answers.

### `ent_graph(T3)`

- `ent_graph('default_graph')`

### `sh_focus_0(U3, V3)`

- `sh_focus_0(iri('https://example.org/directory#Alice'), 'sh_target')`
- `sh_focus_0(iri('https://example.org/directory#Bob'), 'sh_target')`

### `sh_focus_1(W3, X3)`

- `sh_focus_1(iri('https://example.org/directory#Alice'), sh_via(0, iri('https://example.org/directory#Alice'), 'sh_target'))`
- `sh_focus_1(iri('https://example.org/directory#Bob'), sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'))`

### `sh_issue_1(iri('https://example.org/directory#Alice'), Y3, Z3, A4, B4, C4)`

No answers.

### `sh_values_1(iri('https://example.org/directory#Alice'), D4)`

- `sh_values_1(iri('https://example.org/directory#Alice'), literal('Alice', datatype('http://www.w3.org/2001/XMLSchema#string')))`

### `sh_path_0(iri('https://example.org/directory#Alice'), E4)`

- `sh_path_0(iri('https://example.org/directory#Alice'), literal('Alice', datatype('http://www.w3.org/2001/XMLSchema#string')))`

### `sh_datatype_1_0(literal('Alice', datatype('http://www.w3.org/2001/XMLSchema#string')))`

Yes.

### `rv_valid_as(literal('Alice', datatype('http://www.w3.org/2001/XMLSchema#string')), iri('http://www.w3.org/2001/XMLSchema#string'))`

Yes.

### `rv_lexical('http://www.w3.org/2001/XMLSchema#string', 'Alice')`

Yes.

### `ent_count([literal('Alice', datatype('http://www.w3.org/2001/XMLSchema#string'))], F4)`

- `ent_count([literal('Alice', datatype('http://www.w3.org/2001/XMLSchema#string'))], 1)`

### `ent_count([], G4)`

- `ent_count([], 0)`

### `sh_issue_1(iri('https://example.org/directory#Bob'), Y3, Z3, A4, B4, C4)`

- `sh_issue_1(iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3')`

### `sh_values_1(iri('https://example.org/directory#Bob'), H4)`

No answers.

### `sh_path_0(iri('https://example.org/directory#Bob'), I4)`

No answers.

### `sh_focus_2(J4, K4)`

- `sh_focus_2(iri('https://example.org/directory#Alice'), sh_via(0, iri('https://example.org/directory#Alice'), 'sh_target'))`
- `sh_focus_2(iri('https://example.org/directory#Bob'), sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'))`

### `sh_issue_2(iri('https://example.org/directory#Alice'), L4, M4, N4, O4, P4)`

No answers.

### `sh_values_2(iri('https://example.org/directory#Alice'), Q4)`

- `sh_values_2(iri('https://example.org/directory#Alice'), 28)`

### `sh_path_1(iri('https://example.org/directory#Alice'), R4)`

- `sh_path_1(iri('https://example.org/directory#Alice'), 28)`

### `sh_datatype_2_1(28)`

Yes.

### `rv_valid_as(28, iri('http://www.w3.org/2001/XMLSchema#integer'))`

Yes.

### `ent_count([28], S4)`

- `ent_count([28], 1)`

### `sh_bound_2_2(28)`

Yes.

### `rv_order(28, 18, '>')`

Yes.

### `rv_valid(28)`

Yes.

### `rv_datatype(28, T4)`

- `rv_datatype(28, iri('http://www.w3.org/2001/XMLSchema#integer'))`

### `rv_valid(18)`

Yes.

### `rv_datatype(18, U4)`

- `rv_datatype(18, iri('http://www.w3.org/2001/XMLSchema#integer'))`

### `rv_valid_as(18, iri('http://www.w3.org/2001/XMLSchema#integer'))`

Yes.

### `srl_pair(28, 18, _125, W4, X4)`

- `srl_pair(28, 18, 'integer', 28, 18)`

### `srl_num(28, Y4, Z4)`

- `srl_num(28, 'integer', 28)`

### `srl_num(18, A5, B5)`

- `srl_num(18, 'integer', 18)`

### `srl_promote('integer', 'integer', C5)`

- `srl_promote('integer', 'integer', 'integer')`

### `srl_numeric_value('integer', 28, D5)`

- `srl_numeric_value('integer', 28, 28)`

### `srl_numeric_value('integer', 18, E5)`

- `srl_numeric_value('integer', 18, 18)`

### `srl_value_compare(28, 18, '>')`

Yes.

### `srl_compare(28, 18, '>')`

Yes.

### `srl_float_operand(28)`

Yes.

### `srl_float_operand(18)`

Yes.

### `rv_text_value(28, F5)`

No answers.

### `rv_temporal(28, G5, H5, I5)`

No answers.

### `rv_order(28, 18, '=')`

No.

### `srl_value_compare(28, 18, '=')`

No.

### `srl_compare(28, 18, '=')`

No.

### `sh_issue_2(iri('https://example.org/directory#Bob'), L4, M4, N4, O4, P4)`

- `sh_issue_2(iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7')`

### `sh_values_2(iri('https://example.org/directory#Bob'), J5)`

- `sh_values_2(iri('https://example.org/directory#Bob'), 17)`

### `sh_path_1(iri('https://example.org/directory#Bob'), K5)`

- `sh_path_1(iri('https://example.org/directory#Bob'), 17)`

### `sh_datatype_2_1(17)`

Yes.

### `rv_valid_as(17, iri('http://www.w3.org/2001/XMLSchema#integer'))`

Yes.

### `ent_count([17], L5)`

- `ent_count([17], 1)`

### `sh_bound_2_2(17)`

No.

### `rv_order(17, 18, '>')`

No.

### `rv_valid(17)`

Yes.

### `rv_datatype(17, M5)`

- `rv_datatype(17, iri('http://www.w3.org/2001/XMLSchema#integer'))`

### `srl_pair(17, 18, _143, O5, P5)`

- `srl_pair(17, 18, 'integer', 17, 18)`

### `srl_num(17, Q5, R5)`

- `srl_num(17, 'integer', 17)`

### `srl_numeric_value('integer', 17, S5)`

- `srl_numeric_value('integer', 17, 17)`

### `srl_value_compare(17, 18, '>')`

No.

### `srl_compare(17, 18, '>')`

No.

### `srl_float_operand(17)`

Yes.

### `rv_text_value(17, T5)`

No answers.

### `rv_temporal(17, U5, V5, W5)`

No answers.

### `rv_order(17, 18, '=')`

No.

### `srl_value_compare(17, 18, '=')`

No.

### `srl_compare(17, 18, '=')`

No.

### `sh_target_0(X5)`

- `sh_target_0(iri('https://example.org/directory#Alice'))`
- `sh_target_0(iri('https://example.org/directory#Bob'))`

### `sh_instance(Y5, iri('https://example.org/directory#Person'), 'default_graph')`

- `sh_instance(iri('https://example.org/directory#Alice'), iri('https://example.org/directory#Person'), 'default_graph')`
- `sh_instance(iri('https://example.org/directory#Bob'), iri('https://example.org/directory#Person'), 'default_graph')`

### `ent_resource(iri('https://example.org/directory#PersonShape'))`

Yes.

### `ent_resource(iri('https://example.org/directory#Alice'))`

Yes.

### `ent_resource(iri('https://example.org/directory#Bob'))`

Yes.

### `sh_instance(Z5, A6, B6)`

- `sh_instance(iri('https://example.org/directory#PersonShape'), iri('http://www.w3.org/ns/shacl#NodeShape'), 'default_graph')`
- `sh_instance(iri('https://example.org/directory#Alice'), iri('https://example.org/directory#Person'), 'default_graph')`
- `sh_instance(iri('https://example.org/directory#Bob'), iri('https://example.org/directory#Person'), 'default_graph')`

### `sh_target_1(C6)`

No answers.

### `sh_target_2(D6)`

No answers.

### `sh_violation(E6, F6, G6, H6, I6, J6, K6, L6, M6)`

- `sh_violation(iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`
- `sh_violation(iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph')`

### question 2(?N6, ?O6, ?P6)

- question 2([Bob], [name], Supply one name.)
- question 2([Bob], [age], The directory requires adults.)

### correct(?Q6, ?R6, ?S6)

- correct([Bob], [name], Supply one name.)
- correct([Bob], [age], The directory requires adults.)

### focus(?T6, ?U6)

- focus(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob])
- focus(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob])

### where(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, ?V6)

- where(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [name])

### message(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, ?W6)

- message(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, Supply one name.)

### where(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, ?V6)

- where(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [age])

### message(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, ?W6)

- message(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, The directory requires adults.)

### `ent_report(X6, iri('http://www.w3.org/ns/shacl#focusNode'), Y6, Z6)`

- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#focusNode'), iri('https://example.org/directory#Bob'), 'default_graph')`
- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#focusNode'), iri('https://example.org/directory#Bob'), 'default_graph')`

### md:resource(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`)

Yes.

### md:value([Bob], ?A7)

- md:value([Bob], [Bob])

### md:made([Bob], ?B7)

- md:made([Bob], [Bob])

### md:resource(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`)

Yes.

### `ent_report(C7, iri('http://www.w3.org/ns/shacl#resultPath'), D7, E7)`

- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#resultPath'), iri('https://example.org/directory#name'), 'default_graph')`
- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#resultPath'), iri('https://example.org/directory#age'), 'default_graph')`

### md:value([name], ?F7)

- md:value([name], [name])

### md:made([name], ?G7)

- md:made([name], [name])

### md:value([age], ?F7)

- md:value([age], [age])

### md:made([age], ?H7)

- md:made([age], [age])

### `ent_report(I7, iri('http://www.w3.org/ns/shacl#resultMessage'), J7, K7)`

- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#resultMessage'), literal('Supply one name.', lang('en')), 'default_graph')`
- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#resultMessage'), literal('The directory requires adults.', lang('en')), 'default_graph')`

### md:value(`literal('Supply one name.', lang('en'))`, ?L7)

- md:value(`literal('Supply one name.', lang('en'))`, Supply one name.)

### md:value(`literal('The directory requires adults.', lang('en'))`, ?L7)

- md:value(`literal('The directory requires adults.', lang('en'))`, The directory requires adults.)

### question 3(?M7, ?N7)

- question 3([Bob], [name])

### missing(?O7, ?P7)

- missing([Bob], [name])

### kind(`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [at least so many])

Yes.

### kind(`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [at least so many])

No.

### `ent_report(Q7, iri('http://www.w3.org/ns/shacl#sourceConstraintComponent'), R7, S7)`

- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#sourceConstraintComponent'), iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'default_graph')`
- `ent_report(skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#sourceConstraintComponent'), iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'default_graph')`

### md:value([at least so many], ?T7)

- md:value([at least so many], [at least so many])

### md:made([at least so many], ?U7)

- md:made([at least so many], [at least so many])

### md:value(<http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>, ?T7)

- md:value(<http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>, <http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>)

### md:made(<http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>, ?V7)

- md:made(<http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>, <http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent>)

### question 4(?W7)

- question 4([Alice])

### fine(?X7)

- fine([Alice])

### person(?Y7)

- person([Alice])
- person([Bob])

### failed([Alice])

No.

### failed([Bob])

Yes.

### md:resource([Alice])

Yes.

### md:resource([Bob])

Yes.

### `ent_report(Z7, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/directory#Person'), A8)`

No answers.

### check 1 holds(?B8, ?C8, ?D8)

- check 1 holds([Bob], [name], Supply one name.)
- check 1 holds([Bob], [age], The directory requires adults.)

### md:count(\[\[[Bob], [age], The directory requires adults.\], \[[Bob], [name], Supply one name.\]\], ?E8)

- md:count(\[\[[Bob], [age], The directory requires adults.\], \[[Bob], [name], Supply one name.\]\], 2)

### md:count(\[\[`skolem(768, 'Result', [iri('https://example.org/directory#AgeShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#age'), 17, iri('http://www.w3.org/ns/shacl#MinInclusiveConstraintComponent'), 'sh_none', 'sh_c_7', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob]\], \[`skolem(768, 'Result', [iri('https://example.org/directory#NameShape'), iri('https://example.org/directory#Bob'), iri('https://example.org/directory#name'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/directory#Bob'), 'sh_target'), 'default_graph'])`, [Bob]\]\], 2)

Yes.

### fine([Bob])

No.

### md:count("\[\]", ?F8)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?G8)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?H8)

- md:srl\_compare(0, 0, "=")

### check 1 fails(?I8, ?J8, ?K8)

No answers.

### check 1 holds([Bob], [name], Supply one name.)

Yes.

### check 1 holds([Bob], [age], The directory requires adults.)

Yes.

### check 2 holds(?L8, ?M8)

- check 2 holds([Bob], [name])

### check 2 fails(?N8, ?O8)

No answers.

### check 2 holds([Bob], [name])

Yes.

### correct([Bob], [name], Supply one name.)

Yes.

### correct([Bob], [age], The directory requires adults.)

Yes.

### missing([Bob], [name])

Yes.

### missing([Bob], [age])

No.

### fine([Alice])

Yes.

[Bob]: https://example.org/directory#Bob
[name]: https://example.org/directory#name
[age]: https://example.org/directory#age
[Alice]: https://example.org/directory#Alice
[conforms]: http://www.w3.org/ns/shacl#conforms
[at least so many]: http://www.w3.org/ns/shacl#MinCountConstraintComponent
[Person]: https://example.org/directory#Person
[focus node]: http://www.w3.org/ns/shacl#focusNode
[constraint component]: http://www.w3.org/ns/shacl#sourceConstraintComponent
[result path]: http://www.w3.org/ns/shacl#resultPath
[result message]: http://www.w3.org/ns/shacl#resultMessage
