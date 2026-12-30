# Proof in Logic Markdown

## Answers

### onList(?title)

- onList(Moby Whale)
- onList(Counting Stars)

### waiting(?title, ?reason)

- waiting(Rivers of Ice, Name an author.)

## Check results

### onList(?title)

- [x] onList(Moby Whale)
- [x] onList(Counting Stars)

### report(?problem, ?book)

- [x] report(`skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, <https://example.org/books#ice>)

## Steps

### question 1(Moby Whale)

Clause 6, line 54:

?title = Moby Whale

- onList(Moby Whale)

### onList(Moby Whale)

Clause 4, line 39:

?book = <https://example.org/books#whale>, ?title = Moby Whale

- suitable(<https://example.org/books#whale>)
- title(<https://example.org/books#whale>, Moby Whale)
- not incomplete(<https://example.org/books#whale>)

### suitable(<https://example.org/books#whale>)

Clause 2, line 29:

?book = <https://example.org/books#whale>, ?topic = <https://example.org/topics#whales>, ?theme = [science]

- topic(<https://example.org/books#whale>, <https://example.org/topics#whales>)
- under(<https://example.org/topics#whales>, [science])
- theme([science])

### topic(<https://example.org/books#whale>, <https://example.org/topics#whales>)

Clause 254, line 18:

`S` = <https://example.org/books#whale>, `O` = <https://example.org/topics#whales>, `G` = default\_graph, `V` = <https://example.org/topics#whales>

- <https://example.org/books#whale> [subject] <https://example.org/topics#whales>
- md:resource(<https://example.org/books#whale>)
- md:value(<https://example.org/topics#whales>, <https://example.org/topics#whales>)

### <https://example.org/books#whale> [subject] <https://example.org/topics#whales>

Clause 270.

### under(<https://example.org/topics#whales>, [science])

Clause 256, line 19:

`S` = <https://example.org/topics#whales>, `O` = [science], `G` = default\_graph, `V` = [science]

- <https://example.org/topics#whales> [falls under] [science]
- md:resource(<https://example.org/topics#whales>)
- md:value([science], [science])

### <https://example.org/topics#whales> [falls under] [science]

Clause 866:

`S` = <https://example.org/topics#whales>, `M` = <https://example.org/topics#biology>, `G` = default\_graph, `O` = [science]

- <https://example.org/topics#whales> [falls under] <https://example.org/topics#biology>
- <https://example.org/topics#biology> [falls under] [science]

### <https://example.org/topics#whales> [falls under] <https://example.org/topics#biology>

Clause 844:

`S` = <https://example.org/topics#whales>, `O` = <https://example.org/topics#biology>, `G` = default\_graph

- <https://example.org/topics#whales> <http://www.w3.org/2004/02/skos/core#broader> <https://example.org/topics#biology>

### <https://example.org/topics#whales> <http://www.w3.org/2004/02/skos/core#broader> <https://example.org/topics#biology>

Clause 263.

### <https://example.org/topics#biology> [falls under] [science]

Clause 844:

`S` = <https://example.org/topics#biology>, `O` = [science], `G` = default\_graph

- <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#broader> [science]

### <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#broader> [science]

Clause 262.

### title(<https://example.org/books#whale>, Moby Whale)

Clause 252, line 17:

`S` = <https://example.org/books#whale>, `O` = `literal('Moby Whale', datatype('http://www.w3.org/2001/XMLSchema#string'))`, `G` = default\_graph, `V` = Moby Whale

- <https://example.org/books#whale> [title] `literal('Moby Whale', datatype('http://www.w3.org/2001/XMLSchema#string'))`
- md:resource(<https://example.org/books#whale>)
- md:value(`literal('Moby Whale', datatype('http://www.w3.org/2001/XMLSchema#string'))`, Moby Whale)

### <https://example.org/books#whale> [title] `literal('Moby Whale', datatype('http://www.w3.org/2001/XMLSchema#string'))`

Clause 268.

### question 1(Counting Stars)

Clause 6, line 54:

?title = Counting Stars

- onList(Counting Stars)

### onList(Counting Stars)

Clause 4, line 39:

?book = <https://example.org/books#stars>, ?title = Counting Stars

- suitable(<https://example.org/books#stars>)
- title(<https://example.org/books#stars>, Counting Stars)
- not incomplete(<https://example.org/books#stars>)

### suitable(<https://example.org/books#stars>)

Clause 2, line 29:

?book = <https://example.org/books#stars>, ?topic = <https://example.org/topics#astronomy>, ?theme = [science]

- topic(<https://example.org/books#stars>, <https://example.org/topics#astronomy>)
- under(<https://example.org/topics#astronomy>, [science])
- theme([science])

### topic(<https://example.org/books#stars>, <https://example.org/topics#astronomy>)

Clause 254, line 18:

`S` = <https://example.org/books#stars>, `O` = <https://example.org/topics#astronomy>, `G` = default\_graph, `V` = <https://example.org/topics#astronomy>

- <https://example.org/books#stars> [subject] <https://example.org/topics#astronomy>
- md:resource(<https://example.org/books#stars>)
- md:value(<https://example.org/topics#astronomy>, <https://example.org/topics#astronomy>)

### <https://example.org/books#stars> [subject] <https://example.org/topics#astronomy>

Clause 274.

### under(<https://example.org/topics#astronomy>, [science])

Clause 256, line 19:

`S` = <https://example.org/topics#astronomy>, `O` = [science], `G` = default\_graph, `V` = [science]

- <https://example.org/topics#astronomy> [falls under] [science]
- md:resource(<https://example.org/topics#astronomy>)
- md:value([science], [science])

### <https://example.org/topics#astronomy> [falls under] [science]

Clause 844:

`S` = <https://example.org/topics#astronomy>, `O` = [science], `G` = default\_graph

- <https://example.org/topics#astronomy> <http://www.w3.org/2004/02/skos/core#broader> [science]

### <https://example.org/topics#astronomy> <http://www.w3.org/2004/02/skos/core#broader> [science]

Clause 264.

### title(<https://example.org/books#stars>, Counting Stars)

Clause 252, line 17:

`S` = <https://example.org/books#stars>, `O` = `literal('Counting Stars', datatype('http://www.w3.org/2001/XMLSchema#string'))`, `G` = default\_graph, `V` = Counting Stars

- <https://example.org/books#stars> [title] `literal('Counting Stars', datatype('http://www.w3.org/2001/XMLSchema#string'))`
- md:resource(<https://example.org/books#stars>)
- md:value(`literal('Counting Stars', datatype('http://www.w3.org/2001/XMLSchema#string'))`, Counting Stars)

### <https://example.org/books#stars> [title] `literal('Counting Stars', datatype('http://www.w3.org/2001/XMLSchema#string'))`

Clause 272.

### suitable(<https://example.org/books#ice>)

Clause 2, line 29:

?book = <https://example.org/books#ice>, ?topic = <https://example.org/topics#glaciers>, ?theme = [science]

- topic(<https://example.org/books#ice>, <https://example.org/topics#glaciers>)
- under(<https://example.org/topics#glaciers>, [science])
- theme([science])

### topic(<https://example.org/books#ice>, <https://example.org/topics#glaciers>)

Clause 254, line 18:

`S` = <https://example.org/books#ice>, `O` = <https://example.org/topics#glaciers>, `G` = default\_graph, `V` = <https://example.org/topics#glaciers>

- <https://example.org/books#ice> [subject] <https://example.org/topics#glaciers>
- md:resource(<https://example.org/books#ice>)
- md:value(<https://example.org/topics#glaciers>, <https://example.org/topics#glaciers>)

### <https://example.org/books#ice> [subject] <https://example.org/topics#glaciers>

Clause 277.

### under(<https://example.org/topics#glaciers>, [science])

Clause 256, line 19:

`S` = <https://example.org/topics#glaciers>, `O` = [science], `G` = default\_graph, `V` = [science]

- <https://example.org/topics#glaciers> [falls under] [science]
- md:resource(<https://example.org/topics#glaciers>)
- md:value([science], [science])

### <https://example.org/topics#glaciers> [falls under] [science]

Clause 844:

`S` = <https://example.org/topics#glaciers>, `O` = [science], `G` = default\_graph

- <https://example.org/topics#glaciers> <http://www.w3.org/2004/02/skos/core#broader> [science]

### <https://example.org/topics#glaciers> <http://www.w3.org/2004/02/skos/core#broader> [science]

Clause 265.

### title(<https://example.org/books#ice>, Rivers of Ice)

Clause 252, line 17:

`S` = <https://example.org/books#ice>, `O` = `literal('Rivers of Ice', datatype('http://www.w3.org/2001/XMLSchema#string'))`, `G` = default\_graph, `V` = Rivers of Ice

- <https://example.org/books#ice> [title] `literal('Rivers of Ice', datatype('http://www.w3.org/2001/XMLSchema#string'))`
- md:resource(<https://example.org/books#ice>)
- md:value(`literal('Rivers of Ice', datatype('http://www.w3.org/2001/XMLSchema#string'))`, Rivers of Ice)

### <https://example.org/books#ice> [title] `literal('Rivers of Ice', datatype('http://www.w3.org/2001/XMLSchema#string'))`

Clause 276.

### title(<https://example.org/books#bread>, Bread for Beginners)

Clause 252, line 17:

`S` = <https://example.org/books#bread>, `O` = `literal('Bread for Beginners', datatype('http://www.w3.org/2001/XMLSchema#string'))`, `G` = default\_graph, `V` = Bread for Beginners

- <https://example.org/books#bread> [title] `literal('Bread for Beginners', datatype('http://www.w3.org/2001/XMLSchema#string'))`
- md:resource(<https://example.org/books#bread>)
- md:value(`literal('Bread for Beginners', datatype('http://www.w3.org/2001/XMLSchema#string'))`, Bread for Beginners)

### <https://example.org/books#bread> [title] `literal('Bread for Beginners', datatype('http://www.w3.org/2001/XMLSchema#string'))`

Clause 279.

### incomplete(<https://example.org/books#ice>)

Clause 3, line 35:

?problem = `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, ?book = <https://example.org/books#ice>

- report(`skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, <https://example.org/books#ice>)

### report(`skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, <https://example.org/books#ice>)

Clause 259, line 20:

`S` = `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, `O` = <https://example.org/books#ice>, `G` = default\_graph, `V` = <https://example.org/books#ice>

- `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` [focus node] <https://example.org/books#ice>
- md:resource(`skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`)
- md:value(<https://example.org/books#ice>, <https://example.org/books#ice>)

### `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` [focus node] <https://example.org/books#ice>

Clause 914:

`Result` = `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, `S` = `bnode('reading-list-md.ttl', 'b1')`, `F` = <https://example.org/books#ice>, `P` = <http://purl.org/dc/terms/creator>, `V` = sh\_none, `C` = <http://www.w3.org/ns/shacl#MinCountConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_1, `X` = `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(907, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(907, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_1', iri('http://www.w3.org/ns/shacl#Violation'))`

### `sh_result(skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`

Clause 913:

`S` = `bnode('reading-list-md.ttl', 'b1')`, `F` = <https://example.org/books#ice>, `P` = <http://purl.org/dc/terms/creator>, `V` = sh\_none, `C` = <http://www.w3.org/ns/shacl#MinCountConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_1, `X` = `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')`, `G` = default\_graph, `Result` = `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`

- `sh_violation(bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`

### `sh_violation(bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`

Clause 1057:

`F` = <https://example.org/books#ice>, `X` = `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')`, `P` = <http://purl.org/dc/terms/creator>, `V` = sh\_none, `C` = <http://www.w3.org/ns/shacl#MinCountConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_1

- `sh_focus_1(iri('https://example.org/books#ice'), sh_via(0, iri('https://example.org/books#ice'), 'sh_target'))`
- `sh_issue_1(iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1')`

### `sh_focus_1(iri('https://example.org/books#ice'), sh_via(0, iri('https://example.org/books#ice'), 'sh_target'))`

Clause 1042:

`F` = <https://example.org/books#ice>, `X` = sh\_target, `V` = <https://example.org/books#ice>

- `sh_focus_0(iri('https://example.org/books#ice'), 'sh_target')`
- `sh_values_0(iri('https://example.org/books#ice'), iri('https://example.org/books#ice'))`

### `sh_focus_0(iri('https://example.org/books#ice'), 'sh_target')`

Clause 1038:

`F` = <https://example.org/books#ice>

- `sh_target_0(iri('https://example.org/books#ice'))`

### `sh_target_0(iri('https://example.org/books#ice'))`

Clause 1036:

`F` = <https://example.org/books#ice>

- `sh_instance(iri('https://example.org/books#ice'), iri('https://example.org/books#Book'), 'default_graph')`

### `sh_instance(iri('https://example.org/books#ice'), iri('https://example.org/books#Book'), 'default_graph')`

Clause 876:

`X` = <https://example.org/books#ice>, `C` = <https://example.org/books#Book>, `G` = default\_graph

- <https://example.org/books#ice> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/books#Book>
- `ent_resource(iri('https://example.org/books#ice'))`

### <https://example.org/books#ice> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/books#Book>

Clause 275.

### `sh_issue_1(iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1')`

Clause 1054:

`F` = <https://example.org/books#ice>, `V` = ?A, `Values` = "\[\]", `N` = 0

- `findall_sorted(A, sh_values_1(iri('https://example.org/books#ice'), A), [])`
- `ent_count([], 0)`
- 0 \< 1

### `sh_report(skolem(907, 'Report', ['default_graph']), 'default_graph')`

Clause 907:

`G` = default\_graph, `Report` = `skolem(907, 'Report', ['default_graph'])`

- `ent_graph('default_graph')`

### `ent_graph('default_graph')`

Clause 318:

`S` = <https://example.org/topics#biology>, `P` = <http://www.w3.org/2004/02/skos/core#broader>, `O` = [science], `G` = default\_graph

- <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#broader> [science]

### topic(<https://example.org/books#bread>, <https://example.org/topics#baking>)

Clause 254, line 18:

`S` = <https://example.org/books#bread>, `O` = <https://example.org/topics#baking>, `G` = default\_graph, `V` = <https://example.org/topics#baking>

- <https://example.org/books#bread> [subject] <https://example.org/topics#baking>
- md:resource(<https://example.org/books#bread>)
- md:value(<https://example.org/topics#baking>, <https://example.org/topics#baking>)

### <https://example.org/books#bread> [subject] <https://example.org/topics#baking>

Clause 281.

### under(<https://example.org/topics#biology>, [science])

Clause 256, line 19:

`S` = <https://example.org/topics#biology>, `O` = [science], `G` = default\_graph, `V` = [science]

- <https://example.org/topics#biology> [falls under] [science]
- md:resource(<https://example.org/topics#biology>)
- md:value([science], [science])

### under(<https://example.org/topics#whales>, <https://example.org/topics#biology>)

Clause 256, line 19:

`S` = <https://example.org/topics#whales>, `O` = <https://example.org/topics#biology>, `G` = default\_graph, `V` = <https://example.org/topics#biology>

- <https://example.org/topics#whales> [falls under] <https://example.org/topics#biology>
- md:resource(<https://example.org/topics#whales>)
- md:value(<https://example.org/topics#biology>, <https://example.org/topics#biology>)

### under(<https://example.org/topics#baking>, <https://example.org/topics#cooking>)

Clause 256, line 19:

`S` = <https://example.org/topics#baking>, `O` = <https://example.org/topics#cooking>, `G` = default\_graph, `V` = <https://example.org/topics#cooking>

- <https://example.org/topics#baking> [falls under] <https://example.org/topics#cooking>
- md:resource(<https://example.org/topics#baking>)
- md:value(<https://example.org/topics#cooking>, <https://example.org/topics#cooking>)

### <https://example.org/topics#baking> [falls under] <https://example.org/topics#cooking>

Clause 844:

`S` = <https://example.org/topics#baking>, `O` = <https://example.org/topics#cooking>, `G` = default\_graph

- <https://example.org/topics#baking> <http://www.w3.org/2004/02/skos/core#broader> <https://example.org/topics#cooking>

### <https://example.org/topics#baking> <http://www.w3.org/2004/02/skos/core#broader> <https://example.org/topics#cooking>

Clause 266.

### [science] <http://www.w3.org/2004/02/skos/core#narrower> <https://example.org/topics#biology>

Clause 846:

`S` = <https://example.org/topics#biology>, `O` = [science], `G` = default\_graph

- <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#broader> [science]

### <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#narrower> <https://example.org/topics#whales>

Clause 846:

`S` = <https://example.org/topics#whales>, `O` = <https://example.org/topics#biology>, `G` = default\_graph

- <https://example.org/topics#whales> <http://www.w3.org/2004/02/skos/core#broader> <https://example.org/topics#biology>

### [science] <http://www.w3.org/2004/02/skos/core#narrower> <https://example.org/topics#astronomy>

Clause 846:

`S` = <https://example.org/topics#astronomy>, `O` = [science], `G` = default\_graph

- <https://example.org/topics#astronomy> <http://www.w3.org/2004/02/skos/core#broader> [science]

### [science] <http://www.w3.org/2004/02/skos/core#narrower> <https://example.org/topics#glaciers>

Clause 846:

`S` = <https://example.org/topics#glaciers>, `O` = [science], `G` = default\_graph

- <https://example.org/topics#glaciers> <http://www.w3.org/2004/02/skos/core#broader> [science]

### <https://example.org/topics#cooking> <http://www.w3.org/2004/02/skos/core#narrower> <https://example.org/topics#baking>

Clause 846:

`S` = <https://example.org/topics#baking>, `O` = <https://example.org/topics#cooking>, `G` = default\_graph

- <https://example.org/topics#baking> <http://www.w3.org/2004/02/skos/core#broader> <https://example.org/topics#cooking>

### [science] <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#biology>

Clause 848:

`S` = <https://example.org/topics#biology>, `O` = [science], `G` = default\_graph

- <https://example.org/topics#biology> [falls under] [science]

### <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#whales>

Clause 848:

`S` = <https://example.org/topics#whales>, `O` = <https://example.org/topics#biology>, `G` = default\_graph

- <https://example.org/topics#whales> [falls under] <https://example.org/topics#biology>

### [science] <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#astronomy>

Clause 848:

`S` = <https://example.org/topics#astronomy>, `O` = [science], `G` = default\_graph

- <https://example.org/topics#astronomy> [falls under] [science]

### [science] <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#glaciers>

Clause 848:

`S` = <https://example.org/topics#glaciers>, `O` = [science], `G` = default\_graph

- <https://example.org/topics#glaciers> [falls under] [science]

### <https://example.org/topics#cooking> <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#baking>

Clause 848:

`S` = <https://example.org/topics#baking>, `O` = <https://example.org/topics#cooking>, `G` = default\_graph

- <https://example.org/topics#baking> [falls under] <https://example.org/topics#cooking>

### [science] <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#whales>

Clause 867:

`S` = [science], `M` = <https://example.org/topics#biology>, `G` = default\_graph, `O` = <https://example.org/topics#whales>

- [science] <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#biology>
- <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#whales>

### <http://www.w3.org/2004/02/skos/core#Concept> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#Concept>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#Class>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#Concept'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'))`

### <http://www.w3.org/2004/02/skos/core#ConceptScheme> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#ConceptScheme>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#Class>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'))`

### <http://www.w3.org/2004/02/skos/core#Collection> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#Collection>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#Class>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#Collection'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'))`

### <http://www.w3.org/2004/02/skos/core#OrderedCollection> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#OrderedCollection>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#Class>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'))`

### <http://www.w3.org/2004/02/skos/core#inScheme> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#inScheme>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#hasTopConcept> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#hasTopConcept>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#topConceptOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#topConceptOf>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#semanticRelation> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#semanticRelation>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#broader> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#broader>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#narrower> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#narrower>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#related> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#related>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### [falls under] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 869:

`G` = default\_graph, `S` = [falls under], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#narrowerTransitive>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#member> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#member>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#member'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#memberList> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#memberList>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#mappingRelation> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#mappingRelation>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#closeMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#closeMatch>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#exactMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#exactMatch>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#broadMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#broadMatch>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#narrowMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#narrowMatch>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#relatedMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#relatedMatch>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#ObjectProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#prefLabel> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#label>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#prefLabel>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2000/01/rdf-schema#label>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#label'))`

### <http://www.w3.org/2004/02/skos/core#prefLabel> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#prefLabel>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#prefLabel> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#prefLabel>, `P` = <http://www.w3.org/2000/01/rdf-schema#range>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'))`

### <http://www.w3.org/2004/02/skos/core#altLabel> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#label>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#altLabel>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2000/01/rdf-schema#label>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#label'))`

### <http://www.w3.org/2004/02/skos/core#altLabel> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#altLabel>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#altLabel> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#altLabel>, `P` = <http://www.w3.org/2000/01/rdf-schema#range>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'))`

### <http://www.w3.org/2004/02/skos/core#hiddenLabel> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#label>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#hiddenLabel>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2000/01/rdf-schema#label>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#label'))`

### <http://www.w3.org/2004/02/skos/core#hiddenLabel> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#hiddenLabel>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#hiddenLabel> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#hiddenLabel>, `P` = <http://www.w3.org/2000/01/rdf-schema#range>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'))`

### <http://www.w3.org/2004/02/skos/core#changeNote> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#note>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#changeNote>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#note>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#changeNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'))`

### <http://www.w3.org/2004/02/skos/core#changeNote> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#changeNote>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#changeNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#definition> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#note>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#definition>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#note>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#definition'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'))`

### <http://www.w3.org/2004/02/skos/core#definition> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#definition>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#definition'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#editorialNote> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#note>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#editorialNote>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#note>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#editorialNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'))`

### <http://www.w3.org/2004/02/skos/core#editorialNote> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#editorialNote>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#editorialNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#example> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#note>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#example>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#note>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#example'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'))`

### <http://www.w3.org/2004/02/skos/core#example> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#example>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#example'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#historyNote> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#note>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#historyNote>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#note>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#historyNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'))`

### <http://www.w3.org/2004/02/skos/core#historyNote> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#historyNote>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#historyNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#scopeNote> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#note>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#scopeNote>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#note>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#scopeNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'))`

### <http://www.w3.org/2004/02/skos/core#scopeNote> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#scopeNote>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#scopeNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#note> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#note>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#AnnotationProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#note'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#notation> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#DatatypeProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#notation>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#DatatypeProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#notation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#DatatypeProperty'))`

### <http://www.w3.org/2004/02/skos/core#inScheme> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2004/02/skos/core#ConceptScheme>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#inScheme>, `P` = <http://www.w3.org/2000/01/rdf-schema#range>, `O` = <http://www.w3.org/2004/02/skos/core#ConceptScheme>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'))`

### <http://www.w3.org/2004/02/skos/core#hasTopConcept> <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/2004/02/skos/core#ConceptScheme>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#hasTopConcept>, `P` = <http://www.w3.org/2000/01/rdf-schema#domain>, `O` = <http://www.w3.org/2004/02/skos/core#ConceptScheme>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'))`

### <http://www.w3.org/2004/02/skos/core#hasTopConcept> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#hasTopConcept>, `P` = <http://www.w3.org/2000/01/rdf-schema#range>, `O` = <http://www.w3.org/2004/02/skos/core#Concept>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2004/02/skos/core#Concept'))`

### <http://www.w3.org/2004/02/skos/core#topConceptOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#inScheme>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#topConceptOf>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#inScheme>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#inScheme'))`

### <http://www.w3.org/2004/02/skos/core#topConceptOf> <http://www.w3.org/2002/07/owl#inverseOf> <http://www.w3.org/2004/02/skos/core#hasTopConcept>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#topConceptOf>, `P` = <http://www.w3.org/2002/07/owl#inverseOf>, `O` = <http://www.w3.org/2004/02/skos/core#hasTopConcept>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'))`

### <http://www.w3.org/2004/02/skos/core#semanticRelation> <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#semanticRelation>, `P` = <http://www.w3.org/2000/01/rdf-schema#domain>, `O` = <http://www.w3.org/2004/02/skos/core#Concept>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#Concept'))`

### <http://www.w3.org/2004/02/skos/core#semanticRelation> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#semanticRelation>, `P` = <http://www.w3.org/2000/01/rdf-schema#range>, `O` = <http://www.w3.org/2004/02/skos/core#Concept>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2004/02/skos/core#Concept'))`

### [falls under] <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#semanticRelation>

Clause 869:

`G` = default\_graph, `S` = [falls under], `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#semanticRelation>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'))`

### <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#semanticRelation>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#narrowerTransitive>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#semanticRelation>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'))`

### <http://www.w3.org/2004/02/skos/core#related> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#semanticRelation>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#related>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#semanticRelation>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'))`

### <http://www.w3.org/2004/02/skos/core#mappingRelation> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#semanticRelation>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#mappingRelation>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#semanticRelation>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'))`

### <http://www.w3.org/2004/02/skos/core#broader> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [falls under]

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#broader>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = [falls under]

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'))`

### <http://www.w3.org/2004/02/skos/core#narrower> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#narrowerTransitive>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#narrower>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#narrowerTransitive>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'))`

### <http://www.w3.org/2004/02/skos/core#broader> <http://www.w3.org/2002/07/owl#inverseOf> <http://www.w3.org/2004/02/skos/core#narrower>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#broader>, `P` = <http://www.w3.org/2002/07/owl#inverseOf>, `O` = <http://www.w3.org/2004/02/skos/core#narrower>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#narrower'))`

### [falls under] <http://www.w3.org/2002/07/owl#inverseOf> <http://www.w3.org/2004/02/skos/core#narrowerTransitive>

Clause 869:

`G` = default\_graph, `S` = [falls under], `P` = <http://www.w3.org/2002/07/owl#inverseOf>, `O` = <http://www.w3.org/2004/02/skos/core#narrowerTransitive>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'))`

### <http://www.w3.org/2004/02/skos/core#member> <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/2004/02/skos/core#Collection>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#member>, `P` = <http://www.w3.org/2000/01/rdf-schema#domain>, `O` = <http://www.w3.org/2004/02/skos/core#Collection>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#member'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#Collection'))`

### <http://www.w3.org/2004/02/skos/core#memberList> <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/2004/02/skos/core#OrderedCollection>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#memberList>, `P` = <http://www.w3.org/2000/01/rdf-schema#domain>, `O` = <http://www.w3.org/2004/02/skos/core#OrderedCollection>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'))`

### <http://www.w3.org/2004/02/skos/core#OrderedCollection> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2004/02/skos/core#Collection>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#OrderedCollection>, `P` = <http://www.w3.org/2000/01/rdf-schema#subClassOf>, `O` = <http://www.w3.org/2004/02/skos/core#Collection>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2004/02/skos/core#Collection'))`

### <http://www.w3.org/2004/02/skos/core#memberList> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/1999/02/22-rdf-syntax-ns#List>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#memberList>, `P` = <http://www.w3.org/2000/01/rdf-schema#range>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#List>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#List'))`

### <http://www.w3.org/2004/02/skos/core#memberList> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#FunctionalProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#memberList>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#FunctionalProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#FunctionalProperty'))`

### <http://www.w3.org/2004/02/skos/core#closeMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#mappingRelation>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#closeMatch>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#mappingRelation>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'))`

### <http://www.w3.org/2004/02/skos/core#exactMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#closeMatch>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#exactMatch>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#closeMatch>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'))`

### <http://www.w3.org/2004/02/skos/core#broadMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#mappingRelation>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#broadMatch>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#mappingRelation>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'))`

### <http://www.w3.org/2004/02/skos/core#broadMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#broader>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#broadMatch>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#broader>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#broader'))`

### <http://www.w3.org/2004/02/skos/core#narrowMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#mappingRelation>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#narrowMatch>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#mappingRelation>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'))`

### <http://www.w3.org/2004/02/skos/core#narrowMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#narrower>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#narrowMatch>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#narrower>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#narrower'))`

### <http://www.w3.org/2004/02/skos/core#relatedMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#mappingRelation>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#relatedMatch>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#mappingRelation>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'))`

### <http://www.w3.org/2004/02/skos/core#relatedMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#related>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#relatedMatch>, `P` = <http://www.w3.org/2000/01/rdf-schema#subPropertyOf>, `O` = <http://www.w3.org/2004/02/skos/core#related>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#related'))`

### <http://www.w3.org/2004/02/skos/core#broadMatch> <http://www.w3.org/2002/07/owl#inverseOf> <http://www.w3.org/2004/02/skos/core#narrowMatch>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#broadMatch>, `P` = <http://www.w3.org/2002/07/owl#inverseOf>, `O` = <http://www.w3.org/2004/02/skos/core#narrowMatch>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#narrowMatch'))`

### <http://www.w3.org/2004/02/skos/core#related> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#SymmetricProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#related>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#SymmetricProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'))`

### <http://www.w3.org/2004/02/skos/core#relatedMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#SymmetricProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#relatedMatch>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#SymmetricProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'))`

### <http://www.w3.org/2004/02/skos/core#closeMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#SymmetricProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#closeMatch>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#SymmetricProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'))`

### <http://www.w3.org/2004/02/skos/core#exactMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#SymmetricProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#exactMatch>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#SymmetricProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'))`

### [falls under] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#TransitiveProperty>

Clause 869:

`G` = default\_graph, `S` = [falls under], `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#TransitiveProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'))`

### <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#TransitiveProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#narrowerTransitive>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#TransitiveProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'))`

### <http://www.w3.org/2004/02/skos/core#exactMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#TransitiveProperty>

Clause 869:

`G` = default\_graph, `S` = <http://www.w3.org/2004/02/skos/core#exactMatch>, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#type>, `O` = <http://www.w3.org/2002/07/owl#TransitiveProperty>

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'))`

### <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#semanticRelation> [science]

Clause 840:

`S` = <https://example.org/topics#biology>, `O` = [science], `G` = default\_graph

- <https://example.org/topics#biology> [falls under] [science]

### <https://example.org/topics#whales> <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#biology>

Clause 840:

`S` = <https://example.org/topics#whales>, `O` = <https://example.org/topics#biology>, `G` = default\_graph

- <https://example.org/topics#whales> [falls under] <https://example.org/topics#biology>

### <https://example.org/topics#astronomy> <http://www.w3.org/2004/02/skos/core#semanticRelation> [science]

Clause 840:

`S` = <https://example.org/topics#astronomy>, `O` = [science], `G` = default\_graph

- <https://example.org/topics#astronomy> [falls under] [science]

### <https://example.org/topics#glaciers> <http://www.w3.org/2004/02/skos/core#semanticRelation> [science]

Clause 840:

`S` = <https://example.org/topics#glaciers>, `O` = [science], `G` = default\_graph

- <https://example.org/topics#glaciers> [falls under] [science]

### <https://example.org/topics#baking> <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#cooking>

Clause 840:

`S` = <https://example.org/topics#baking>, `O` = <https://example.org/topics#cooking>, `G` = default\_graph

- <https://example.org/topics#baking> [falls under] <https://example.org/topics#cooking>

### <https://example.org/topics#whales> <http://www.w3.org/2004/02/skos/core#semanticRelation> [science]

Clause 840:

`S` = <https://example.org/topics#whales>, `O` = [science], `G` = default\_graph

- <https://example.org/topics#whales> [falls under] [science]

### [science] <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#biology>

Clause 841:

`S` = [science], `O` = <https://example.org/topics#biology>, `G` = default\_graph

- [science] <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#biology>

### <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#whales>

Clause 841:

`S` = <https://example.org/topics#biology>, `O` = <https://example.org/topics#whales>, `G` = default\_graph

- <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#whales>

### [science] <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#astronomy>

Clause 841:

`S` = [science], `O` = <https://example.org/topics#astronomy>, `G` = default\_graph

- [science] <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#astronomy>

### [science] <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#glaciers>

Clause 841:

`S` = [science], `O` = <https://example.org/topics#glaciers>, `G` = default\_graph

- [science] <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#glaciers>

### <https://example.org/topics#cooking> <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#baking>

Clause 841:

`S` = <https://example.org/topics#cooking>, `O` = <https://example.org/topics#baking>, `G` = default\_graph

- <https://example.org/topics#cooking> <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#baking>

### [science] <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#whales>

Clause 841:

`S` = [science], `O` = <https://example.org/topics#whales>, `G` = default\_graph

- [science] <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#whales>

### <https://example.org/topics#biology> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 838:

`S` = <https://example.org/topics#biology>, `O` = [science], `G` = default\_graph

- <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#semanticRelation> [science]

### <https://example.org/topics#whales> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 838:

`S` = <https://example.org/topics#whales>, `O` = <https://example.org/topics#biology>, `G` = default\_graph

- <https://example.org/topics#whales> <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#biology>

### <https://example.org/topics#astronomy> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 838:

`S` = <https://example.org/topics#astronomy>, `O` = [science], `G` = default\_graph

- <https://example.org/topics#astronomy> <http://www.w3.org/2004/02/skos/core#semanticRelation> [science]

### <https://example.org/topics#glaciers> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 838:

`S` = <https://example.org/topics#glaciers>, `O` = [science], `G` = default\_graph

- <https://example.org/topics#glaciers> <http://www.w3.org/2004/02/skos/core#semanticRelation> [science]

### <https://example.org/topics#baking> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 838:

`S` = <https://example.org/topics#baking>, `O` = <https://example.org/topics#cooking>, `G` = default\_graph

- <https://example.org/topics#baking> <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#cooking>

### [science] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 838:

`S` = [science], `O` = <https://example.org/topics#biology>, `G` = default\_graph

- [science] <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#biology>

### <https://example.org/topics#cooking> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 838:

`S` = <https://example.org/topics#cooking>, `O` = <https://example.org/topics#baking>, `G` = default\_graph

- <https://example.org/topics#cooking> <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#baking>

### `skolem(907, 'Report', ['default_graph'])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/ns/shacl#ValidationReport>

Clause 909:

`Report` = `skolem(907, 'Report', ['default_graph'])`, `G` = default\_graph

- `sh_report(skolem(907, 'Report', ['default_graph']), 'default_graph')`

### `skolem(907, 'Report', ['default_graph'])` <http://www.w3.org/ns/shacl#conforms> `literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`

Clause 911:

`Report` = `skolem(907, 'Report', ['default_graph'])`, `G` = default\_graph

- `sh_report(skolem(907, 'Report', ['default_graph']), 'default_graph')`
- `sh_any('default_graph')`

### `sh_any('default_graph')`

Clause 908:

`G` = default\_graph, `_0` = `bnode('reading-list-md.ttl', 'b1')`, `_1` = <https://example.org/books#ice>, `_2` = <http://purl.org/dc/terms/creator>, `_3` = sh\_none, `_4` = <http://www.w3.org/ns/shacl#MinCountConstraintComponent>, `_5` = sh\_none, `I` = sh\_c\_1, `_6` = `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_violation(bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`
- `sh_constraint('sh_c_1', iri('http://www.w3.org/ns/shacl#Violation'))`
- `sh_disallowed(iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(907, 'Report', ['default_graph'])` <http://www.w3.org/ns/shacl#result> `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`

Clause 914:

`Result` = `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, `S` = `bnode('reading-list-md.ttl', 'b1')`, `F` = <https://example.org/books#ice>, `P` = <http://purl.org/dc/terms/creator>, `V` = sh\_none, `C` = <http://www.w3.org/ns/shacl#MinCountConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_1, `X` = `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(907, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(907, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_1', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/ns/shacl#ValidationResult>

Clause 914:

`Result` = `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, `S` = `bnode('reading-list-md.ttl', 'b1')`, `F` = <https://example.org/books#ice>, `P` = <http://purl.org/dc/terms/creator>, `V` = sh\_none, `C` = <http://www.w3.org/ns/shacl#MinCountConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_1, `X` = `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(907, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(907, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_1', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` <http://www.w3.org/ns/shacl#sourceShape> `bnode('reading-list-md.ttl', 'b1')`

Clause 914:

`Result` = `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, `S` = `bnode('reading-list-md.ttl', 'b1')`, `F` = <https://example.org/books#ice>, `P` = <http://purl.org/dc/terms/creator>, `V` = sh\_none, `C` = <http://www.w3.org/ns/shacl#MinCountConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_1, `X` = `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(907, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(907, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_1', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` <http://www.w3.org/ns/shacl#sourceConstraintComponent> <http://www.w3.org/ns/shacl#MinCountConstraintComponent>

Clause 914:

`Result` = `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, `S` = `bnode('reading-list-md.ttl', 'b1')`, `F` = <https://example.org/books#ice>, `P` = <http://purl.org/dc/terms/creator>, `V` = sh\_none, `C` = <http://www.w3.org/ns/shacl#MinCountConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_1, `X` = `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(907, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(907, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_1', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` <http://www.w3.org/ns/shacl#resultSeverity> <http://www.w3.org/ns/shacl#Violation>

Clause 914:

`Result` = `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, `S` = `bnode('reading-list-md.ttl', 'b1')`, `F` = <https://example.org/books#ice>, `P` = <http://purl.org/dc/terms/creator>, `V` = sh\_none, `C` = <http://www.w3.org/ns/shacl#MinCountConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_1, `X` = `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(907, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(907, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_1', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` <http://www.w3.org/ns/shacl#resultPath> <http://purl.org/dc/terms/creator>

Clause 915:

`R` = `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, `S` = `bnode('reading-list-md.ttl', 'b1')`, `F` = <https://example.org/books#ice>, `P` = <http://purl.org/dc/terms/creator>, `V` = sh\_none, `C` = <http://www.w3.org/ns/shacl#MinCountConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_1, `X` = `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')`, `G` = default\_graph

- `sh_result(skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`
- <http://purl.org/dc/terms/creator> \!= sh\_none

### `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` [message] `literal('Name an author.', datatype('http://www.w3.org/2001/XMLSchema#string'))`

Clause 917:

`R` = `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, `S` = `bnode('reading-list-md.ttl', 'b1')`, `F` = <https://example.org/books#ice>, `P` = <http://purl.org/dc/terms/creator>, `V` = sh\_none, `C` = <http://www.w3.org/ns/shacl#MinCountConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_1, `X` = `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')`, `G` = default\_graph, `Message` = `literal('Name an author.', datatype('http://www.w3.org/2001/XMLSchema#string'))`

- `sh_result(skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`
- `sh_constraint_message('sh_c_1', literal('Name an author.', datatype('http://www.w3.org/2001/XMLSchema#string')))`

### `sh_focus_0(iri('https://example.org/books#whale'), 'sh_target')`

Clause 1038:

`F` = <https://example.org/books#whale>

- `sh_target_0(iri('https://example.org/books#whale'))`

### `sh_target_0(iri('https://example.org/books#whale'))`

Clause 1036:

`F` = <https://example.org/books#whale>

- `sh_instance(iri('https://example.org/books#whale'), iri('https://example.org/books#Book'), 'default_graph')`

### `sh_instance(iri('https://example.org/books#whale'), iri('https://example.org/books#Book'), 'default_graph')`

Clause 876:

`X` = <https://example.org/books#whale>, `C` = <https://example.org/books#Book>, `G` = default\_graph

- <https://example.org/books#whale> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/books#Book>
- `ent_resource(iri('https://example.org/books#whale'))`

### <https://example.org/books#whale> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/books#Book>

Clause 267.

### `sh_focus_0(iri('https://example.org/books#stars'), 'sh_target')`

Clause 1038:

`F` = <https://example.org/books#stars>

- `sh_target_0(iri('https://example.org/books#stars'))`

### `sh_target_0(iri('https://example.org/books#stars'))`

Clause 1036:

`F` = <https://example.org/books#stars>

- `sh_instance(iri('https://example.org/books#stars'), iri('https://example.org/books#Book'), 'default_graph')`

### `sh_instance(iri('https://example.org/books#stars'), iri('https://example.org/books#Book'), 'default_graph')`

Clause 876:

`X` = <https://example.org/books#stars>, `C` = <https://example.org/books#Book>, `G` = default\_graph

- <https://example.org/books#stars> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/books#Book>
- `ent_resource(iri('https://example.org/books#stars'))`

### <https://example.org/books#stars> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/books#Book>

Clause 271.

### `sh_focus_0(iri('https://example.org/books#bread'), 'sh_target')`

Clause 1038:

`F` = <https://example.org/books#bread>

- `sh_target_0(iri('https://example.org/books#bread'))`

### `sh_target_0(iri('https://example.org/books#bread'))`

Clause 1036:

`F` = <https://example.org/books#bread>

- `sh_instance(iri('https://example.org/books#bread'), iri('https://example.org/books#Book'), 'default_graph')`

### `sh_instance(iri('https://example.org/books#bread'), iri('https://example.org/books#Book'), 'default_graph')`

Clause 876:

`X` = <https://example.org/books#bread>, `C` = <https://example.org/books#Book>, `G` = default\_graph

- <https://example.org/books#bread> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/books#Book>
- `ent_resource(iri('https://example.org/books#bread'))`

### <https://example.org/books#bread> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/books#Book>

Clause 278.

### `sh_focus_1(iri('https://example.org/books#whale'), sh_via(0, iri('https://example.org/books#whale'), 'sh_target'))`

Clause 1042:

`F` = <https://example.org/books#whale>, `X` = sh\_target, `V` = <https://example.org/books#whale>

- `sh_focus_0(iri('https://example.org/books#whale'), 'sh_target')`
- `sh_values_0(iri('https://example.org/books#whale'), iri('https://example.org/books#whale'))`

### `sh_focus_1(iri('https://example.org/books#stars'), sh_via(0, iri('https://example.org/books#stars'), 'sh_target'))`

Clause 1042:

`F` = <https://example.org/books#stars>, `X` = sh\_target, `V` = <https://example.org/books#stars>

- `sh_focus_0(iri('https://example.org/books#stars'), 'sh_target')`
- `sh_values_0(iri('https://example.org/books#stars'), iri('https://example.org/books#stars'))`

### `sh_focus_1(iri('https://example.org/books#bread'), sh_via(0, iri('https://example.org/books#bread'), 'sh_target'))`

Clause 1042:

`F` = <https://example.org/books#bread>, `X` = sh\_target, `V` = <https://example.org/books#bread>

- `sh_focus_0(iri('https://example.org/books#bread'), 'sh_target')`
- `sh_values_0(iri('https://example.org/books#bread'), iri('https://example.org/books#bread'))`

### `sh_path_0(iri('https://example.org/books#whale'), literal('A. Shore', datatype('http://www.w3.org/2001/XMLSchema#string')))`

Clause 1048:

`X` = <https://example.org/books#whale>, `Y` = `literal('A. Shore', datatype('http://www.w3.org/2001/XMLSchema#string'))`

- <https://example.org/books#whale> <http://purl.org/dc/terms/creator> `literal('A. Shore', datatype('http://www.w3.org/2001/XMLSchema#string'))`
- `ent_resource(iri('https://example.org/books#whale'))`

### <https://example.org/books#whale> <http://purl.org/dc/terms/creator> `literal('A. Shore', datatype('http://www.w3.org/2001/XMLSchema#string'))`

Clause 269.

### `sh_path_0(iri('https://example.org/books#stars'), literal('B. Night', datatype('http://www.w3.org/2001/XMLSchema#string')))`

Clause 1048:

`X` = <https://example.org/books#stars>, `Y` = `literal('B. Night', datatype('http://www.w3.org/2001/XMLSchema#string'))`

- <https://example.org/books#stars> <http://purl.org/dc/terms/creator> `literal('B. Night', datatype('http://www.w3.org/2001/XMLSchema#string'))`
- `ent_resource(iri('https://example.org/books#stars'))`

### <https://example.org/books#stars> <http://purl.org/dc/terms/creator> `literal('B. Night', datatype('http://www.w3.org/2001/XMLSchema#string'))`

Clause 273.

### `sh_path_0(iri('https://example.org/books#bread'), literal('C. Oven', datatype('http://www.w3.org/2001/XMLSchema#string')))`

Clause 1048:

`X` = <https://example.org/books#bread>, `Y` = `literal('C. Oven', datatype('http://www.w3.org/2001/XMLSchema#string'))`

- <https://example.org/books#bread> <http://purl.org/dc/terms/creator> `literal('C. Oven', datatype('http://www.w3.org/2001/XMLSchema#string'))`
- `ent_resource(iri('https://example.org/books#bread'))`

### <https://example.org/books#bread> <http://purl.org/dc/terms/creator> `literal('C. Oven', datatype('http://www.w3.org/2001/XMLSchema#string'))`

Clause 280.

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#Concept'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#Concept>, `C` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#Concept> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#Concept'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#ConceptScheme>, `C` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#ConceptScheme> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#Collection'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#Collection>, `C` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#Collection> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#Collection'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#OrderedCollection>, `C` = <http://www.w3.org/2002/07/owl#Class>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#OrderedCollection> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#inScheme>, `C` = <http://www.w3.org/2002/07/owl#ObjectProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#inScheme> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#inScheme'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#hasTopConcept>, `C` = <http://www.w3.org/2002/07/owl#ObjectProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#hasTopConcept> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#topConceptOf>, `C` = <http://www.w3.org/2002/07/owl#ObjectProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#topConceptOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#semanticRelation>, `C` = <http://www.w3.org/2002/07/owl#ObjectProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#semanticRelation> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#broader>, `C` = <http://www.w3.org/2002/07/owl#ObjectProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#broader> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#broader'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#narrower>, `C` = <http://www.w3.org/2002/07/owl#ObjectProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#narrower> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#narrower'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#related>, `C` = <http://www.w3.org/2002/07/owl#ObjectProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#related> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#related'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 876:

`X` = [falls under], `C` = <http://www.w3.org/2002/07/owl#ObjectProperty>, `G` = default\_graph

- [falls under] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#narrowerTransitive>, `C` = <http://www.w3.org/2002/07/owl#ObjectProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#member'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#member>, `C` = <http://www.w3.org/2002/07/owl#ObjectProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#member> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#member'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#memberList>, `C` = <http://www.w3.org/2002/07/owl#ObjectProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#memberList> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#memberList'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#mappingRelation>, `C` = <http://www.w3.org/2002/07/owl#ObjectProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#mappingRelation> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#closeMatch>, `C` = <http://www.w3.org/2002/07/owl#ObjectProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#closeMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#closeMatch'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#exactMatch>, `C` = <http://www.w3.org/2002/07/owl#ObjectProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#exactMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#exactMatch'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#broadMatch>, `C` = <http://www.w3.org/2002/07/owl#ObjectProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#broadMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#broadMatch'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#narrowMatch>, `C` = <http://www.w3.org/2002/07/owl#ObjectProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#narrowMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#relatedMatch>, `C` = <http://www.w3.org/2002/07/owl#ObjectProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#relatedMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#prefLabel>, `C` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#prefLabel> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#prefLabel'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#altLabel>, `C` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#altLabel> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#altLabel'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#hiddenLabel>, `C` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#hiddenLabel> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#changeNote'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#changeNote>, `C` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#changeNote> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#changeNote'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#definition'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#definition>, `C` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#definition> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#definition'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#editorialNote'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#editorialNote>, `C` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#editorialNote> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#editorialNote'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#example'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#example>, `C` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#example> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#example'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#historyNote'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#historyNote>, `C` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#historyNote> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#historyNote'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#scopeNote'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#scopeNote>, `C` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#scopeNote> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#scopeNote'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#note'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#note>, `C` = <http://www.w3.org/2002/07/owl#AnnotationProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#note> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#note'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#notation'), iri('http://www.w3.org/2002/07/owl#DatatypeProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#notation>, `C` = <http://www.w3.org/2002/07/owl#DatatypeProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#notation> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#DatatypeProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#notation'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#memberList>, `C` = <http://www.w3.org/2002/07/owl#FunctionalProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#memberList> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#FunctionalProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#memberList'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#related>, `C` = <http://www.w3.org/2002/07/owl#SymmetricProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#related> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#SymmetricProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#related'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#relatedMatch>, `C` = <http://www.w3.org/2002/07/owl#SymmetricProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#relatedMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#SymmetricProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#closeMatch>, `C` = <http://www.w3.org/2002/07/owl#SymmetricProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#closeMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#SymmetricProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#closeMatch'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#exactMatch>, `C` = <http://www.w3.org/2002/07/owl#SymmetricProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#exactMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#SymmetricProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#exactMatch'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`

Clause 876:

`X` = [falls under], `C` = <http://www.w3.org/2002/07/owl#TransitiveProperty>, `G` = default\_graph

- [falls under] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#TransitiveProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#narrowerTransitive>, `C` = <http://www.w3.org/2002/07/owl#TransitiveProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#TransitiveProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`

Clause 876:

`X` = <http://www.w3.org/2004/02/skos/core#exactMatch>, `C` = <http://www.w3.org/2002/07/owl#TransitiveProperty>, `G` = default\_graph

- <http://www.w3.org/2004/02/skos/core#exactMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#TransitiveProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#exactMatch'))`

### `sh_instance(iri('https://example.org/books#BookShape'), iri('http://www.w3.org/ns/shacl#NodeShape'), 'default_graph')`

Clause 876:

`X` = <https://example.org/books#BookShape>, `C` = <http://www.w3.org/ns/shacl#NodeShape>, `G` = default\_graph

- <https://example.org/books#BookShape> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/ns/shacl#NodeShape>
- `ent_resource(iri('https://example.org/books#BookShape'))`

### <https://example.org/books#BookShape> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/ns/shacl#NodeShape>

Clause 282.

### `sh_instance(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`

Clause 876:

`X` = <https://example.org/topics#biology>, `C` = <http://www.w3.org/2004/02/skos/core#Concept>, `G` = default\_graph

- <https://example.org/topics#biology> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>
- `ent_resource(iri('https://example.org/topics#biology'))`

### `sh_instance(iri('https://example.org/topics#whales'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`

Clause 876:

`X` = <https://example.org/topics#whales>, `C` = <http://www.w3.org/2004/02/skos/core#Concept>, `G` = default\_graph

- <https://example.org/topics#whales> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>
- `ent_resource(iri('https://example.org/topics#whales'))`

### `sh_instance(iri('https://example.org/topics#astronomy'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`

Clause 876:

`X` = <https://example.org/topics#astronomy>, `C` = <http://www.w3.org/2004/02/skos/core#Concept>, `G` = default\_graph

- <https://example.org/topics#astronomy> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>
- `ent_resource(iri('https://example.org/topics#astronomy'))`

### `sh_instance(iri('https://example.org/topics#glaciers'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`

Clause 876:

`X` = <https://example.org/topics#glaciers>, `C` = <http://www.w3.org/2004/02/skos/core#Concept>, `G` = default\_graph

- <https://example.org/topics#glaciers> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>
- `ent_resource(iri('https://example.org/topics#glaciers'))`

### `sh_instance(iri('https://example.org/topics#baking'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`

Clause 876:

`X` = <https://example.org/topics#baking>, `C` = <http://www.w3.org/2004/02/skos/core#Concept>, `G` = default\_graph

- <https://example.org/topics#baking> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>
- `ent_resource(iri('https://example.org/topics#baking'))`

### `sh_instance(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`

Clause 876:

`X` = [science], `C` = <http://www.w3.org/2004/02/skos/core#Concept>, `G` = default\_graph

- [science] <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>
- `ent_resource(iri('https://example.org/topics#science'))`

### `sh_instance(iri('https://example.org/topics#cooking'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`

Clause 876:

`X` = <https://example.org/topics#cooking>, `C` = <http://www.w3.org/2004/02/skos/core#Concept>, `G` = default\_graph

- <https://example.org/topics#cooking> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>
- `ent_resource(iri('https://example.org/topics#cooking'))`

### question 2(Rivers of Ice, Name an author.)

Clause 8, line 55:

?title = Rivers of Ice, ?reason = Name an author.

- waiting(Rivers of Ice, Name an author.)

### waiting(Rivers of Ice, Name an author.)

Clause 5, line 45:

?book = <https://example.org/books#ice>, ?title = Rivers of Ice, ?problem = `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, ?reason = Name an author.

- suitable(<https://example.org/books#ice>)
- title(<https://example.org/books#ice>, Rivers of Ice)
- report(`skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, <https://example.org/books#ice>)
- reason(`skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, Name an author.)

### reason(`skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, Name an author.)

Clause 261, line 21:

`S` = `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, `O` = `literal('Name an author.', datatype('http://www.w3.org/2001/XMLSchema#string'))`, `G` = default\_graph, `V` = Name an author.

- `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` [message] `literal('Name an author.', datatype('http://www.w3.org/2001/XMLSchema#string'))`
- md:resource(`skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`)
- md:value(`literal('Name an author.', datatype('http://www.w3.org/2001/XMLSchema#string'))`, Name an author.)

### check 1 holds(Moby Whale)

Clause 10, line 61:

?title = Moby Whale, ?reason = ?B, `List0` = "\[\]", `Total0` = 0

- onList(Moby Whale)
- every ?B for waiting(Moby Whale, ?B): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Counting Stars)

Clause 10, line 61:

?title = Counting Stars, ?reason = ?B, `List0` = "\[\]", `Total0` = 0

- onList(Counting Stars)
- every ?B for waiting(Counting Stars, ?B): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(`skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, <https://example.org/books#ice>)

Clause 14, line 67:

?problem = `skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, ?book = <https://example.org/books#ice>, ?title = Rivers of Ice, ?reason = Name an author.

- report(`skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, <https://example.org/books#ice>)
- title(<https://example.org/books#ice>, Rivers of Ice)
- reason(`skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, Name an author.)
- waiting(Rivers of Ice, Name an author.)

## Derived facts

### question 1(?C)

- question 1(Moby Whale)
- question 1(Counting Stars)

### onList(?C)

- onList(Moby Whale)
- onList(Counting Stars)

### suitable(?C)

- suitable(<https://example.org/books#whale>)
- suitable(<https://example.org/books#stars>)
- suitable(<https://example.org/books#ice>)

### title(?C, ?D)

- title(<https://example.org/books#whale>, Moby Whale)
- title(<https://example.org/books#stars>, Counting Stars)
- title(<https://example.org/books#ice>, Rivers of Ice)
- title(<https://example.org/books#bread>, Bread for Beginners)

### incomplete(?C)

- incomplete(<https://example.org/books#ice>)

### topic(?C, ?D)

- topic(<https://example.org/books#whale>, <https://example.org/topics#whales>)
- topic(<https://example.org/books#stars>, <https://example.org/topics#astronomy>)
- topic(<https://example.org/books#ice>, <https://example.org/topics#glaciers>)
- topic(<https://example.org/books#bread>, <https://example.org/topics#baking>)

### under(?C, ?D)

- under(<https://example.org/topics#biology>, [science])
- under(<https://example.org/topics#whales>, <https://example.org/topics#biology>)
- under(<https://example.org/topics#astronomy>, [science])
- under(<https://example.org/topics#glaciers>, [science])
- under(<https://example.org/topics#baking>, <https://example.org/topics#cooking>)
- under(<https://example.org/topics#whales>, [science])

### `rdf(C, D, E, F)`

- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#whales'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/topics#biology'), 'default_graph')`
- `rdf(iri('https://example.org/topics#astronomy'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#glaciers'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#baking'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/topics#cooking'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/topics#biology'), 'default_graph')`
- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/topics#whales'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/topics#astronomy'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/topics#glaciers'), 'default_graph')`
- `rdf(iri('https://example.org/topics#cooking'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/topics#baking'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/topics#biology'), 'default_graph')`
- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/topics#whales'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/topics#astronomy'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/topics#glaciers'), 'default_graph')`
- `rdf(iri('https://example.org/topics#cooking'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/topics#baking'), 'default_graph')`
- `rdf(iri('https://example.org/topics#whales'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/topics#whales'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#Concept'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#Collection'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#member'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#label'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#label'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#label'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#changeNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#changeNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#definition'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#definition'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#editorialNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#editorialNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#example'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#example'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#historyNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#historyNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#scopeNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#scopeNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#note'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#notation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#DatatypeProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#inScheme'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#narrower'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#member'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#Collection'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2004/02/skos/core#Collection'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#List'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#broader'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#narrower'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#related'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`
- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#whales'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#biology'), 'default_graph')`
- `rdf(iri('https://example.org/topics#astronomy'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#glaciers'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#baking'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#cooking'), 'default_graph')`
- `rdf(iri('https://example.org/topics#whales'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#biology'), 'default_graph')`
- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#whales'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#astronomy'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#glaciers'), 'default_graph')`
- `rdf(iri('https://example.org/topics#cooking'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#baking'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#whales'), 'default_graph')`
- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/topics#whales'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/topics#astronomy'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/topics#glaciers'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/topics#baking'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/topics#cooking'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`

### `ent_report(C, D, E, F)`

- `ent_report(skolem(907, 'Report', ['default_graph']), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/ns/shacl#ValidationReport'), 'default_graph')`
- `ent_report(skolem(907, 'Report', ['default_graph']), iri('http://www.w3.org/ns/shacl#conforms'), literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')`
- `ent_report(skolem(907, 'Report', ['default_graph']), iri('http://www.w3.org/ns/shacl#result'), skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), 'default_graph')`
- `ent_report(skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/ns/shacl#ValidationResult'), 'default_graph')`
- `ent_report(skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#focusNode'), iri('https://example.org/books#ice'), 'default_graph')`
- `ent_report(skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#sourceShape'), bnode('reading-list-md.ttl', 'b1'), 'default_graph')`
- `ent_report(skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#sourceConstraintComponent'), iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'default_graph')`
- `ent_report(skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#resultSeverity'), iri('http://www.w3.org/ns/shacl#Violation'), 'default_graph')`
- `ent_report(skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#resultPath'), iri('http://purl.org/dc/terms/creator'), 'default_graph')`
- `ent_report(skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#resultMessage'), literal('Name an author.', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')`

### `ent_graph(C)`

- `ent_graph('default_graph')`

### `sh_report(C, D)`

- `sh_report(skolem(907, 'Report', ['default_graph']), 'default_graph')`

### `sh_violation(C, D, E, F, G, H, I, J, K)`

- `sh_violation(bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`

### `sh_result(C, D, E, F, G, H, I, J, K, L)`

- `sh_result(skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`

### `sh_focus_0(C, D)`

- `sh_focus_0(iri('https://example.org/books#whale'), 'sh_target')`
- `sh_focus_0(iri('https://example.org/books#stars'), 'sh_target')`
- `sh_focus_0(iri('https://example.org/books#ice'), 'sh_target')`
- `sh_focus_0(iri('https://example.org/books#bread'), 'sh_target')`

### `sh_focus_1(C, D)`

- `sh_focus_1(iri('https://example.org/books#whale'), sh_via(0, iri('https://example.org/books#whale'), 'sh_target'))`
- `sh_focus_1(iri('https://example.org/books#stars'), sh_via(0, iri('https://example.org/books#stars'), 'sh_target'))`
- `sh_focus_1(iri('https://example.org/books#ice'), sh_via(0, iri('https://example.org/books#ice'), 'sh_target'))`
- `sh_focus_1(iri('https://example.org/books#bread'), sh_via(0, iri('https://example.org/books#bread'), 'sh_target'))`

### `sh_path_0(C, D)`

- `sh_path_0(iri('https://example.org/books#whale'), literal('A. Shore', datatype('http://www.w3.org/2001/XMLSchema#string')))`
- `sh_path_0(iri('https://example.org/books#stars'), literal('B. Night', datatype('http://www.w3.org/2001/XMLSchema#string')))`
- `sh_path_0(iri('https://example.org/books#bread'), literal('C. Oven', datatype('http://www.w3.org/2001/XMLSchema#string')))`

### `sh_target_0(C)`

- `sh_target_0(iri('https://example.org/books#whale'))`
- `sh_target_0(iri('https://example.org/books#stars'))`
- `sh_target_0(iri('https://example.org/books#ice'))`
- `sh_target_0(iri('https://example.org/books#bread'))`

### `sh_instance(C, D, E)`

- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#Concept'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#Collection'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#member'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#changeNote'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#definition'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#editorialNote'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#example'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#historyNote'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#scopeNote'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#note'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#notation'), iri('http://www.w3.org/2002/07/owl#DatatypeProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`
- `sh_instance(iri('https://example.org/books#whale'), iri('https://example.org/books#Book'), 'default_graph')`
- `sh_instance(iri('https://example.org/books#stars'), iri('https://example.org/books#Book'), 'default_graph')`
- `sh_instance(iri('https://example.org/books#ice'), iri('https://example.org/books#Book'), 'default_graph')`
- `sh_instance(iri('https://example.org/books#bread'), iri('https://example.org/books#Book'), 'default_graph')`
- `sh_instance(iri('https://example.org/books#BookShape'), iri('http://www.w3.org/ns/shacl#NodeShape'), 'default_graph')`
- `sh_instance(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `sh_instance(iri('https://example.org/topics#whales'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `sh_instance(iri('https://example.org/topics#astronomy'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `sh_instance(iri('https://example.org/topics#glaciers'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `sh_instance(iri('https://example.org/topics#baking'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `sh_instance(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `sh_instance(iri('https://example.org/topics#cooking'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`

### report(?C, ?D)

- report(`skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, <https://example.org/books#ice>)

### question 2(?C, ?D)

- question 2(Rivers of Ice, Name an author.)

### waiting(?C, ?D)

- waiting(Rivers of Ice, Name an author.)

### reason(?C, ?D)

- reason(`skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, Name an author.)

### check 1 holds(?C)

- check 1 holds(Moby Whale)
- check 1 holds(Counting Stars)

### check 1 fails(?C)

No answers.

### check 2 holds(?C, ?D)

- check 2 holds(`skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, <https://example.org/books#ice>)

### check 2 fails(?C, ?D)

No answers.

## Calls

### question 1(?A)

- question 1(Moby Whale)
- question 1(Counting Stars)

### onList(?B)

- onList(Moby Whale)
- onList(Counting Stars)

### suitable(?C)

- suitable(<https://example.org/books#whale>)
- suitable(<https://example.org/books#stars>)
- suitable(<https://example.org/books#ice>)

### title(<https://example.org/books#whale>, ?D)

- title(<https://example.org/books#whale>, Moby Whale)

### incomplete(<https://example.org/books#whale>)

No.

### title(<https://example.org/books#stars>, ?D)

- title(<https://example.org/books#stars>, Counting Stars)

### incomplete(<https://example.org/books#stars>)

No.

### title(<https://example.org/books#ice>, ?D)

- title(<https://example.org/books#ice>, Rivers of Ice)

### incomplete(<https://example.org/books#ice>)

Yes.

### topic(?E, ?F)

- topic(<https://example.org/books#whale>, <https://example.org/topics#whales>)
- topic(<https://example.org/books#stars>, <https://example.org/topics#astronomy>)
- topic(<https://example.org/books#ice>, <https://example.org/topics#glaciers>)
- topic(<https://example.org/books#bread>, <https://example.org/topics#baking>)

### under(<https://example.org/topics#whales>, ?G)

- under(<https://example.org/topics#whales>, <https://example.org/topics#biology>)
- under(<https://example.org/topics#whales>, [science])

### under(<https://example.org/topics#astronomy>, ?G)

- under(<https://example.org/topics#astronomy>, [science])

### under(<https://example.org/topics#glaciers>, ?G)

- under(<https://example.org/topics#glaciers>, [science])

### under(<https://example.org/topics#baking>, ?G)

- under(<https://example.org/topics#baking>, <https://example.org/topics#cooking>)

### `rdf(H, iri('http://purl.org/dc/terms/subject'), I, J)`

- `rdf(iri('https://example.org/books#whale'), iri('http://purl.org/dc/terms/subject'), iri('https://example.org/topics#whales'), 'default_graph')`
- `rdf(iri('https://example.org/books#stars'), iri('http://purl.org/dc/terms/subject'), iri('https://example.org/topics#astronomy'), 'default_graph')`
- `rdf(iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/subject'), iri('https://example.org/topics#glaciers'), 'default_graph')`
- `rdf(iri('https://example.org/books#bread'), iri('http://purl.org/dc/terms/subject'), iri('https://example.org/topics#baking'), 'default_graph')`

### md:resource(<https://example.org/books#whale>)

Yes.

### md:value(<https://example.org/topics#whales>, ?K)

- md:value(<https://example.org/topics#whales>, <https://example.org/topics#whales>)

### md:made(<https://example.org/topics#whales>, ?L)

- md:made(<https://example.org/topics#whales>, <https://example.org/topics#whales>)

### md:resource(<https://example.org/books#stars>)

Yes.

### md:value(<https://example.org/topics#astronomy>, ?K)

- md:value(<https://example.org/topics#astronomy>, <https://example.org/topics#astronomy>)

### md:made(<https://example.org/topics#astronomy>, ?M)

- md:made(<https://example.org/topics#astronomy>, <https://example.org/topics#astronomy>)

### md:resource(<https://example.org/books#ice>)

Yes.

### md:value(<https://example.org/topics#glaciers>, ?K)

- md:value(<https://example.org/topics#glaciers>, <https://example.org/topics#glaciers>)

### md:made(<https://example.org/topics#glaciers>, ?N)

- md:made(<https://example.org/topics#glaciers>, <https://example.org/topics#glaciers>)

### md:resource(<https://example.org/books#bread>)

Yes.

### md:value(<https://example.org/topics#baking>, ?K)

- md:value(<https://example.org/topics#baking>, <https://example.org/topics#baking>)

### md:made(<https://example.org/topics#baking>, ?O)

- md:made(<https://example.org/topics#baking>, <https://example.org/topics#baking>)

### `ent_report(P, iri('http://purl.org/dc/terms/subject'), Q, R)`

No answers.

### `rdf(S, iri('http://www.w3.org/2004/02/skos/core#prefLabel'), T, U)`

No answers.

### `rdf(V, iri('http://www.w3.org/2004/02/skos/core#altLabel'), W, X)`

No answers.

### `rdf(Y, iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), Z, A1)`

No answers.

### `rdf(B1, iri('http://www.w3.org/2004/02/skos/core#changeNote'), C1, D1)`

No answers.

### `rdf(E1, iri('http://www.w3.org/2004/02/skos/core#definition'), F1, G1)`

No answers.

### `rdf(H1, iri('http://www.w3.org/2004/02/skos/core#editorialNote'), I1, J1)`

No answers.

### `rdf(K1, iri('http://www.w3.org/2004/02/skos/core#example'), L1, M1)`

No answers.

### `rdf(N1, iri('http://www.w3.org/2004/02/skos/core#historyNote'), O1, P1)`

No answers.

### `rdf(Q1, iri('http://www.w3.org/2004/02/skos/core#scopeNote'), R1, S1)`

No answers.

### `rdf(T1, iri('http://www.w3.org/2004/02/skos/core#inScheme'), U1, V1)`

No answers.

### `rdf(W1, iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), X1, Y1)`

No answers.

### `rdf(Z1, iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), A2, B2)`

No answers.

### `rdf(C2, iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), D2, E2)`

- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#whales'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#biology'), 'default_graph')`
- `rdf(iri('https://example.org/topics#astronomy'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#glaciers'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#baking'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#cooking'), 'default_graph')`
- `rdf(iri('https://example.org/topics#whales'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#biology'), 'default_graph')`
- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#whales'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#astronomy'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#glaciers'), 'default_graph')`
- `rdf(iri('https://example.org/topics#cooking'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#baking'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#whales'), 'default_graph')`

### `rdf(F2, iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), G2, H2)`

- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#whales'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/topics#biology'), 'default_graph')`
- `rdf(iri('https://example.org/topics#astronomy'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#glaciers'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#baking'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/topics#cooking'), 'default_graph')`
- `rdf(iri('https://example.org/topics#whales'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/topics#science'), 'default_graph')`

### `rdf(I2, iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), J2, K2)`

- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/topics#biology'), 'default_graph')`
- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/topics#whales'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/topics#astronomy'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/topics#glaciers'), 'default_graph')`
- `rdf(iri('https://example.org/topics#cooking'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/topics#baking'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/topics#whales'), 'default_graph')`

### `rdf(L2, iri('http://www.w3.org/2004/02/skos/core#related'), M2, N2)`

No answers.

### `rdf(O2, iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), P2, Q2)`

No answers.

### `rdf(R2, iri('http://www.w3.org/2004/02/skos/core#broader'), S2, T2)`

- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#broader'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#whales'), iri('http://www.w3.org/2004/02/skos/core#broader'), iri('https://example.org/topics#biology'), 'default_graph')`
- `rdf(iri('https://example.org/topics#astronomy'), iri('http://www.w3.org/2004/02/skos/core#broader'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#glaciers'), iri('http://www.w3.org/2004/02/skos/core#broader'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#baking'), iri('http://www.w3.org/2004/02/skos/core#broader'), iri('https://example.org/topics#cooking'), 'default_graph')`

### `rdf(U2, iri('http://www.w3.org/2004/02/skos/core#narrower'), V2, W2)`

- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/topics#biology'), 'default_graph')`
- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/topics#whales'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/topics#astronomy'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/topics#glaciers'), 'default_graph')`
- `rdf(iri('https://example.org/topics#cooking'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/topics#baking'), 'default_graph')`

### `rdf(X2, iri('http://www.w3.org/2004/02/skos/core#member'), Y2, Z2)`

No answers.

### `rdf(A3, iri('http://www.w3.org/2004/02/skos/core#memberList'), B3, C3)`

No answers.

### `rdf(D3, iri('http://www.w3.org/2004/02/skos/core#closeMatch'), E3, F3)`

No answers.

### `rdf(G3, iri('http://www.w3.org/2004/02/skos/core#exactMatch'), H3, I3)`

No answers.

### `rdf(J3, iri('http://www.w3.org/2004/02/skos/core#broadMatch'), K3, L3)`

No answers.

### `rdf(M3, iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), N3, O3)`

No answers.

### `rdf(P3, iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), Q3, R3)`

No answers.

### `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), S3, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), S3, 'default_graph')`

- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/topics#science'), 'default_graph')`

### `rdf(iri('https://example.org/topics#cooking'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), S3, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), T3, 'default_graph')`

- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/topics#whales'), 'default_graph')`

### `rdf(iri('https://example.org/topics#whales'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), T3, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/topics#astronomy'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), T3, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/topics#glaciers'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), T3, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/topics#baking'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), T3, 'default_graph')`

No answers.

### `ent_graph(U3)`

- `ent_graph('default_graph')`

### `rdf(V3, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), W3)`

No answers.

### `rdf(X3, Y3, Z3, A4)`

- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#whales'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/topics#biology'), 'default_graph')`
- `rdf(iri('https://example.org/topics#astronomy'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#glaciers'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#baking'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/topics#cooking'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/topics#biology'), 'default_graph')`
- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/topics#whales'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/topics#astronomy'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/topics#glaciers'), 'default_graph')`
- `rdf(iri('https://example.org/topics#cooking'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/topics#baking'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/topics#biology'), 'default_graph')`
- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/topics#whales'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/topics#astronomy'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/topics#glaciers'), 'default_graph')`
- `rdf(iri('https://example.org/topics#cooking'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/topics#baking'), 'default_graph')`
- `rdf(iri('https://example.org/topics#whales'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/topics#whales'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#Concept'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#Collection'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#member'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#label'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#label'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#label'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#changeNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#changeNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#definition'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#definition'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#editorialNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#editorialNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#example'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#example'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#historyNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#historyNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#scopeNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#scopeNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#note'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#notation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#DatatypeProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#inScheme'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#narrower'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#member'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#Collection'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2004/02/skos/core#Collection'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#List'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#broader'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#narrower'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#related'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`
- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#whales'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#biology'), 'default_graph')`
- `rdf(iri('https://example.org/topics#astronomy'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#glaciers'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#baking'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#cooking'), 'default_graph')`
- `rdf(iri('https://example.org/topics#whales'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#biology'), 'default_graph')`
- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#whales'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#astronomy'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#glaciers'), 'default_graph')`
- `rdf(iri('https://example.org/topics#cooking'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#baking'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('https://example.org/topics#whales'), 'default_graph')`
- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/topics#whales'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/topics#astronomy'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/topics#glaciers'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/topics#baking'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/topics#cooking'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#broader'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#whales'), iri('http://www.w3.org/2004/02/skos/core#broader'), iri('https://example.org/topics#biology'), 'default_graph')`
- `rdf(iri('https://example.org/topics#astronomy'), iri('http://www.w3.org/2004/02/skos/core#broader'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#glaciers'), iri('http://www.w3.org/2004/02/skos/core#broader'), iri('https://example.org/topics#science'), 'default_graph')`
- `rdf(iri('https://example.org/topics#baking'), iri('http://www.w3.org/2004/02/skos/core#broader'), iri('https://example.org/topics#cooking'), 'default_graph')`
- `rdf(iri('https://example.org/books#whale'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/books#Book'), 'default_graph')`
- `rdf(iri('https://example.org/books#whale'), iri('http://purl.org/dc/terms/title'), literal('Moby Whale', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')`
- `rdf(iri('https://example.org/books#whale'), iri('http://purl.org/dc/terms/creator'), literal('A. Shore', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')`
- `rdf(iri('https://example.org/books#whale'), iri('http://purl.org/dc/terms/subject'), iri('https://example.org/topics#whales'), 'default_graph')`
- `rdf(iri('https://example.org/books#stars'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/books#Book'), 'default_graph')`
- `rdf(iri('https://example.org/books#stars'), iri('http://purl.org/dc/terms/title'), literal('Counting Stars', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')`
- `rdf(iri('https://example.org/books#stars'), iri('http://purl.org/dc/terms/creator'), literal('B. Night', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')`
- `rdf(iri('https://example.org/books#stars'), iri('http://purl.org/dc/terms/subject'), iri('https://example.org/topics#astronomy'), 'default_graph')`
- `rdf(iri('https://example.org/books#ice'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/books#Book'), 'default_graph')`
- `rdf(iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/title'), literal('Rivers of Ice', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')`
- `rdf(iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/subject'), iri('https://example.org/topics#glaciers'), 'default_graph')`
- `rdf(iri('https://example.org/books#bread'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/books#Book'), 'default_graph')`
- `rdf(iri('https://example.org/books#bread'), iri('http://purl.org/dc/terms/title'), literal('Bread for Beginners', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')`
- `rdf(iri('https://example.org/books#bread'), iri('http://purl.org/dc/terms/creator'), literal('C. Oven', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')`
- `rdf(iri('https://example.org/books#bread'), iri('http://purl.org/dc/terms/subject'), iri('https://example.org/topics#baking'), 'default_graph')`
- `rdf(iri('https://example.org/books#BookShape'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/ns/shacl#NodeShape'), 'default_graph')`
- `rdf(iri('https://example.org/books#BookShape'), iri('http://www.w3.org/ns/shacl#targetClass'), iri('https://example.org/books#Book'), 'default_graph')`
- `rdf(iri('https://example.org/books#BookShape'), iri('http://www.w3.org/ns/shacl#property'), bnode('reading-list-md.ttl', 'b1'), 'default_graph')`
- `rdf(bnode('reading-list-md.ttl', 'b1'), iri('http://www.w3.org/ns/shacl#path'), iri('http://purl.org/dc/terms/creator'), 'default_graph')`
- `rdf(bnode('reading-list-md.ttl', 'b1'), iri('http://www.w3.org/ns/shacl#minCount'), 1, 'default_graph')`
- `rdf(bnode('reading-list-md.ttl', 'b1'), iri('http://www.w3.org/ns/shacl#message'), literal('Name an author.', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')`

### `sh_report(B4, C4)`

- `sh_report(skolem(907, 'Report', ['default_graph']), 'default_graph')`

### `sh_any('default_graph')`

Yes.

### `sh_violation(_107, _108, _109, _110, _111, _112, J4, _114, 'default_graph')`

- `sh_violation(bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`

### `sh_result(L4, M4, N4, O4, P4, Q4, R4, S4, T4, U4)`

- `sh_result(skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`

### `sh_report(V4, 'default_graph')`

- `sh_report(skolem(907, 'Report', ['default_graph']), 'default_graph')`

### `sh_result(_126, _127, _128, Z4, _130, _131, _132, _133, _134, F5)`

- `sh_result(skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`

### `sh_result(G5, _137, _138, _139, _140, _141, source(M5), _143, _144, P5)`

No answers.

### `sh_result(_146, _147, _148, _149, _150, _151, source(W5), _153, _154, Z5)`

No answers.

### `sh_result(A6, _157, _158, _159, _160, _161, sparql(G6, _163, _164), _165, _166, L6)`

No answers.

### `sh_result(_168, _169, _170, _171, _172, _173, sparql(S6, _175, _176), _177, _178, X6)`

No answers.

### `sh_result(Y6, _181, _182, _183, _184, _185, sparql(_186, _187, G7), _189, _190, J7)`

No answers.

### `sh_focus_0(K7, L7)`

- `sh_focus_0(iri('https://example.org/books#whale'), 'sh_target')`
- `sh_focus_0(iri('https://example.org/books#stars'), 'sh_target')`
- `sh_focus_0(iri('https://example.org/books#ice'), 'sh_target')`
- `sh_focus_0(iri('https://example.org/books#bread'), 'sh_target')`

### `sh_focus_1(M7, N7)`

- `sh_focus_1(iri('https://example.org/books#whale'), sh_via(0, iri('https://example.org/books#whale'), 'sh_target'))`
- `sh_focus_1(iri('https://example.org/books#stars'), sh_via(0, iri('https://example.org/books#stars'), 'sh_target'))`
- `sh_focus_1(iri('https://example.org/books#ice'), sh_via(0, iri('https://example.org/books#ice'), 'sh_target'))`
- `sh_focus_1(iri('https://example.org/books#bread'), sh_via(0, iri('https://example.org/books#bread'), 'sh_target'))`

### `sh_issue_1(iri('https://example.org/books#whale'), O7, P7, Q7, R7, S7)`

No answers.

### `sh_values_1(iri('https://example.org/books#whale'), T7)`

- `sh_values_1(iri('https://example.org/books#whale'), literal('A. Shore', datatype('http://www.w3.org/2001/XMLSchema#string')))`

### `sh_path_0(iri('https://example.org/books#whale'), U7)`

- `sh_path_0(iri('https://example.org/books#whale'), literal('A. Shore', datatype('http://www.w3.org/2001/XMLSchema#string')))`

### `ent_count([literal('A. Shore', datatype('http://www.w3.org/2001/XMLSchema#string'))], V7)`

- `ent_count([literal('A. Shore', datatype('http://www.w3.org/2001/XMLSchema#string'))], 1)`

### `ent_count([], W7)`

- `ent_count([], 0)`

### `sh_issue_1(iri('https://example.org/books#stars'), O7, P7, Q7, R7, S7)`

No answers.

### `sh_values_1(iri('https://example.org/books#stars'), X7)`

- `sh_values_1(iri('https://example.org/books#stars'), literal('B. Night', datatype('http://www.w3.org/2001/XMLSchema#string')))`

### `sh_path_0(iri('https://example.org/books#stars'), Y7)`

- `sh_path_0(iri('https://example.org/books#stars'), literal('B. Night', datatype('http://www.w3.org/2001/XMLSchema#string')))`

### `ent_count([literal('B. Night', datatype('http://www.w3.org/2001/XMLSchema#string'))], Z7)`

- `ent_count([literal('B. Night', datatype('http://www.w3.org/2001/XMLSchema#string'))], 1)`

### `sh_issue_1(iri('https://example.org/books#ice'), O7, P7, Q7, R7, S7)`

- `sh_issue_1(iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1')`

### `sh_values_1(iri('https://example.org/books#ice'), A8)`

No answers.

### `sh_path_0(iri('https://example.org/books#ice'), B8)`

No answers.

### `sh_issue_1(iri('https://example.org/books#bread'), O7, P7, Q7, R7, S7)`

No answers.

### `sh_values_1(iri('https://example.org/books#bread'), C8)`

- `sh_values_1(iri('https://example.org/books#bread'), literal('C. Oven', datatype('http://www.w3.org/2001/XMLSchema#string')))`

### `sh_path_0(iri('https://example.org/books#bread'), D8)`

- `sh_path_0(iri('https://example.org/books#bread'), literal('C. Oven', datatype('http://www.w3.org/2001/XMLSchema#string')))`

### `ent_count([literal('C. Oven', datatype('http://www.w3.org/2001/XMLSchema#string'))], E8)`

- `ent_count([literal('C. Oven', datatype('http://www.w3.org/2001/XMLSchema#string'))], 1)`

### `sh_target_0(F8)`

- `sh_target_0(iri('https://example.org/books#whale'))`
- `sh_target_0(iri('https://example.org/books#stars'))`
- `sh_target_0(iri('https://example.org/books#ice'))`
- `sh_target_0(iri('https://example.org/books#bread'))`

### `sh_instance(G8, iri('https://example.org/books#Book'), 'default_graph')`

- `sh_instance(iri('https://example.org/books#whale'), iri('https://example.org/books#Book'), 'default_graph')`
- `sh_instance(iri('https://example.org/books#stars'), iri('https://example.org/books#Book'), 'default_graph')`
- `sh_instance(iri('https://example.org/books#ice'), iri('https://example.org/books#Book'), 'default_graph')`
- `sh_instance(iri('https://example.org/books#bread'), iri('https://example.org/books#Book'), 'default_graph')`

### `rdf(H8, iri('http://www.w3.org/ns/shacl#shape'), iri('https://example.org/books#BookShape'), 'default_graph')`

No answers.

### `rdf(I8, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), J8, K8)`

- `rdf(iri('http://www.w3.org/2004/02/skos/core#Concept'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#Collection'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#member'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#changeNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#definition'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#editorialNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#example'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#historyNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#scopeNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#note'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#notation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#DatatypeProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`
- `rdf(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`
- `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/topics#whales'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/topics#astronomy'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/topics#glaciers'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/topics#baking'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/topics#cooking'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `rdf(iri('https://example.org/books#whale'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/books#Book'), 'default_graph')`
- `rdf(iri('https://example.org/books#stars'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/books#Book'), 'default_graph')`
- `rdf(iri('https://example.org/books#ice'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/books#Book'), 'default_graph')`
- `rdf(iri('https://example.org/books#bread'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/books#Book'), 'default_graph')`
- `rdf(iri('https://example.org/books#BookShape'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/ns/shacl#NodeShape'), 'default_graph')`

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#Concept'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#Collection'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#inScheme'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#broader'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#narrower'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#related'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#member'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#memberList'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#closeMatch'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#exactMatch'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#broadMatch'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#prefLabel'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#altLabel'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#changeNote'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#definition'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#editorialNote'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#example'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#historyNote'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#scopeNote'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#note'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#notation'))`

Yes.

### `ent_resource(iri('https://example.org/topics#biology'))`

Yes.

### `ent_resource(iri('https://example.org/topics#whales'))`

Yes.

### `ent_resource(iri('https://example.org/topics#astronomy'))`

Yes.

### `ent_resource(iri('https://example.org/topics#glaciers'))`

Yes.

### `ent_resource(iri('https://example.org/topics#baking'))`

Yes.

### `ent_resource(iri('https://example.org/topics#science'))`

Yes.

### `ent_resource(iri('https://example.org/topics#cooking'))`

Yes.

### `ent_resource(iri('https://example.org/books#whale'))`

Yes.

### `ent_resource(iri('https://example.org/books#stars'))`

Yes.

### `ent_resource(iri('https://example.org/books#ice'))`

Yes.

### `ent_resource(iri('https://example.org/books#bread'))`

Yes.

### `ent_resource(iri('https://example.org/books#BookShape'))`

Yes.

### `sh_instance(L8, M8, N8)`

- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#Concept'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#Collection'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#member'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#changeNote'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#definition'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#editorialNote'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#example'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#historyNote'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#scopeNote'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#note'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#notation'), iri('http://www.w3.org/2002/07/owl#DatatypeProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`
- `sh_instance(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`
- `sh_instance(iri('https://example.org/books#whale'), iri('https://example.org/books#Book'), 'default_graph')`
- `sh_instance(iri('https://example.org/books#stars'), iri('https://example.org/books#Book'), 'default_graph')`
- `sh_instance(iri('https://example.org/books#ice'), iri('https://example.org/books#Book'), 'default_graph')`
- `sh_instance(iri('https://example.org/books#bread'), iri('https://example.org/books#Book'), 'default_graph')`
- `sh_instance(iri('https://example.org/books#BookShape'), iri('http://www.w3.org/ns/shacl#NodeShape'), 'default_graph')`
- `sh_instance(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `sh_instance(iri('https://example.org/topics#whales'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `sh_instance(iri('https://example.org/topics#astronomy'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `sh_instance(iri('https://example.org/topics#glaciers'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `sh_instance(iri('https://example.org/topics#baking'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `sh_instance(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`
- `sh_instance(iri('https://example.org/topics#cooking'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`

### `rdf(iri('http://www.w3.org/2002/07/owl#Class'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), O8, 'default_graph')`

No answers.

### `rdf(iri('http://www.w3.org/2002/07/owl#ObjectProperty'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), O8, 'default_graph')`

No answers.

### `rdf(iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), O8, 'default_graph')`

No answers.

### `rdf(iri('http://www.w3.org/2002/07/owl#DatatypeProperty'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), O8, 'default_graph')`

No answers.

### `rdf(iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), O8, 'default_graph')`

No answers.

### `rdf(iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), O8, 'default_graph')`

No answers.

### `rdf(iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), O8, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/books#Book'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), O8, 'default_graph')`

No answers.

### `rdf(iri('http://www.w3.org/ns/shacl#NodeShape'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), O8, 'default_graph')`

No answers.

### `rdf(iri('http://www.w3.org/2004/02/skos/core#Concept'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), O8, 'default_graph')`

No answers.

### `rdf(P8, iri('http://purl.org/dc/terms/creator'), Q8, 'default_graph')`

- `rdf(iri('https://example.org/books#whale'), iri('http://purl.org/dc/terms/creator'), literal('A. Shore', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')`
- `rdf(iri('https://example.org/books#stars'), iri('http://purl.org/dc/terms/creator'), literal('B. Night', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')`
- `rdf(iri('https://example.org/books#bread'), iri('http://purl.org/dc/terms/creator'), literal('C. Oven', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')`

### `sh_violation(R8, S8, T8, U8, V8, W8, X8, Y8, Z8)`

- `sh_violation(bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`

### md:resource(<https://example.org/topics#biology>)

Yes.

### md:value([science], ?A9)

- md:value([science], [science])

### md:made([science], ?B9)

- md:made([science], [science])

### md:resource(<https://example.org/topics#whales>)

Yes.

### md:value(<https://example.org/topics#biology>, ?A9)

- md:value(<https://example.org/topics#biology>, <https://example.org/topics#biology>)

### md:made(<https://example.org/topics#biology>, ?C9)

- md:made(<https://example.org/topics#biology>, <https://example.org/topics#biology>)

### md:resource(<https://example.org/topics#astronomy>)

Yes.

### md:resource(<https://example.org/topics#glaciers>)

Yes.

### md:resource(<https://example.org/topics#baking>)

Yes.

### md:value(<https://example.org/topics#cooking>, ?A9)

- md:value(<https://example.org/topics#cooking>, <https://example.org/topics#cooking>)

### md:made(<https://example.org/topics#cooking>, ?D9)

- md:made(<https://example.org/topics#cooking>, <https://example.org/topics#cooking>)

### `ent_report(E9, iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), F9, G9)`

No answers.

### `rdf(H9, iri('http://purl.org/dc/terms/title'), I9, J9)`

- `rdf(iri('https://example.org/books#whale'), iri('http://purl.org/dc/terms/title'), literal('Moby Whale', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')`
- `rdf(iri('https://example.org/books#stars'), iri('http://purl.org/dc/terms/title'), literal('Counting Stars', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')`
- `rdf(iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/title'), literal('Rivers of Ice', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')`
- `rdf(iri('https://example.org/books#bread'), iri('http://purl.org/dc/terms/title'), literal('Bread for Beginners', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')`

### md:value(`literal('Moby Whale', datatype('http://www.w3.org/2001/XMLSchema#string'))`, ?K9)

- md:value(`literal('Moby Whale', datatype('http://www.w3.org/2001/XMLSchema#string'))`, Moby Whale)

### md:value(`literal('Counting Stars', datatype('http://www.w3.org/2001/XMLSchema#string'))`, ?K9)

- md:value(`literal('Counting Stars', datatype('http://www.w3.org/2001/XMLSchema#string'))`, Counting Stars)

### md:value(`literal('Rivers of Ice', datatype('http://www.w3.org/2001/XMLSchema#string'))`, ?K9)

- md:value(`literal('Rivers of Ice', datatype('http://www.w3.org/2001/XMLSchema#string'))`, Rivers of Ice)

### md:value(`literal('Bread for Beginners', datatype('http://www.w3.org/2001/XMLSchema#string'))`, ?K9)

- md:value(`literal('Bread for Beginners', datatype('http://www.w3.org/2001/XMLSchema#string'))`, Bread for Beginners)

### `ent_report(L9, iri('http://purl.org/dc/terms/title'), M9, N9)`

No answers.

### report(?O9, ?P9)

- report(`skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, <https://example.org/books#ice>)

### `rdf(Q9, iri('http://www.w3.org/ns/shacl#focusNode'), R9, S9)`

No answers.

### `ent_report(T9, iri('http://www.w3.org/ns/shacl#focusNode'), U9, V9)`

- `ent_report(skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#focusNode'), iri('https://example.org/books#ice'), 'default_graph')`

### md:resource(`skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`)

Yes.

### md:value(<https://example.org/books#ice>, ?W9)

- md:value(<https://example.org/books#ice>, <https://example.org/books#ice>)

### md:made(<https://example.org/books#ice>, ?X9)

- md:made(<https://example.org/books#ice>, <https://example.org/books#ice>)

### question 2(?Y9, ?Z9)

- question 2(Rivers of Ice, Name an author.)

### waiting(?A10, ?B10)

- waiting(Rivers of Ice, Name an author.)

### report(?C10, <https://example.org/books#whale>)

No answers.

### report(?C10, <https://example.org/books#stars>)

No answers.

### report(?C10, <https://example.org/books#ice>)

- report(`skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, <https://example.org/books#ice>)

### reason(`skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, ?D10)

- reason(`skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, Name an author.)

### `rdf(E10, iri('http://www.w3.org/ns/shacl#resultMessage'), F10, G10)`

No answers.

### `ent_report(H10, iri('http://www.w3.org/ns/shacl#resultMessage'), I10, J10)`

- `ent_report(skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#resultMessage'), literal('Name an author.', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')`

### md:value(`literal('Name an author.', datatype('http://www.w3.org/2001/XMLSchema#string'))`, ?K10)

- md:value(`literal('Name an author.', datatype('http://www.w3.org/2001/XMLSchema#string'))`, Name an author.)

### check 1 holds(?L10)

- check 1 holds(Moby Whale)
- check 1 holds(Counting Stars)

### waiting(Moby Whale, ?M10)

No answers.

### md:count("\[\]", ?N10)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?O10)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?P10)

- md:srl\_compare(0, 0, "=")

### waiting(Counting Stars, ?M10)

No answers.

### check 1 fails(?Q10)

No answers.

### check 1 holds(Moby Whale)

Yes.

### check 1 holds(Counting Stars)

Yes.

### check 2 holds(?R10, ?S10)

- check 2 holds(`skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, <https://example.org/books#ice>)

### waiting(Rivers of Ice, Name an author.)

Yes.

### check 2 fails(?T10, ?U10)

No answers.

### check 2 holds(`skolem(913, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, <https://example.org/books#ice>)

Yes.

### onList(Moby Whale)

Yes.

### onList(Rivers of Ice)

No.

### onList(Bread for Beginners)

No.

[science]: https://example.org/topics#science
[subject]: http://purl.org/dc/terms/subject
[falls under]: http://www.w3.org/2004/02/skos/core#broaderTransitive
[title]: http://purl.org/dc/terms/title
[focus node]: http://www.w3.org/ns/shacl#focusNode
[message]: http://www.w3.org/ns/shacl#resultMessage
